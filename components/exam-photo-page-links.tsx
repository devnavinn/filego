import { ToolCard } from "@/components/tool-card"
import { EXAM_PHOTO_PAGES } from "@/lib/exam-photo-pages"
import { toolCategories } from "@/lib/tools-data"

/** Cards for the exam photo pages, leaving out the one being viewed. */
export function ExamPhotoPageLinks({ currentSlug }: { currentSlug?: string }) {
    const accent = toolCategories.find(({ slug }) => slug === "image-tools")?.accent ?? ""

    return (
        <section className="container mx-auto px-4 pb-12 md:px-6">
            <div className="mx-auto max-w-3xl">
                <h2 className="text-xl font-bold tracking-tight text-foreground">Resize for a specific form</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {EXAM_PHOTO_PAGES.filter(({ slug }) => slug !== currentSlug).map((page) => (
                        <ToolCard
                            key={page.slug}
                            href={`/exam-photo/${page.slug}`}
                            name={page.name}
                            description={page.cardDescription}
                            categorySlug="image-tools"
                            accent={accent}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
