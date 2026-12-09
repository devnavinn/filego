import type { PdfJsTextItem, PdfJsTextStyle } from "@/lib/use-pdfjs"
import type { FontFamily } from "@/lib/pdf-editor-types"

/** Style information resolved from the PDF's own font for a text item. */
export type RunStyle = { bold: boolean; italic: boolean; fontFamily: FontFamily }

/**
 * A detected run of existing text. `baseline` is the native PDF y of the text
 * baseline; the box (x, y, width, height) is bottom-left-origin, in the same
 * convention as EditorElement, and covers ascenders AND descenders.
 */
export type TextRun = RunStyle & {
    key: string
    str: string
    x: number
    y: number
    width: number
    height: number
    baseline: number
    fontSize: number
    /** Ascent/descent as fractions of fontSize (descent is positive, below baseline). */
    ascent: number
    descent: number
}

/** Font info pdf.js exposes for a loaded font (subset of its FontFaceObject). */
export type LoadedFontInfo = { name?: string; bold?: boolean; black?: boolean; italic?: boolean } | null

const BOLD_RE = /bold|black|heavy|semibold|demibold|demi|extrabold|ultrabold|[-,]bd\b|w[6-9]\b/i
const ITALIC_RE = /italic|oblique|[-,]it\b|slanted/i
const SERIF_RE = /times|serif|roman|georgia|garamond|cambria|book ?antiqua|palatino|minion|baskerville|didot|bodoni|caslon|merriweather|charter|tinos|liberation ?serif/i
const SANS_HINT_RE = /sans|arial|helvetica|calibri|verdana|tahoma|segoe|roboto|inter|open ?sans|lato|gothic|futura|myriad/i
const MONO_RE = /mono|courier|consolas|menlo|code|typewriter|fixed/i

/** Strips the 6-letter subset prefix PDF generators add ("ABCDEF+Arial-BoldMT"). */
function cleanFontName(name: string) {
    return name.replace(/^[A-Z]{6}\+/, "")
}

export function resolveRunStyle(font: LoadedFontInfo, style: PdfJsTextStyle | undefined): RunStyle {
    const name = cleanFontName(font?.name ?? "")
    const cssFamily = style?.fontFamily ?? ""

    const bold = Boolean(font?.bold || font?.black) || BOLD_RE.test(name)
    const italic = Boolean(font?.italic) || ITALIC_RE.test(name)

    let fontFamily: FontFamily = "sans"
    if (MONO_RE.test(name) || cssFamily === "monospace") fontFamily = "mono"
    else if (SERIF_RE.test(name) && !SANS_HINT_RE.test(name)) fontFamily = "serif"
    else if (!name && cssFamily === "serif") fontFamily = "serif"

    return { bold, italic, fontFamily }
}

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value))
}

type RawRun = TextRun

/**
 * Converts raw pdf.js text items into edit-friendly runs, merging adjacent
 * same-line fragments (PDF generators frequently split one visual string —
 * e.g. a date like "01/03/2024" — into several separate show-text operations).
 * Only merges runs that share a baseline, sit close together horizontally,
 * have a similar font size AND the same style — so "Name: **John**" stays as
 * two runs and each keeps its own weight when edited.
 */
export function buildTextRuns(
    items: PdfJsTextItem[],
    styles: Record<string, PdfJsTextStyle>,
    getFont: (fontName: string) => LoadedFontInfo
): TextRun[] {
    const styleCache = new Map<string, RunStyle>()
    const styleFor = (fontName: string | undefined) => {
        const key = fontName ?? ""
        let resolved = styleCache.get(key)
        if (!resolved) {
            resolved = resolveRunStyle(fontName ? getFont(fontName) : null, fontName ? styles[fontName] : undefined)
            styleCache.set(key, resolved)
        }
        return resolved
    }

    const raw: RawRun[] = []
    for (const item of items) {
        if (!item.str || item.str.trim().length === 0) continue
        const [a, b, c, d, e, f] = item.transform
        // Rotated / skewed text can't be represented by an axis-aligned box — leave it alone.
        if (Math.abs(b) > 0.01 || Math.abs(c) > 0.01 || a <= 0 || d <= 0) continue

        const fontSize = Math.hypot(a, b) || item.height || 12
        if (fontSize < 1 || item.width <= 0) continue

        const style = item.fontName ? styles[item.fontName] : undefined
        // pdf.js reports odd values for some fonts (0, >1, ascent==descent) — keep them sane.
        const ascent = clamp(style?.ascent || 0.8, 0.6, 1.05)
        const descent = clamp(Math.abs(style?.descent ?? -0.22) || 0.22, 0.12, 0.35)

        raw.push({
            ...styleFor(item.fontName),
            key: "",
            str: item.str,
            x: e,
            baseline: f,
            width: item.width,
            fontSize,
            ascent,
            descent,
            y: 0,
            height: 0,
        })
    }

    // Top-to-bottom (native y descending), then left-to-right within a line.
    raw.sort((p, q) => q.baseline - p.baseline || p.x - q.x)

    const lines: RawRun[] = []
    for (const run of raw) {
        const last = lines[lines.length - 1]
        if (last) {
            const maxFont = Math.max(last.fontSize, run.fontSize)
            const sameLine = Math.abs(last.baseline - run.baseline) < maxFont * 0.35
            const gap = run.x - (last.x + last.width)
            const closeEnough = gap < maxFont * 0.75 && gap > -maxFont * 0.5
            const similarSize = Math.abs(last.fontSize - run.fontSize) < maxFont * 0.25
            const sameStyle =
                last.bold === run.bold && last.italic === run.italic && last.fontFamily === run.fontFamily

            if (sameLine && closeEnough && similarSize && sameStyle) {
                // A gap around a typical space-glyph width means the source PDF used
                // positioning instead of a literal " " to separate words — insert one.
                const needsSpace = gap > maxFont * 0.1 && !/\s$/.test(last.str) && !/^\s/.test(run.str)
                const right = Math.max(last.x + last.width, run.x + run.width)
                last.str += (needsSpace ? " " : "") + run.str
                last.width = right - last.x
                last.fontSize = maxFont
                last.ascent = Math.max(last.ascent, run.ascent)
                last.descent = Math.max(last.descent, run.descent)
                continue
            }
        }
        lines.push({ ...run })
    }

    return lines.map((run) => {
        const str = run.str.replace(/\s+$/, "")
        const y = run.baseline - run.descent * run.fontSize
        const height = (run.ascent + run.descent) * run.fontSize
        return {
            ...run,
            str,
            y,
            height,
            key: `${Math.round(run.x * 10)}:${Math.round(run.baseline * 10)}`,
        }
    })
}

