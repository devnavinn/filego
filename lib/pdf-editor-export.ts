import { degrees, PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage } from "@cantoo/pdf-lib"

import type { EditorElement, EditorPage, FontFamily } from "@/lib/pdf-editor-types"
import { HIGHLIGHT_OPACITY, TEXT_LINE_HEIGHT } from "@/lib/pdf-editor-types"
import { loadPdfForEditing } from "@/lib/pdf-load"

/** Fontkit engine type, taken from registerFontkit (not re-exported by the package root). */
type Fontkit = Parameters<PDFDocument["registerFontkit"]>[0]

function hexToRgb(hex: string) {
    let parsed = hex.replace("#", "")
    if (parsed.length === 3) parsed = parsed.split("").map((c) => c + c).join("")
    const r = parseInt(parsed.substring(0, 2), 16) / 255
    const g = parseInt(parsed.substring(2, 4), 16) / 255
    const b = parseInt(parsed.substring(4, 6), 16) / 255
    return rgb(r, g, b)
}

function dataUrlToBytes(dataUrl: string): Uint8Array {
    const base64 = dataUrl.split(",")[1] ?? ""
    return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
}

type FontKey = `${FontFamily}-${0 | 1}-${0 | 1}`

const STANDARD_FONT_FOR: Record<FontKey, StandardFonts> = {
    "sans-0-0": StandardFonts.Helvetica,
    "sans-1-0": StandardFonts.HelveticaBold,
    "sans-0-1": StandardFonts.HelveticaOblique,
    "sans-1-1": StandardFonts.HelveticaBoldOblique,
    "serif-0-0": StandardFonts.TimesRoman,
    "serif-1-0": StandardFonts.TimesRomanBold,
    "serif-0-1": StandardFonts.TimesRomanItalic,
    "serif-1-1": StandardFonts.TimesRomanBoldItalic,
    "mono-0-0": StandardFonts.Courier,
    "mono-1-0": StandardFonts.CourierBold,
    "mono-0-1": StandardFonts.CourierOblique,
    "mono-1-1": StandardFonts.CourierBoldOblique,
}

/** How fonts are loaded. Overridable so the export can run outside the browser (tests). */
export type FontAssets = {
    /** Loads a bundled font file's bytes (served from /public/fonts). */
    loadFontBytes: (file: string) => Promise<ArrayBuffer>
    /** Loads fontkit, which pdf-lib needs to embed and shape non-standard fonts. */
    loadFontkit: () => Promise<Fontkit>
}
type FontBytesLoader = FontAssets["loadFontBytes"]

const browserFontAssets: FontAssets = {
    loadFontBytes: async (file) => {
        const res = await fetch(`/fonts/${file}`)
        if (!res.ok) throw new Error("Could not load the Hindi font. Check your connection and try again.")
        return res.arrayBuffer()
    },
    // Loaded on demand: only documents with Hindi text pay for fontkit's download.
    loadFontkit: async () => {
        const mod = await import("fontkit")
        return (mod.default ?? mod) as unknown as Fontkit
    },
}

/**
 * Devanagari (Hindi, Marathi, Nepali, Sanskrit…) incl. Vedic extensions and
 * the zero-width joiners used to control conjuncts — plus ₹, which the
 * standard fonts lack but Noto Sans Devanagari has.
 */
const DEVANAGARI_RE = /[\u0900-\u097F\uA8E0-\uA8FF\u1CD0-\u1CFF\u200C\u200D\u20B9]/
export const hasDevanagari = (text: string) => DEVANAGARI_RE.test(text)

/**
 * Embeds each font at most once, only when used: the 12 standard PDF fonts
 * for Latin text, and Noto Sans Devanagari (subset to the glyphs actually
 * used, shaped by fontkit so matras and conjuncts come out right) for Hindi.
 */
class FontCache {
    private fonts = new Map<FontKey, Promise<PDFFont>>()
    private devanagari = new Map<"regular" | "bold", Promise<PDFFont>>()
    private charsets = new Map<PDFFont, Set<number>>()
    private fontkitReady: Promise<void> | null = null
    private loadBytes: FontBytesLoader
    constructor(
        private doc: PDFDocument,
        private assets: FontAssets
    ) {
        this.loadBytes = assets.loadFontBytes
    }

    getDevanagari(bold: boolean) {
        const weight = bold ? "bold" : "regular"
        let font = this.devanagari.get(weight)
        if (!font) {
            font = (async () => {
                this.fontkitReady ??= this.assets.loadFontkit().then((fontkit) => {
                    this.doc.registerFontkit(fontkit)
                })
                await this.fontkitReady
                const bytes = await this.loadBytes(`NotoSansDevanagari-${bold ? "Bold" : "Regular"}.ttf`)
                return this.doc.embedFont(bytes, { subset: true })
            })()
            this.devanagari.set(weight, font)
        }
        return font
    }

