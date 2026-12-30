import { CheckCircle2, Lightbulb, ShieldCheck } from "lucide-react"

import { JsonLd } from "@/components/seo/json-ld"
import { formatLimitBytes, PLAN_LIMITS } from "@/lib/plans"
import type { ToolContent } from "@/lib/tool-content/types"

type ToolGuideProps = {
    toolName: string
    /** Replaces "About <tool name>". */
    title?: string
    content: ToolContent
}

const guest = PLAN_LIMITS.guest
const free = PLAN_LIMITS.free
const pro = PLAN_LIMITS.pro

function batchLabel(count: number | null) {
    return count === null ? "no file-count limit" : `${count} files at a time`
}

function PrivacyNote({ processing }: { processing: ToolContent["processing"] }) {
    if (processing === "browser") {
        return (
            <p>
                This tool runs entirely in your browser. Your file is opened and processed on your own device and is
                never uploaded to Filego&apos;s servers, so it works for confidential documents too. Once the page has
                loaded, processing doesn&apos;t depend on your internet speed.
            </p>
        )
    }

    if (processing === "server") {
        return (
            <p>
                Filego&apos;s server does the fetching and conversion for this tool, then sends the result back to your
                browser. Nothing you submit is saved after the result is returned.
            </p>
        )
    }

    return (
        <p>
            This is an AI tool. Your file or text is sent securely to Filego&apos;s server and to Google Gemini to
            produce the result, and Filego doesn&apos;t keep a copy afterwards. AI tools need a free account: free
            accounts get {free.aiDaily} AI runs a day and Pro gets {pro.aiDaily}. AI output can contain mistakes, so
            check anything important before you rely on it.
        </p>
    )
}

/** Written guide rendered under a tool: intro, steps, tips, privacy, limits and FAQ (with FAQPage schema). */
export function ToolGuide({ toolName, title = `About ${toolName}`, content }: ToolGuideProps) {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
    }

    return (
        <section className="container mx-auto px-4 pb-12 md:px-6" aria-labelledby="tool-guide-heading">
            {content.faqs.length > 0 && <JsonLd data={faqSchema} />}

            <div className="mx-auto max-w-3xl space-y-10 text-[15px] leading-7 text-muted-foreground">
                <div className="space-y-3">
                    <h2 id="tool-guide-heading" className="text-2xl font-extrabold tracking-tight text-foreground">
                        {title}
                    </h2>
                    {content.intro.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>

                <div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground">{content.howToTitle}</h2>
                    <ol className="mt-4 space-y-3">
                        {content.steps.map((step, index) => (
                            <li key={step} className="flex gap-3">
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                    {index + 1}
                                </span>
                                <span>{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                {content.tips.length > 0 && (
                    <div>
                        <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground">
                            <Lightbulb className="h-5 w-5 text-primary" aria-hidden="true" />
                            Good to know
                        </h2>
                        <ul className="mt-4 space-y-3">
                            {content.tips.map((tip) => (
                                <li key={tip} className="flex gap-3">
                                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                                    <span>{tip}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="rounded-2xl border border-border/60 bg-muted/20 p-5">
                    <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground">
                        <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                        Privacy and limits
                    </h2>
                    <div className="mt-3 space-y-3">
                        {content.privacyNote ? (
                            <p>{content.privacyNote}</p>
                        ) : (
                            <PrivacyNote processing={content.processing} />
                        )}
                        <p>
                            File limits: without an account, up to {formatLimitBytes(guest.maxFileBytes)} per file and{" "}
                            {batchLabel(guest.maxBatchFiles)}; with a free account,{" "}
                            {formatLimitBytes(free.maxFileBytes)} and {batchLabel(free.maxBatchFiles)}; with Pro,{" "}
                            {formatLimitBytes(pro.maxFileBytes)} and {batchLabel(pro.maxBatchFiles)}.
                        </p>
                    </div>
                </div>

                {content.faqs.length > 0 && (
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-foreground">Frequently asked questions</h2>
                        <div className="mt-4 divide-y divide-border/60 rounded-2xl border border-border/60">
                            {content.faqs.map((faq) => (
                                <details key={faq.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-foreground">
                                        <h3 className="text-base">{faq.q}</h3>
                                        <span
                                            className="mt-0.5 text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45"
                                            aria-hidden="true"
                                        >
                                            +
                                        </span>
                                    </summary>
                                    <p className="mt-3">{faq.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}
