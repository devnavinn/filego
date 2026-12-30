import { getAllTools, type SearchableTool } from "@/lib/tools-data"

/**
 * Other names people type for a tool, keyed by tool slug. Only list things the tool really does.
 * Single-word swaps (photo/image, merge/join, docx/word) belong in WORD_GROUPS instead.
 */
export const TOOL_ALIASES: Record<string, string[]> = {
    // PDF
    "edit-pdf": ["pdf editor", "sign pdf", "pdf signature", "e sign", "esign", "write on pdf", "fill pdf", "annotate pdf", "highlight pdf", "organize pdf", "add text to pdf", "add image to pdf", "whiteout pdf"],
    "pdf-merge": ["pdf merger", "append pdf", "put pdfs together"],
    "pdf-split": ["pdf splitter", "separate pdf", "divide pdf", "cut pdf", "break pdf"],
    "pdf-compress": ["pdf compressor", "pdf size reducer", "reduce pdf kb", "pdf kb", "small pdf", "pdf optimizer"],
    "pdf-to-word": ["pdf to editable text"],
    "word-to-pdf": ["document to pdf", "save word as pdf"],
    "pdf-to-excel": ["pdf table extractor", "bank statement to excel"],
    "excel-to-pdf": ["sheet to pdf"],
    "pdf-to-jpg": ["pdf to image", "pdf to picture"],
    "jpg-to-pdf": ["image to pdf", "png to pdf", "webp to pdf", "scan to pdf", "pictures to pdf"],
    "pdf-watermark": ["add watermark to pdf", "stamp pdf", "confidential stamp"],
    "pdf-password-protect": ["lock pdf", "encrypt pdf", "secure pdf", "add password to pdf", "protect pdf"],
    "pdf-unlock": ["remove pdf password", "unlock pdf", "decrypt pdf", "open locked pdf", "pdf password remover"],
    "pdf-page-numbering": ["add page numbers", "page number pdf", "number pages"],
    "rotate-pdf": ["turn pdf", "flip pdf", "sideways pdf"],
    "delete-pdf-pages": ["remove pdf pages", "pdf page remover"],
    "extract-pdf-pages": ["save pdf pages", "select pdf pages", "take pages out of pdf"],

    // Images
    "image-compressor": ["image size reducer", "reduce image kb", "image kb", "photo size kam", "jpg compressor", "png compressor", "image optimizer", "compress image to kb"],
    "image-resizer": ["resize image", "change image size", "image dimensions", "image pixels", "image width height", "scale image"],
    "image-cropper": ["crop image", "cut image", "square image", "profile picture", "dp maker"],
    "exam-photo-signature-resizer": ["signature resizer", "passport photo", "passport size photo", "ssc photo", "upsc photo", "neet photo", "jee photo", "rrb photo", "ibps photo", "bank exam photo", "form photo", "sign resize", "signature kb"],
    "photo-signature-joiner": ["photo with signature", "photo and sign together", "join photo sign", "merge photo signature"],
    "background-remover": ["bg remover", "remove bg", "transparent background", "transparent png", "white background", "change background", "cutout", "background eraser"],
    "png-to-jpg": ["png to jpeg"],
    "jpg-to-png": ["jpeg to png"],
    "heic-to-jpg": ["iphone photo to jpg", "heif to jpg", "apple photo converter"],
    "svg-to-png": ["vector to png", "svg to image"],
    "image-watermark": ["add logo to image", "add text to image", "copyright image"],
    "image-upscaler-ai": ["enhance image", "image enhancer", "increase image quality", "hd image", "unblur image", "improve image quality", "enlarge image", "4k image"],
    "image-metadata-viewer": ["exif viewer", "image info", "image details", "photo location"],

    // Documents
    "excel-to-csv": ["sheet to csv"],
    "csv-to-excel": ["csv to sheet", "open csv"],
    "json-formatter": ["json beautifier", "json viewer", "json validator", "pretty json", "json pretty print"],
    "xml-formatter": ["xml beautifier", "xml validator", "pretty xml"],
    "markdown-to-html": ["md to html"],
    "html-to-markdown": ["html to md"],
    "text-compare-tool": ["text diff", "diff checker", "compare text", "find difference", "compare documents"],
    "word-counter": ["character counter", "letter counter", "count words", "sentence counter", "word count"],

    // Video
    "video-compressor": ["reduce video size", "video size reducer", "video mb", "mp4 compressor", "compress video for whatsapp"],
    "video-to-gif": ["gif maker", "mp4 to gif", "create gif"],
    "video-trimmer": ["video cutter", "cut video", "shorten video", "mp4 cutter"],
    "video-merger": ["video joiner", "join videos", "combine clips"],
    "extract-audio-from-video": ["audio extractor", "get sound from video", "separate audio from video"],
    "video-to-mp3": ["mp4 to mp3", "video to audio", "video to song"],
    "video-converter-mp4-mov-avi": ["video converter", "mov to mp4", "avi to mp4", "mp4 converter", "change video format"],
    "thumbnail-generator": ["video thumbnail", "video to image", "video screenshot", "video frame"],

    // Audio
    "mp3-cutter": ["audio cutter", "song cutter", "ringtone maker", "audio trimmer", "music cutter"],
    "audio-converter": ["mp3 converter", "wav to mp3", "mp3 to wav", "music converter"],
    "audio-merger": ["song joiner", "mp3 merger", "combine songs", "join audio"],
    "audio-compressor": ["mp3 compressor", "reduce mp3 size", "audio size reducer"],
    "voice-recorder": ["audio recorder", "sound recorder", "mic recorder", "record audio"],
    "volume-booster": ["increase volume", "make audio louder", "mp3 booster", "sound booster", "amplify audio"],

    // Security
    "sha256-generator": ["sha 256 hash", "hash generator"],
    "md5-generator": ["md5 hash", "hash generator"],
    "password-generator": ["strong password", "random password", "password maker", "create password"],
    "file-checksum-generator": ["file hash", "verify file", "checksum calculator"],
    "aes-encrypt-decrypt": ["encrypt text", "decrypt text", "encryption", "secret message"],
    "base64-encode-decode": ["base 64", "base64 decoder", "base64 encoder", "b64"],

    // Archives
    "zip-extractor": ["unzip", "open zip", "zip opener", "unpack zip", "uncompress zip"],
    "zip-creator": ["make zip", "zip maker", "zip files", "compress files", "create zip", "folder to zip"],
    "tar-extractor": ["untar", "open tar"],
    "7z-extractor": ["7zip", "un7z", "open 7z", "7 zip extractor"],

    // Developer
    "jwt-decoder": ["json web token", "token decoder", "jwt parser"],
    "url-encoder-decoder": ["percent encoding", "url decode", "url encode", "link encoder"],
    "regex-tester": ["regular expression", "regexp", "regex checker"],
    "uuid-generator": ["guid generator", "unique id", "random id"],
    "timestamp-converter": ["epoch converter", "unix time", "date converter"],
    "sql-formatter": ["sql beautifier", "query formatter", "pretty sql"],
    "code-beautifier": ["code formatter", "prettify code", "format code", "html formatter", "css formatter", "javascript formatter"],
    "qr-code-generator": ["qr maker", "create qr", "link to qr", "url to qr"],
    "qr-code-scanner": ["qr reader", "scan qr", "read qr", "qr decoder"],
    "website-to-markdown": ["url to markdown", "web page to markdown", "webpage to md", "web scraper"],
    "lorem-ipsum-generator": ["dummy text", "placeholder text", "filler text", "random text"],

    // AI
    "ai-photo-editor": ["edit photo", "photo editor", "object remover", "remove object from photo", "photoshop"],
    "ocr-image-to-text": ["image to text", "extract text from image", "copy text from image", "screenshot to text", "text scanner", "jpg to text"],
    "pdf-ocr": ["scanned pdf to text", "pdf to text", "searchable pdf", "extract text from pdf"],
    "handwriting-to-text": ["handwritten notes to text", "handwriting ocr", "handwriting recognition"],
    "speech-to-text": ["transcribe audio", "audio to text", "voice to text", "transcription", "voice typing", "mp3 to text", "dictation"],
    "subtitle-generator": ["caption generator", "add captions", "srt generator", "video to text", "video transcript"],
    "document-summarizer": ["summarize pdf", "pdf summary", "summary generator", "text summarizer", "shorten text"],
    "pdf-to-quiz-flashcards": ["quiz maker", "flashcard maker", "mcq generator", "question generator", "study notes", "practice test"],
    "document-translator": ["translate pdf", "pdf translator", "language translator", "english to hindi", "hindi to english", "translate document"],
    "youtube-summarizer": ["yt summary", "youtube video summary", "summarize video", "youtube notes"],
    "resume-parser": ["resume extractor", "read resume", "resume to json"],
    "ats-resume-checker": ["resume score", "resume checker", "check my resume", "resume review", "job match"],
    "ai-file-chat": ["chat with pdf", "chat pdf", "ask pdf", "talk to document", "pdf question answer"],
}