/** Finds the smallest run containing a native PDF point, with a small tolerance. */
export function hitTestRuns(runs: TextRun[], px: number, py: number, tolerance = 1.5): TextRun | null {
    let best: TextRun | null = null
    for (const run of runs) {
        const inside =
            px >= run.x - tolerance &&
            px <= run.x + run.width + tolerance &&
            py >= run.y - tolerance &&
            py <= run.y + run.height + tolerance
        if (inside && (!best || run.width * run.height < best.width * best.height)) best = run
    }
    return best
}

// ---------------------------------------------------------------------------
// Colour sampling from the rendered page
// ---------------------------------------------------------------------------

type Rgb = [number, number, number]

function toHex([r, g, b]: Rgb) {
    return "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")
}

function dist(a: Rgb, b: Rgb) {
    return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}

/** Most common (quantised) colour among the given pixels — the averaged true colour of that bucket. */
function dominantColor(pixels: Rgb[]): Rgb | null {
    if (pixels.length === 0) return null
    const buckets = new Map<number, { count: number; sum: Rgb }>()
    for (const p of pixels) {
        const key = ((p[0] >> 4) << 8) | ((p[1] >> 4) << 4) | (p[2] >> 4)
        const bucket = buckets.get(key)
        if (bucket) {
            bucket.count++
            bucket.sum[0] += p[0]
            bucket.sum[1] += p[1]
            bucket.sum[2] += p[2]
        } else {
            buckets.set(key, { count: 1, sum: [p[0], p[1], p[2]] })
        }
    }
    let top: { count: number; sum: Rgb } | null = null
    for (const bucket of buckets.values()) if (!top || bucket.count > top.count) top = bucket
    return top ? [top.sum[0] / top.count, top.sum[1] / top.count, top.sum[2] / top.count] : null
}

function readPixels(ctx: CanvasRenderingContext2D, left: number, top: number, width: number, height: number) {
    const canvas = ctx.canvas
    const x = clamp(Math.floor(left), 0, canvas.width - 1)
    const y = clamp(Math.floor(top), 0, canvas.height - 1)
    const w = clamp(Math.ceil(width), 1, canvas.width - x)
    const h = clamp(Math.ceil(height), 1, canvas.height - y)
    return { data: ctx.getImageData(x, y, w, h).data, w, h }
}

/**
 * Samples the rendered page under a screen-space box (CSS px) and returns the
 * background colour (dominant colour of a ring just outside the box) and the
 * ink colour (the pixels inside the box furthest from that background — i.e.
 * the glyph cores, not their anti-aliased edges).
 */
export function sampleColors(
    canvas: HTMLCanvasElement | null,
    cssRect: { left: number; top: number; width: number; height: number },
    cssWidth: number
): { background: string; ink: string | null } {
    const fallback = { background: "#ffffff", ink: null }
    if (!canvas || cssWidth <= 0) return fallback
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return fallback

    try {
        const scale = canvas.width / cssWidth
        const left = cssRect.left * scale
        const top = cssRect.top * scale
        const width = cssRect.width * scale
        const height = cssRect.height * scale
        const ring = Math.max(2, Math.round(2 * scale))

        // Background: thin ring around the box.
        const outer = readPixels(ctx, left - ring, top - ring, width + ring * 2, height + ring * 2)
        const ringPixels: Rgb[] = []
        for (let j = 0; j < outer.h; j++) {
            for (let i = 0; i < outer.w; i++) {
                const onEdge = i < ring || j < ring || i >= outer.w - ring || j >= outer.h - ring
                if (!onEdge) continue
                const o = (j * outer.w + i) * 4
                ringPixels.push([outer.data[o], outer.data[o + 1], outer.data[o + 2]])
            }
        }
        const inner = readPixels(ctx, left, top, width, height)
        const innerPixels: Rgb[] = []
        for (let o = 0; o < inner.data.length; o += 4) {
            innerPixels.push([inner.data[o], inner.data[o + 1], inner.data[o + 2]])
        }

        // Prefer the ring; if it's noisy (text right against a border), fall back to the box itself.
        const background = dominantColor(ringPixels) ?? dominantColor(innerPixels) ?? [255, 255, 255]

        let maxDist = 0
        for (const p of innerPixels) maxDist = Math.max(maxDist, dist(p, background))
        if (maxDist < 40) return { background: toHex(background), ink: null }

        const core = innerPixels.filter((p) => dist(p, background) >= maxDist * 0.75)
        const ink = dominantColor(core)
        return { background: toHex(background), ink: ink ? toHex(ink) : null }
    } catch {
        // getImageData can throw on a tainted/oversized canvas — just use defaults.
        return fallback
    }
}