    get(family: FontFamily, bold: boolean, italic: boolean) {
        const key = `${family}-${bold ? 1 : 0}-${italic ? 1 : 0}` as FontKey
        let font = this.fonts.get(key)
        if (!font) {
            font = this.doc.embedFont(STANDARD_FONT_FOR[key])
            this.fonts.set(key, font)
        }
        return font
    }

    charset(font: PDFFont) {
        let set = this.charsets.get(font)
        if (!set) {
            set = new Set(font.getCharacterSet())
            this.charsets.set(font, set)
        }
        return set
    }
}

/** Readable stand-ins for common characters the standard (WinAnsi) fonts can't encode. */
const SUBSTITUTES: Record<string, string> = {
    "\t": "    ",
    "\u20B9": "Rs.", // ₹
    "\u2212": "-", // minus sign
    "\u2010": "-",
    "\u2011": "-",
    "\u00A0": " ",
    "\u2009": " ",
    "\u202F": " ",
    "\u2713": "v", // ✓
    "\u2714": "v",
    "\u2715": "x",
    "\u2717": "x",
    "\u2192": "->",
    "\u2190": "<-",
    "\u2264": "<=",
    "\u2265": ">=",
    "\u2260": "!=",
    "\u2032": "'",
    "\u2033": '"',
}

/**
 * Standard PDF fonts only cover Latin-1/WinAnsi; drawing anything else makes
 * pdf-lib throw and the whole download fail. Substitute what we can and
 * replace the rest with "?" so the export always succeeds.
 */
function encodableText(text: string, charset: Set<number>, onReplaced: () => void) {
    let out = ""
    for (const ch of text.normalize("NFC")) {
        const code = ch.codePointAt(0)!
        if (ch === "\n" || charset.has(code)) {
            out += ch
            continue
        }
        const sub = SUBSTITUTES[ch] ?? ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        if (sub && [...sub].every((c) => charset.has(c.codePointAt(0)!))) {
            out += sub
        } else {
            out += "?"
        }
        onReplaced()
    }
    return out
}

export type ExportReport = { replacedCharacters: number }

type Segment = { text: string; devanagari: boolean }

/**
 * Splits a line into Latin and Devanagari stretches so each is drawn with a
 * font that has its glyphs. Spaces stay with the stretch they follow, so a
 * Hindi phrase is shaped as one piece.
 */
function splitByScript(line: string): Segment[] {
    const segments: Segment[] = []
    for (const ch of line) {
        const last = segments[segments.length - 1]
        const isDeva = DEVANAGARI_RE.test(ch)
        if (last && (last.devanagari === isDeva || /\s/.test(ch))) last.text += ch
        else segments.push({ text: ch, devanagari: isDeva })
    }
    return segments
}

/**
 * Element x/y are always the BOTTOM-LEFT corner in native PDF space (y increasing
 * upward), captured via pdf.js's `viewport.convertToPdfPoint()` — which already
 * returns true native PDF coordinates, matching pdf-lib's own drawing convention
 * exactly. No page-height flip is needed here; do not reintroduce one.
 *
 * Text: the first line's baseline sits at `y + height - fontSize`, and lines
 * step down by fontSize * TEXT_LINE_HEIGHT — the same layout the editor shows.
 */
