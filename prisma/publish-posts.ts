// prisma/publish-posts.ts
//
// Publishes the named posts from prisma/blog-cleanup/posts, and touches nothing else.
//
//   npm run blog:publish -- <slug> [<slug>...]            show what would change
//   npm run blog:publish -- <slug> [<slug>...] --apply    save a backup, then publish
//
// Undo with: npm run blog:cleanup -- --restore <backup file>

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import { prisma } from "@/lib/prisma";
import { loadPosts } from "./blog-cleanup/load-posts";

neonConfig.webSocketConstructor = ws;

async function main() {
    const args = process.argv.slice(2);
    const slugs = args.filter((arg) => !arg.startsWith("--"));
    if (!slugs.length) throw new Error("Name at least one post to publish.");

    const files = loadPosts();
    const posts = slugs.map((slug) => {
        const post = files.get(slug);
        if (!post) throw new Error(`No file for ${slug} in prisma/blog-cleanup/posts`);
        return post;
    });

    const existing = await prisma.blogPost.findMany({ where: { slug: { in: slugs } } });
    const bySlug = new Map(existing.map((p) => [p.slug, p]));
    for (const { slug } of posts) console.log(`${bySlug.get(slug)?.status ?? "NEW"} -> PUBLISHED  ${slug}`);

    if (!args.includes("--apply")) {
        console.log("\nPreview only. Nothing was written. Add --apply to publish.");
        return;
    }

    const dir = path.join(process.cwd(), "prisma/blog-cleanup/backups");
    mkdirSync(dir, { recursive: true });
    const backup = path.join(dir, `${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
    writeFileSync(backup, JSON.stringify({ posts: existing, created: slugs.filter((s) => !bySlug.has(s)) }, null, 1));
    console.log(`\nBackup saved: ${backup}`);

    await prisma.$transaction(
        posts.map(({ slug, tags = [], ...fields }) => {
            const before = bySlug.get(slug);
            const data = { ...fields, tags, status: "PUBLISHED" as const };
            // A post that is already live keeps its date.
            const publishedAt = before?.status === "PUBLISHED" ? before.publishedAt : new Date();
            return prisma.blogPost.upsert({
                where: { slug },
                create: { slug, ...data, publishedAt },
                update: { ...data, publishedAt },
            });
        })
    );
    console.log("Published. The blog list updates within about an hour, when its cache expires.");
}

main()
    .catch((e) => {
        console.error(e instanceof Error ? e.message : e);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
