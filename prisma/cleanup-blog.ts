// prisma/cleanup-blog.ts
//
// Merges duplicate blog posts, rewrites the weak ones and corrects wrong claims.
//
//   npm run blog:cleanup              show what would change (writes nothing)
//   npm run blog:cleanup -- --apply   save a backup, then update the database
//   npm run blog:cleanup -- --restore prisma/blog-cleanup/backups/<file>.json
//
// Deploy first: --apply checks that the live site already redirects the merged posts.
// Posts are never deleted. Merged posts are set to DRAFT and stay in the admin.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { neonConfig } from "@neondatabase/serverless";
import type { BlogPost } from "@prisma/client";
import ws from "ws";
import { MERGED_BLOG_POSTS, PAUSED_BLOG_POSTS } from "@/lib/blog-redirects";
import { PLAN_LIMITS } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import { toolCategories } from "@/lib/tools-data";
import { POST_EDITS } from "./blog-cleanup/edits";

neonConfig.webSocketConstructor = ws;

const SITE = "https://www.filego.in";
const DIR = path.join(process.cwd(), "prisma/blog-cleanup");
// One round trip per post, so allow far more than Prisma's 5-second default.
const TRANSACTION = { maxWait: 20_000, timeout: 180_000 };
const REMOVED = { ...MERGED_BLOG_POSTS, ...PAUSED_BLOG_POSTS };

const toolPaths = new Map<string, string>(
    toolCategories.flatMap((c) => c.tools.map((t) => [t.slug, `/tools/${c.slug}/${t.slug}`] as const))
);
const OTHER_PAGES = new Set([
    "/", "/blog", "/pricing", "/image-squoosh", "/bulk-image-compressor", "/bulk-image-compressor/editor",
    "/pdf-forms", "/pdf-forms/mcq-quiz", ...toolCategories.map((c) => `/tools/${c.slug}`),
]);
// Old short addresses used in posts, by the last part of the path.
const OLD_TOOL_NAMES: Record<string, string> = {
    "merge-pdf": "pdf-merge", "split-pdf": "pdf-split", "compress-pdf": "pdf-compress", "add-watermark": "pdf-watermark",
};

type Fields = Pick<BlogPost, "title" | "excerpt" | "content" | "seoTitle" | "seoDescription">;
type Rewrite = Fields & { slug: string; category?: string; tags?: string[] };

function loadRewrites(): Map<string, Rewrite> {
    const dir = path.join(DIR, "posts");
    return new Map(
        readdirSync(dir).filter((f) => f.endsWith(".md")).map((file) => {
            const slug = file.replace(/\.md$/, "");
            const text = readFileSync(path.join(dir, file), "utf8");
            const split = text.indexOf("\n---\n");
            const meta = Object.fromEntries(
                text.slice(0, split).split("\n").map((line) => {
                    const colon = line.indexOf(": ");
                    return [line.slice(0, colon), line.slice(colon + 2)];
                })
            );
            for (const key of ["title", "seoTitle", "seoDescription", "excerpt"]) {
                if (!meta[key]) throw new Error(`${file}: missing ${key}`);
            }
            return [slug, {
                slug,
                title: meta.title,
                seoTitle: meta.seoTitle,
                seoDescription: meta.seoDescription,
                excerpt: meta.excerpt,
                category: meta.category,
                tags: meta.tags?.split(",").map((t: string) => t.trim()),
                content: text.slice(split + 5).trim(),
            }];
        })
    );
}

function fixLink(href: string) {
    const url = href.replace(/^https?:\/\/(www\.)?filego\.in(?=\/|$)/, "") || "/";
    if (!url.startsWith("/")) return href;
    const [pathname, hash] = url.split("#");
    const last = pathname.split("/").pop() ?? "";
    const target = OTHER_PAGES.has(pathname) ? pathname : toolPaths.get(OLD_TOOL_NAMES[last] ?? last) ?? pathname;
    return hash ? `${target}#${hash}` : target;
}

function fixContent(slug: string, content: string) {
    let text = content;
    for (const [find, replace] of POST_EDITS[slug] ?? []) {
        // Already applied: an earlier run made this change.
        if (replace && text.includes(replace)) continue;
        const count = text.split(find).length - 1;
        if (count === 0 && !replace) continue;
        if (count !== 1) throw new Error(`${slug}: expected 1 match, found ${count}: "${find.slice(0, 70)}"`);
        text = text.replace(find, () => replace);
    }
    return text
        // The page already shows the title as its main heading.
        .replace(/^# .*\n+/, "")
        .replace(/\]\(([^)\s]+)\)/g, (_, href: string) => `](${fixLink(href)})`)
        .replace(/\b(100)( per day on Pro| per day\.)/g, `${PLAN_LIMITS.pro.aiDaily}$2`)
        .replace(/(Pro accounts get|Pro gets) 100\b/g, `$1 ${PLAN_LIMITS.pro.aiDaily}`);
}

const withoutBrand = (title: string | null) =>
    title?.replace(/\s*[|–-]\s*Filego( [\w ]+)?\s*$/i, "") ?? null;