/** Words that mean the same thing here. Typing one finds tools described with any other. */
const WORD_GROUPS = [
    ["image", "images", "photo", "photos", "picture", "pictures", "pic", "pics", "img"],
    ["jpg", "jpeg"],
    ["word", "doc", "docx"],
    ["excel", "xls", "xlsx", "spreadsheet"],
    ["markdown", "md"],
    ["merge", "merger", "join", "joiner", "combine", "combiner"],
    ["compress", "compressor", "compression", "reduce", "reducer", "shrink", "smaller"],
    ["trim", "trimmer", "cut", "cutter"],
    ["crop", "cropper"],
    ["resize", "resizer"],
    ["split", "splitter", "separate"],
    ["remove", "remover", "delete", "erase", "eraser"],
    ["extract", "extractor"],
    ["generate", "generator", "maker", "create", "creator"],
    ["background", "bg"],
    ["signature", "sign"],
    ["resume", "cv", "biodata"],
    ["audio", "music", "song", "sound"],
    ["translate", "translator", "translation"],
    ["summarize", "summarizer", "summary", "summarise"],
    ["youtube", "yt"],
    ["page", "pages"],
]

const synonyms = new Map(WORD_GROUPS.flatMap((group) => group.map((word) => [word, group] as const)))

/** Dropped before matching. */
const FILLER = new Set(["to", "into", "in", "a", "an", "the", "my", "of", "for", "from", "and", "with", "on", "how", "do", "i", "is", "me", "please", "want", "need", "free", "online"])
/** Useful when they match, but never the reason a tool is left out. */
const OPTIONAL = new Set(["convert", "converter", "change", "tool", "tools", "file", "files", "app", "best", "make"])

