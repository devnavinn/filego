/**
 * Written guide content shown under each tool on /tools/<category>/<tool>.
 * Every tool needs its own copy: search engines and ad reviewers treat
 * templated, name-swapped text as thin content.
 */
export type ToolProcessing =
    /** Everything runs on the visitor's device; files are never uploaded. */
    | "browser"
    /** Filego's server does the work (e.g. fetching a URL), no AI involved. */
    | "server"
    /** The file or text goes to Filego's server and Google Gemini. */
    | "ai"

export type ToolFaq = { q: string; a: string }

export type ToolContent = {
    processing: ToolProcessing
    /** One or two short paragraphs: what the tool does and who it is for. */
    intro: string[]
    /** Heading for the steps, e.g. "How to merge PDF files". */
    howToTitle: string
    steps: string[]
    /** Practical notes: limits of the method, quality trade-offs, tips. */
    tips: string[]
    faqs: ToolFaq[]
    /** Replaces the standard privacy/quota note when a tool works differently (e.g. credit-based AI). */
    privacyNote?: string
}
