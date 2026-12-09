export type EditorTool =
    | "select"
    | "text"
    | "edit-text"
    | "image"
    | "rect"
    | "ellipse"
    | "line"
    | "draw"
    | "whiteout"
    | "highlight"

export type FontFamily = "sans" | "serif" | "mono"

export type EditorPage = {
    /** Stable identity, independent of position in the (reorderable) page list. */
    id: string
    /** Index into the ORIGINAL source PDF's pages — used at export time to copy the right page. */
    originalIndex: number
    /** Native page size in PDF points, at the page's own inherent rotation. */
    width: number
    height: number
    /** Additional rotation applied in the editor, on top of the page's inherent rotation. */
    rotationDelta: number
}

type ElementCommon = {
    id: string
    pageId: string
}

export type TextElement = ElementCommon & {
    type: "text"
    x: number
    y: number
    width: number
    height: number
    content: string
    fontSize: number
    color: string
    bold: boolean
    italic: boolean
    underline: boolean
    fontFamily: FontFamily
    /** Set when this text replaces existing PDF text: identifies the source run. */
    sourceKey?: string
    /** The cover (whiteout) element hiding the original text; removed together with this one. */
    coverId?: string
}

export type ImageElement = ElementCommon & {
    type: "image"
    x: number
    y: number
    width: number
    height: number
    dataUrl: string
    mimeType: "image/png" | "image/jpeg"
}

export type ShapeElement = ElementCommon & {
    type: "rect" | "ellipse" | "whiteout" | "highlight"
    x: number
    y: number
    width: number
    height: number
    color: string
    strokeWidth: number
    filled: boolean
}

export type LineElement = ElementCommon & {
    type: "line"
    x1: number
    y1: number
    x2: number
    y2: number
    color: string
    strokeWidth: number
}

export type DrawElement = ElementCommon & {
    type: "draw"
    points: { x: number; y: number }[]
    color: string
    strokeWidth: number
}

export type EditorElement = TextElement | ImageElement | ShapeElement | LineElement | DrawElement

export const DEFAULT_TEXT_COLOR = "#111827"
export const DEFAULT_SHAPE_COLOR = "#ef4444"
export const DEFAULT_STROKE_WIDTH = 2
export const DEFAULT_FONT_SIZE = 18
export const DEFAULT_HIGHLIGHT_COLOR = "#fde047"
export const HIGHLIGHT_OPACITY = 0.4
/** Line height used both in the on-screen editor and in the exported PDF, so they match. */
export const TEXT_LINE_HEIGHT = 1.2

/**
 * "Filego Devanagari" is the same Noto Sans Devanagari the export embeds,
 * declared with a Devanagari-only unicode-range — so it only downloads when
 * Hindi is typed, and Hindi looks the same on screen as in the saved PDF.
 */
const DEVANAGARI_FALLBACK = "'Filego Devanagari', 'Noto Sans Devanagari', 'Nirmala UI', 'Kohinoor Devanagari', Mangal"

export const CSS_FONT_STACK: Record<FontFamily, string> = {
    sans: `Helvetica, Arial, ${DEVANAGARI_FALLBACK}, sans-serif`,
    serif: `'Times New Roman', Times, ${DEVANAGARI_FALLBACK}, serif`,
    mono: `'Courier New', Courier, ${DEVANAGARI_FALLBACK}, monospace`,
}

const DEVANAGARI_RANGE = "U+0900-097F, U+A8E0-A8FF, U+1CD0-1CFF, U+200C-200D, U+20B9, U+25CC"
export const DEVANAGARI_FONT_FACE_CSS = [400, 700]
    .map(
        (weight) => `@font-face{font-family:'Filego Devanagari';font-style:normal;font-weight:${weight};font-display:swap;` +
            `src:url(/fonts/NotoSansDevanagari-${weight === 700 ? "Bold" : "Regular"}.ttf) format('truetype');` +
            `unicode-range:${DEVANAGARI_RANGE};}`
    )
    .join("")