function toWords(text: string): string[] {
    return (
        text
            .toLowerCase()
            // pdf2word -> pdf to word
            .replace(/([a-z]{3,})2([a-z]{2,})/g, "$1 to $2")
            // Any target size ("200kb", "2 MB") just means "make it smaller"
            .replace(/\b\d+\s*[km]b\b/g, " kb ")
            .match(/[\p{L}\p{M}\p{N}]+/gu) ?? []
    )
}

const withoutFiller = (words: string[]) => words.filter((word) => !FILLER.has(word))

/** Whether two words are within `max` typos: a missing, extra, wrong or swapped letter. */
function isTypo(a: string, b: string, max: number): boolean {
    if (Math.abs(a.length - b.length) > max) return false
    let beforePrevious: number[] = []
    let previous = Array.from({ length: b.length + 1 }, (_, j) => j)
    for (let i = 1; i <= a.length; i++) {
        const row = [i]
        for (let j = 1; j <= b.length; j++) {
            const same = a[i - 1] === b[j - 1]
            row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (same ? 0 : 1))
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                row[j] = Math.min(row[j], beforePrevious[j - 2] + 1)
            }
        }
        beforePrevious = previous
        previous = row
    }
    return previous[b.length] <= max
}

/** How well a typed word matches an indexed one, from 0 (no match) to 1 (same word). */
function wordMatch(typed: string, word: string, allowTypos: boolean): number {
    if (typed === word) return 1
    const group = synonyms.get(word) ?? [word]
    if (group.includes(typed)) return 0.95
    if (word.startsWith(typed)) return 0.85
    if (typed.length > 1 && group.some((other) => other.startsWith(typed))) return 0.75
    if (allowTypos && typed.length >= 4) {
        const max = typed.length >= 8 ? 2 : 1
        if (group.some((other) => other[0] === typed[0] && other.length >= 4 && isTypo(typed, other, max))) return 0.6
    }
    return 0
}

