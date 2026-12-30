import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ChevronRight, ExternalLink } from "lucide-react"

import { AdSlot } from "@/components/ads/ad-slot"
import { ExamPhotoPageLinks } from "@/components/exam-photo-page-links"
import { JsonLd } from "@/components/seo/json-ld"
import { ExamPhotoResizerTool } from "@/components/tools/exam-photo-resizer-tool"
import { ToolGuide } from "@/components/tools/tool-guide"
import { EXAM_PHOTO_PAGES, EXAM_RESIZER_PATH } from "@/lib/exam-photo-pages"

type Props = { params: Promise<{ slug: string }> }

const SITE_URL = "https://www.filego.in"

export const dynamicParams = false

export function generateStaticParams() {
    return EXAM_PHOTO_PAGES.map(({ slug }) => ({ slug }))
}

const findPage = (slug: string) => EXAM_PHOTO_PAGES.find((page) => page.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = findPage((await params).slug)
    if (!page) notFound()

    const url = `${SITE_URL}/exam-photo/${page.slug}`
    return {
        title: page.seoTitle,
        description: page.seoDescription,
        alternates: { canonical: url },
        openGraph: {
            title: page.seoTitle,
            description: page.seoDescription,
            url,
            siteName: "Filego",
            type: "website",
        },
        twitter: { card: "summary_large_image", title: page.seoTitle, description: page.seoDescription },
    }
}

export default async function ExamPhotoPage({ params }: Props) {
    const page = findPage((await params).slug)
    if (!page) notFound()

    const crumbs = [
        { name: "Tools", path: "/tools" },
        { name: "Image Tools", path: "/tools/image-tools" },
        { name: "Exam Photo & Signature Resizer", path: EXAM_RESIZER_PATH },
    ]
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [...crumbs, { name: page.name, path: `/exam-photo/${page.slug}` }].map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.path}`,
        })),
    }

    return (
        <main className="min-h-screen bg-background text-foreground">
            <JsonLd data={breadcrumbSchema} />

            <div className="relative isolate">
                <div className="bg-hero-mesh pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] opacity-70" />

                <div className="container mx-auto px-4 pt-6 md:px-6">
                    <nav aria-label="Breadcrumb">
                        <ol className="flex flex-wrap items-center gap-1 text-xs font-medium text-muted-foreground">
                            {crumbs.map((crumb) => (
                                <li key={crumb.path} className="flex items-center gap-1">
                                    <Link href={crumb.path} className="transition-colors hover:text-primary">
                                        {crumb.name}
                                    </Link>
                                    <ChevronRight className="h-3 w-3" aria-hidden="true" />
                                </li>
                            ))}
                            <li aria-current="page" className="text-foreground">
                                {page.name}
                            </li>
                        </ol>
                    </nav>

                    <h1 className="mt-6 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl">{page.heading}</h1>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">{page.lead}</p>
                </div>

                <section className="container mx-auto px-4 py-6 md:px-6">
                    <ExamPhotoResizerTool key={page.slug} setup={page.setup} showHeading={false} />
                </section>
            </div>

            <ToolGuide toolName={page.name} title="Before you start" content={page.content} />

            <section className="container mx-auto px-4 pb-12 md:px-6">
                <div className="mx-auto max-w-3xl text-sm">
                    <h2 className="text-xl font-bold tracking-tight">Official sources</h2>
                    <p className="mt-2 leading-6 text-muted-foreground">
                        We read these documents on 30 December 2026. Rules can change, so follow the notice for your own
                        exam if it says something different.
                    </p>
                    <ul className="mt-3 space-y-2">
                        {page.sources.map((source) => (
                            <li key={source.url}>
                                <a
                                    href={source.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                                >
                                    {source.label}
                                    <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                    {page.guide && (
                        <Link
                            href={page.guide.href}
                            className="mt-4 inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                        >
                            Read more: {page.guide.label}
                            <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                        </Link>
                    )}
                </div>
            </section>

            <ExamPhotoPageLinks currentSlug={page.slug} />

            <AdSlot placement="tool" className="px-4 pb-10 md:px-6" />
        </main>
    )
}
