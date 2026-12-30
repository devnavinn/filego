import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import type { BlogPost } from "@prisma/client";

export type PostFields = Pick<BlogPost, "title" | "excerpt" | "content" | "seoTitle" | "seoDescription">;
export type PostFile = PostFields & { slug: string; category?: string; tags?: string[] };

const POSTS_DIR = path.join(process.cwd(), "prisma/blog-cleanup/posts");

/** Reads the posts kept as Markdown files. The file name is the slug. */
export function loadPosts(): Map<string, PostFile> {
    return new Map(
        readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md")).map((file) => {
            const slug = file.replace(/\.md$/, "");
            const text = readFileSync(path.join(POSTS_DIR, file), "utf8");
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