function check(slug: string, post: Fields, live: Set<string>) {
    const problems: string[] = [];
    for (const [, href] of post.content.matchAll(/\]\(([^)\s]+)\)/g)) {
        const pathname = href.split("#")[0];
        if (!href.startsWith("/")) continue;
        const blog = pathname.match(/^\/blog\/(.+)$/)?.[1];
        const known = blog ? live.has(blog) : OTHER_PAGES.has(pathname) || [...toolPaths.values()].includes(pathname);
        if (!known) problems.push(`broken link ${href}`);
        if (pathname.endsWith("/background-remover")) problems.push("links to the Background Remover");
    }
    if (/\[web:\d|as a PUBLISHED/.test(post.content)) problems.push("leftover junk text");
    if (/^# /m.test(post.content.replace(/```[\s\S]*?```/g, ""))) problems.push("second main heading");
    if (/filego/i.test(post.seoTitle ?? "")) problems.push(`brand in title: ${post.seoTitle}`);
    return problems.map((p) => `${slug}: ${p}`);
}

async function redirectsAreLive() {
    const results = await Promise.all(
        Object.entries(REMOVED).map(async ([from, to]) => {
            const res = await fetch(`${SITE}/blog/${from}`, { redirect: "manual" });
            return (res.headers.get("location") ?? "").endsWith(`/blog/${to}`);
        })
    );
    return results.every(Boolean);
}

async function restore(file: string) {
    const { posts, created } = JSON.parse(readFileSync(file, "utf8")) as { posts: BlogPost[]; created: string[] };
    await prisma.$transaction(async (tx) => {
        for (const { id, title, excerpt, content, seoTitle, seoDescription, status } of posts) {
            await tx.blogPost.update({ where: { id }, data: { title, excerpt, content, seoTitle, seoDescription, status } });
        }
        await tx.blogPost.updateMany({ where: { slug: { in: created } }, data: { status: "DRAFT" } });
    }, TRANSACTION);
    console.log(`Restored ${posts.length} posts.`);
}

async function main() {
    const restoreAt = process.argv.indexOf("--restore");
    if (restoreAt > -1) return restore(process.argv[restoreAt + 1]);

    const rewrites = loadRewrites();
    const posts = await prisma.blogPost.findMany();
    const bySlug = new Map(posts.map((p) => [p.slug, p]));
    const published = posts.filter((p) => p.status === "PUBLISHED");

    const remove = published.filter((p) => p.slug in REMOVED);
    const create = [...rewrites.values()].filter((r) => !bySlug.has(r.slug));
    const live = new Set([...published.filter((p) => !(p.slug in REMOVED)).map((p) => p.slug), ...create.map((r) => r.slug)]);

    const problems: string[] = [];
    for (const to of Object.values(REMOVED)) if (!live.has(to)) problems.push(`redirect target isn't published: ${to}`);
    for (const slug of [...Object.keys(POST_EDITS), ...rewrites.keys()]) {
        if (!live.has(slug)) problems.push(`not a published post: ${slug}`);
    }

    const update: { post: BlogPost; data: Fields }[] = [];
    for (const post of published) {
        if (post.slug in REMOVED) continue;
        const rewrite = rewrites.get(post.slug);
        const data: Fields = rewrite
            ? { title: rewrite.title, excerpt: rewrite.excerpt, content: rewrite.content, seoTitle: rewrite.seoTitle, seoDescription: rewrite.seoDescription }
            : { title: post.title, excerpt: post.excerpt, content: fixContent(post.slug, post.content), seoTitle: withoutBrand(post.seoTitle), seoDescription: post.seoDescription };
        problems.push(...check(post.slug, data, live));
        if ((Object.keys(data) as (keyof Fields)[]).some((k) => data[k] !== post[k])) update.push({ post, data });
    }
    for (const r of create) problems.push(...check(r.slug, r, live));

    console.log(`Published now: ${published.length}. After: ${live.size}.`);
    console.log(`Unpublish and redirect: ${remove.length}. Update: ${update.length}, of which ${update.filter((u) => rewrites.has(u.post.slug)).length} rewritten. New: ${create.length}.`);
    for (const p of remove) console.log(`  - ${p.slug}\n      -> ${REMOVED[p.slug]}`);
    for (const u of update) console.log(`  ~ ${u.post.slug}${rewrites.has(u.post.slug) ? " (rewritten)" : POST_EDITS[u.post.slug] ? " (corrected)" : " (links and title)"}`);
    for (const r of create) console.log(`  + ${r.slug}`);

    if (problems.length) throw new Error(`Nothing was written. Fix these first:\n${problems.join("\n")}`);
    if (!process.argv.includes("--apply")) {
        const out = process.argv.indexOf("--preview");
        if (out > -1) writeFileSync(process.argv[out + 1], JSON.stringify([...update.map((u) => ({ slug: u.post.slug, ...u.data })), ...create], null, 1));
        console.log("\nPreview only. Nothing was written. Add --apply after you deploy.");
        return;
    }
    if (!(await redirectsAreLive())) {
        throw new Error("Nothing was written. The live site doesn't redirect every merged post yet. Deploy first, then run this again.");
    }

    mkdirSync(path.join(DIR, "backups"), { recursive: true });
    const backup = path.join(DIR, "backups", `${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
    writeFileSync(backup, JSON.stringify({ posts: [...remove, ...update.map((u) => u.post)], created: create.map((r) => r.slug) }, null, 1));
    console.log(`\nBackup saved: ${backup}`);

    await prisma.$transaction(async (tx) => {
        for (const { slug, title, excerpt, content, seoTitle, seoDescription, category, tags } of create) {
            await tx.blogPost.create({ data: { slug, title, excerpt, content, seoTitle, seoDescription, category, tags: tags ?? [], status: "PUBLISHED", publishedAt: new Date() } });
        }
        for (const { post, data } of update) await tx.blogPost.update({ where: { id: post.id }, data });
        await tx.blogPost.updateMany({ where: { id: { in: remove.map((p) => p.id) } }, data: { status: "DRAFT" } });
    }, TRANSACTION);
    console.log("Done. The live blog updates within about an hour, when its cache expires.");
}

main()
    .catch((e) => {
        console.error(e instanceof Error ? e.message : e);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