async function drawElement(
    pdfPage: PDFPage,
    element: EditorElement,
    fonts: FontCache,
    output: PDFDocument,
    report: ExportReport
) {
    switch (element.type) {
        case "text": {
            if (!element.content.trim()) return
            const latinFont = await fonts.get(element.fontFamily ?? "sans", element.bold, element.italic ?? false)
            const latinCharset = fonts.charset(latinFont)
            const size = element.fontSize
            const color = hexToRgb(element.color)
            const lineHeight = size * TEXT_LINE_HEIGHT
            const firstBaseline = element.y + element.height - size

            const lines = element.content.split("\n")
            for (let i = 0; i < lines.length; i++) {
                if (!lines[i]) continue
                const baseline = firstBaseline - i * lineHeight
                let x = element.x

                for (const segment of splitByScript(lines[i])) {
                    let font: PDFFont
                    let text: string
                    if (segment.devanagari) {
                        font = await fonts.getDevanagari(element.bold)
                        text = segment.text
                    } else {
                        font = latinFont
                        text = encodableText(segment.text, latinCharset, () => report.replacedCharacters++)
                    }
                    pdfPage.drawText(text, { x, y: baseline, size, font, color })
                    x += font.widthOfTextAtSize(text, size)
                }

                if (element.underline) {
                    const width = x - element.x
                    const offset = size * 0.12
                    pdfPage.drawLine({
                        start: { x: element.x, y: baseline - offset },
                        end: { x: element.x + width, y: baseline - offset },
                        thickness: Math.max(0.5, size / 16),
                        color,
                    })
                }
            }
            return
        }
        case "image": {
            const bytes = dataUrlToBytes(element.dataUrl)
            const image =
                element.mimeType === "image/png" ? await output.embedPng(bytes) : await output.embedJpg(bytes)
            pdfPage.drawImage(image, {
                x: element.x,
                y: element.y,
                width: element.width,
                height: element.height,
            })
            return
        }
        case "whiteout": {
            pdfPage.drawRectangle({
                x: element.x,
                y: element.y,
                width: element.width,
                height: element.height,
                color: hexToRgb(element.color || "#ffffff"),
                borderWidth: 0,
            })
            return
        }
        case "highlight": {
            pdfPage.drawRectangle({
                x: element.x,
                y: element.y,
                width: element.width,
                height: element.height,
                color: hexToRgb(element.color),
                opacity: HIGHLIGHT_OPACITY,
                borderWidth: 0,
            })
            return
        }
        case "rect": {
            pdfPage.drawRectangle({
                x: element.x,
                y: element.y,
                width: element.width,
                height: element.height,
                color: element.filled ? hexToRgb(element.color) : undefined,
                borderColor: !element.filled ? hexToRgb(element.color) : undefined,
                borderWidth: !element.filled ? element.strokeWidth : 0,
            })
            return
        }
        case "ellipse": {
            pdfPage.drawEllipse({
                x: element.x + element.width / 2,
                y: element.y + element.height / 2,
                xScale: element.width / 2,
                yScale: element.height / 2,
                color: element.filled ? hexToRgb(element.color) : undefined,
                borderColor: !element.filled ? hexToRgb(element.color) : undefined,
                borderWidth: !element.filled ? element.strokeWidth : 0,
            })
            return
        }
        case "line": {
            pdfPage.drawLine({
                start: { x: element.x1, y: element.y1 },
                end: { x: element.x2, y: element.y2 },
                thickness: element.strokeWidth,
                color: hexToRgb(element.color),
            })
            return
        }
        case "draw": {
            for (let i = 0; i < element.points.length - 1; i++) {
                const a = element.points[i]
                const b = element.points[i + 1]
                pdfPage.drawLine({
                    start: { x: a.x, y: a.y },
                    end: { x: b.x, y: b.y },
                    thickness: element.strokeWidth,
                    color: hexToRgb(element.color),
                })
            }
            return
        }
    }
}

export async function exportEditedPdf(
    sourceBytes: ArrayBuffer,
    pages: EditorPage[],
    elements: EditorElement[],
    report: ExportReport = { replacedCharacters: 0 },
    fontAssets: FontAssets = browserFontAssets
): Promise<Uint8Array> {
    const source = await loadPdfForEditing(sourceBytes)
    const output = await PDFDocument.create()
    const fonts = new FontCache(output, fontAssets)

    // Copy all pages in a single call: copyPages() builds one PDFObjectCopier per
    // call, which de-duplicates shared resources (a logo, a common font, etc.)
    // only *within* that call. Copying pages one at a time in a loop — as this
    // used to do — gave every page its own copier, so anything shared across
    // pages got re-embedded once per page instead of once total, bloating the
    // output file well beyond what the content actually needs.
    const copiedPages = await output.copyPages(
        source,
        pages.map((p) => p.originalIndex)
    )

    for (let i = 0; i < pages.length; i++) {
        const page = pages[i]
        const copiedPage = copiedPages[i]
        output.addPage(copiedPage)

        if (page.rotationDelta !== 0) {
            const currentAngle = copiedPage.getRotation().angle
            copiedPage.setRotation(degrees((currentAngle + page.rotationDelta) % 360))
        }

        // Covers first, so replacement text placed over (or moved across) another
        // edit's cover is never hidden underneath it.
        const pageElements = elements
            .filter((el) => el.pageId === page.id)
            .sort((a, b) => Number(b.type === "whiteout") - Number(a.type === "whiteout"))
        for (const element of pageElements) {
            await drawElement(copiedPage, element, fonts, output, report)
        }
    }

    return output.save()
}