type Phrase = { words: string[]; compact: string; isName: boolean }
type IndexedTool = { tool: SearchableTool; phrases: Phrase[]; extraWords: string[] }

const index: IndexedTool[] = getAllTools().map((tool) => ({
    tool,
    phrases: [tool.name, ...(TOOL_ALIASES[tool.slug] ?? [])].map((text, i) => ({
        words: withoutFiller(toWords(text)),
        compact: toWords(text).join(""),
        isName: i === 0,
    })),
    extraWords: withoutFiller(toWords(`${tool.shortDescription} ${tool.categoryTitle}`)),
}))

const vocabulary = [...new Set(index.flatMap(({ phrases, extraWords }) => [...phrases.flatMap((p) => p.words), ...extraWords]))]

type TypedWord = { text: string; allowTypos: boolean }

function scorePhrase(phrase: Phrase, typed: TypedWord[], compact: string): number {
    const bonus = phrase.isName ? 10 : 0
    // Typed without spaces: "wordtopdf", "mp3cutter"
    const joined = compact.length >= 5 && phrase.compact.startsWith(compact) ? 130 + bonus : 0

    let quality = 0
    let inOrder = true
    let last = -1
    for (const { text, allowTypos } of typed) {
        let best = 0
        let position = -1
        phrase.words.forEach((word, i) => {
            const match = wordMatch(text, word, allowTypos)
            if (match > best) {
                best = match
                position = i
            }
        })
        if (best === 0) return joined
        if (position <= last) inOrder = false
        last = position
        quality += best
    }
    const coverage = Math.min(1, typed.length / phrase.words.length)
    return Math.max(joined, 100 * (quality / typed.length) + 40 * coverage + (inOrder ? 15 : 0) + bonus)
}

/** Tools matching the query, best first. Understands other names, typos and words in any order. */
export function searchTools(query: string): SearchableTool[] {
    const allWords = toWords(query)
    if (allWords.length === 0) return []

    const meaningful = withoutFiller(allWords)
    const words = meaningful.length > 0 ? meaningful : allWords
    const required = words.filter((word) => !OPTIONAL.has(word))
    const optional = required.length > 0 ? words.filter((word) => OPTIONAL.has(word)) : []
    const typed = (required.length > 0 ? required : words).map((text) => ({
        text,
        // Only guess at a typo when the word means nothing to any tool
        allowTypos: !vocabulary.some((word) => wordMatch(text, word, false) > 0),
    }))
    const compact = allWords.join("")

    const scored = index.map(({ tool, phrases, extraWords }) => {
        const isExact = phrases.some((phrase) => phrase.words.join("") === words.join(""))
        const phraseScore = isExact ? 250 : Math.max(...phrases.map((phrase) => scorePhrase(phrase, typed, compact)))

        // Otherwise the words may be spread over the name, other names and description
        const nameWords = phrases.flatMap((phrase) => phrase.words)
        let matched = 0
        let spreadScore = 0
        for (const { text, allowTypos } of typed) {
            const inName = Math.max(0, ...nameWords.map((word) => wordMatch(text, word, allowTypos)))
            const inExtra = Math.max(0, ...extraWords.map((word) => wordMatch(text, word, allowTypos))) * 0.4
            const best = Math.max(inName, inExtra)
            if (best > 0) matched++
            spreadScore += best
        }
        const optionalScore = optional.filter((text) => phrases[0].words.includes(text)).length * 25
        return {
            tool,
            matched: phraseScore > 0 ? typed.length : matched,
            score: Math.max(phraseScore, (60 * spreadScore) / typed.length) + optionalScore,
        }
    })

    // Prefer tools matching every word; if there are none, show the closest instead of nothing
    const mostMatched = Math.max(...scored.map((entry) => entry.matched))
    if (mostMatched === 0 || mostMatched < typed.length / 2) return []

    return scored
        .filter((entry) => entry.matched === mostMatched)
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.tool)
}
