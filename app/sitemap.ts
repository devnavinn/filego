// app/sitemap.ts
import type { MetadataRoute } from "next"

import { prisma } from "@/lib/prisma"
import { NOINDEX_TOOL_SLUGS, toolCategories } from "@/lib/tools-data"
import { EXAM_PHOTO_PAGES } from "@/lib/exam-photo-pages"
import { FORM_TEMPLATES } from "@/lib/pdf-form-templates"

export const dynamic = "force-dynamic"

const BASE_URL = "https://www.filego.in"

function toAbsoluteUrl(path: string) {
    return `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date()

    const staticRoutes = [
        "",
        "/blog",
        "/about",
        "/pricing",
        "/contact",
        "/help",
        "/security",
        "/privacy",
        "/terms",
        "/cookies",
        "/pdf-forms",
        "/bulk-image-compressor",
        "/image-squoosh",
        "/tools",
    ]

    const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
        url: toAbsoluteUrl(route),
        lastModified: now,
        changeFrequency:
            route === ""
                ? "daily"
                : route === "/blog"
                    ? "daily"
                    : route === "/tools"
                        ? "weekly"
                        : "weekly",
        priority:
            route === ""
                ? 1
                : route === "/blog"
                    ? 0.9
                    : route === "/tools"
                        ? 0.95
                        : 0.8,
    }))

    const categoryEntries: MetadataRoute.Sitemap = toolCategories.map((category) => ({
        url: toAbsoluteUrl(`/tools/${category.slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
    }))

    const singleToolEntries: MetadataRoute.Sitemap = toolCategories.flatMap((category) =>
        category.tools
            .filter((tool) => !NOINDEX_TOOL_SLUGS.has(tool.slug))
            .map((tool) => ({
                url: toAbsoluteUrl(`/tools/${category.slug}/${tool.slug}`),
                lastModified: now,
                changeFrequency: "weekly",
                priority: 0.75,
            }))
    )

    const pdfFormEntries: MetadataRoute.Sitemap = [
        ...FORM_TEMPLATES.map((template) => template.id),
        "mcq-quiz",
        "upload",
    ].map((slug) => ({
        url: toAbsoluteUrl(`/pdf-forms/${slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.75,
    }))

    const examPhotoEntries: MetadataRoute.Sitemap = EXAM_PHOTO_PAGES.map((page) => ({
        url: toAbsoluteUrl(`/exam-photo/${page.slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.75,
    }))

    const posts = await prisma.blogPost.findMany({
        where: {
            status: "PUBLISHED",
        },
        select: {
            slug: true,
            updatedAt: true,
            publishedAt: true,
        },
        orderBy: {
            publishedAt: "desc",
        },
    })

    const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
        url: toAbsoluteUrl(`/blog/${post.slug}`),
        lastModified: post.updatedAt ?? post.publishedAt ?? now,
        changeFrequency: "weekly",
        priority: 0.7,
    }))

    return [
        ...staticEntries,
        ...categoryEntries,
        ...singleToolEntries,
        ...pdfFormEntries,
        ...examPhotoEntries,
        ...blogEntries,
    ]
}