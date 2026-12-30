export type ExamFileKind = "photo" | "signature" | "thumb" | "declaration"

export type ExamFileSpec = {
    kind: ExamFileKind
    width: number
    height: number
    /** File size limits in KB. */
    minKb: number
    maxKb: number
    dpi: number
    note?: string
}

export type ExamPreset = {
    id: string
    name: string
    files: ExamFileSpec[]
    /** The official notice these numbers were read from. Leave out if we couldn't check one. */
    officialSource?: { label: string; url: string }
    note?: string
}

/** What the tool shows when a page opens it. */
export type ExamToolSetup = {
    /** A preset id, or "custom". */
    examId: string
    kind: ExamFileKind
    custom?: Pick<ExamFileSpec, "width" | "height" | "minKb" | "maxKb">
}

export const FILE_KIND_LABELS: Record<ExamFileKind, string> = {
    photo: "Photo",
    signature: "Signature",
    thumb: "Thumb impression",
    declaration: "Declaration",
}

/**
 * Checked on 30 December 2026. Only set `officialSource` after reading the
 * numbers in the exam body's own document.
 */
export const EXAM_PRESETS: ExamPreset[] = [
    {
        id: "ssc",
        name: "SSC",
        files: [
            {
                kind: "signature",
                width: 472,
                height: 157,
                minKb: 10,
                maxKb: 20,
                dpi: 200,
                note: "About 6.0 cm x 2.0 cm. One later page of the same notice says 4.0 cm x 2.0 cm, so check what your form shows.",
            },
        ],
        note: "SSC takes your photo live with the camera while you fill in the form, so there is no photo to upload.",
        officialSource: {
            label: "SSC CGL 2026 notice, para 9.4 to 9.6",
            url: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf",
        },
    },
    {
        id: "bank",
        name: "Bank exams",
        files: [
            { kind: "photo", width: 200, height: 230, minKb: 20, maxKb: 50, dpi: 200 },
            { kind: "signature", width: 140, height: 60, minKb: 10, maxKb: 20, dpi: 200 },
            { kind: "thumb", width: 240, height: 240, minKb: 20, maxKb: 50, dpi: 200 },
            { kind: "declaration", width: 800, height: 400, minKb: 50, maxKb: 100, dpi: 200 },
        ],
        note: "The format used in bank recruitment forms. IBPS and SBI forms usually ask for the same sizes, but check your own notice.",
        officialSource: {
            label: "Punjab & Sind Bank scanning guidelines, 2024",
            url: "https://punjabandsind.bank.in/system/uploads/document/2150_2024101518104187881.pdf",
        },
    },
    {
        id: "neet",
        name: "NEET UG",
        files: [
            { kind: "photo", width: 413, height: 531, minKb: 10, maxKb: 200, dpi: 300 },
            { kind: "signature", width: 413, height: 177, minKb: 10, maxKb: 100, dpi: 300 },
            { kind: "thumb", width: 413, height: 413, minKb: 10, maxKb: 200, dpi: 300 },
        ],
        note: "The KB limits are what matter here. The pixel size is our choice, at passport-photo shape.",
    },
    {
        id: "jee",
        name: "JEE Main",
        files: [
            { kind: "photo", width: 413, height: 531, minKb: 10, maxKb: 200, dpi: 300 },
            { kind: "signature", width: 413, height: 177, minKb: 10, maxKb: 50, dpi: 300 },
        ],
        note: "Guides disagree on the limits, so we use the strictest ones. The pixel size is our choice.",
    },
    {
        id: "upsc",
        name: "UPSC",
        files: [
            { kind: "photo", width: 413, height: 531, minKb: 20, maxKb: 200, dpi: 300 },
            {
                kind: "signature",
                width: 400,
                height: 500,
                minKb: 20,
                maxKb: 100,
                dpi: 300,
                note: "Sign three times, one below the other, on one sheet of white paper.",
            },
        ],
        note: "The photo's pixel size is our choice, at passport-photo shape.",
    },
    {
        id: "rrb",
        name: "Railway (RRB)",
        files: [
            {
                kind: "signature",
                width: 413,
                height: 236,
                minKb: 30,
                maxKb: 49,
                dpi: 300,
                note: "35 mm x 20 mm. Sign in running handwriting, not capital letters.",
            },
        ],
        note: "Recent RRB forms take your photo live with the camera, so there is no photo to upload.",
    },
]

/** How the picture sits in the frame. Offsets are fractions of the frame, so they fit any output size. */
export type FrameView = { zoom: number; x: number; y: number; turns: number }

export const DEFAULT_VIEW: FrameView = { zoom: 1, x: 0, y: 0, turns: 0 }

function layout(img: HTMLImageElement, width: number, height: number, view: FrameView) {
    const sideways = view.turns % 2 === 1
    const imageWidth = sideways ? img.naturalHeight : img.naturalWidth
    const imageHeight = sideways ? img.naturalWidth : img.naturalHeight
    const cover = Math.max(width / imageWidth, height / imageHeight)
    const contain = Math.min(width / imageWidth, height / imageHeight)
    const scale = cover * view.zoom
    return {
        scale,
        minZoom: contain / cover,
        maxX: Math.abs(imageWidth * scale - width) / 2 / width,
        maxY: Math.abs(imageHeight * scale - height) / 2 / height,
    }
}

/** Keeps the picture from being dragged out of the frame. */
export function clampView(img: HTMLImageElement, width: number, height: number, view: FrameView): FrameView {
    const zoom = Math.max(view.zoom, layout(img, width, height, view).minZoom)
    const { maxX, maxY } = layout(img, width, height, { ...view, zoom })
    return {
        ...view,
        zoom,
        x: Math.min(maxX, Math.max(-maxX, view.x)),
        y: Math.min(maxY, Math.max(-maxY, view.y)),
    }
}

export function getFrameInfo(img: HTMLImageElement, width: number, height: number, view: FrameView) {
    const { minZoom, scale } = layout(img, width, height, view)
    return { minZoom, enlarged: scale > 1.25 }
}

/** Draws the framed picture on white, filling the whole canvas. */
export function drawFrame(canvas: HTMLCanvasElement, img: HTMLImageElement, view: FrameView, whiten: boolean) {
    const ctx = canvas.getContext("2d", { willReadFrequently: whiten })
    if (!ctx) throw new Error("Canvas is not supported in this browser.")
    const { width, height } = canvas
    const { scale } = layout(img, width, height, view)

    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, width, height)
    ctx.imageSmoothingQuality = "high"
    ctx.translate(width / 2 + view.x * width, height / 2 + view.y * height)
    ctx.rotate((view.turns * Math.PI) / 2)
    ctx.scale(scale, scale)
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2)
    ctx.setTransform(1, 0, 0, 1, 0, 0)

    if (whiten) whitenPaper(ctx, width, height)
}

export type JoinLayout = "below" | "beside"
type Box = { x: number; y: number; width: number; height: number }

/**
 * Where the photo and signature go in a joined image.
 * `share` is the part of the image the signature takes, from 0 to 1.
 */
export function getJoinBoxes(layout: JoinLayout, width: number, height: number, share: number) {
    const total = layout === "below" ? height : width
    const gap = Math.max(2, Math.round(total * 0.015))
    const signatureSide = Math.max(1, Math.round((total - gap) * share))
    const photoSide = Math.max(1, total - gap - signatureSide)
    const photo: Box = { x: 0, y: 0, width, height }
    const signature: Box = { x: 0, y: 0, width, height }
    if (layout === "below") {
        photo.height = photoSide
        signature.height = signatureSide
        signature.y = photoSide + gap
    } else {
        photo.width = photoSide
        signature.width = signatureSide
        signature.x = photoSide + gap
    }
    return { photo, signature }
}

type FramedPicture = { img: HTMLImageElement; view: FrameView; whiten: boolean }

/** Draws framed pictures into their boxes on one white image. */
export function joinPictures(width: number, height: number, parts: { box: Box; picture: FramedPicture }[]) {
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Canvas is not supported in this browser.")
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, width, height)

    for (const { box, picture } of parts) {
        const part = document.createElement("canvas")
        part.width = box.width
        part.height = box.height
        drawFrame(part, picture.img, clampView(picture.img, box.width, box.height, picture.view), picture.whiten)
        ctx.drawImage(part, box.x, box.y)
    }
    return canvas
}

/** Turns grey or yellowish paper white and makes the ink darker. */
function whitenPaper(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const image = ctx.getImageData(0, 0, width, height)
    const { data } = image

    // Most of the picture is paper, so a bright-side percentile of each channel is the paper colour.
    const paper = [0, 1, 2].map((channel) => {
        const counts = new Uint32Array(256)
        let total = 0
        for (let i = channel; i < data.length; i += 4) {
            if (data[i] === 255) continue // Margins we added ourselves.
            counts[data[i]]++
            total++
        }
        let seen = 0
        for (let value = 0; value < 256; value++) {
            seen += counts[value]
            if (total && seen >= total * 0.6) return Math.max(value, 1)
        }
        return 255
    })

    for (let i = 0; i < data.length; i += 4) {
        for (let c = 0; c < 3; c++) {
            data[i + c] = 255 * Math.min(1, data[i + c] / (paper[c] * 0.85)) ** 1.5
        }
    }
    ctx.putImageData(image, 0, 0)
}

/** Splits a JPEG after its header and writes the print resolution into it. */
function withDpi(jpeg: Uint8Array, dpi: number): { head: Uint8Array; body: Uint8Array } {
    const hasHeader = jpeg[2] === 0xff && jpeg[3] === 0xe0 && jpeg[6] === 0x4a && jpeg[7] === 0x46
    const bodyStart = hasHeader ? 4 + ((jpeg[4] << 8) | jpeg[5]) : 2
    const head = new Uint8Array([
        0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1,
        1, dpi >> 8, dpi & 0xff, dpi >> 8, dpi & 0xff, 0, 0,
    ])
    return { head, body: jpeg.subarray(bodyStart) }
}

/** JPEG comment blocks that add exactly `bytes` to a file without touching the picture. */
function padding(bytes: number): Uint8Array {
    const out = new Uint8Array(bytes).fill(0x20)
    let at = 0
    while (at < bytes) {
        let size = Math.min(bytes - at, 65_000)
        // Never leave a remainder too small to hold a block header.
        if (bytes - at - size > 0 && bytes - at - size < 4) size -= 4
        out.set([0xff, 0xfe, (size - 2) >> 8, (size - 2) & 0xff], at)
        at += size
    }
    return out
}

function toJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            async (blob) => {
                if (blob) resolve(new Uint8Array(await blob.arrayBuffer()))
                else reject(new Error("Could not export the image."))
            },
            "image/jpeg",
            quality
        )
    })
}

/**
 * The best-looking JPEG inside the KB limits. Some sites count 1 KB as 1000 bytes
 * and others as 1024, so the result satisfies both.
 */
export async function exportWithinLimits(
    canvas: HTMLCanvasElement,
    { minKb, maxKb, dpi }: Pick<ExamFileSpec, "minKb" | "maxKb" | "dpi">
): Promise<Blob> {
    const headerRoom = 20
    const maxBytes = maxKb * 1000 - headerRoom
    const minBytes = minKb * 1024

    let best = await toJpeg(canvas, 1)
    if (best.length > maxBytes) {
        let low = 0.2
        let high = 1
        best = await toJpeg(canvas, low)
        if (best.length > maxBytes) {
            throw new Error(`This size can't fit in ${maxKb} KB. Use fewer pixels or a higher KB limit.`)
        }
        for (let i = 0; i < 7; i++) {
            const quality = (low + high) / 2
            const attempt = await toJpeg(canvas, quality)
            if (attempt.length <= maxBytes) {
                best = attempt
                low = quality
            } else {
                high = quality
            }
        }
    }

    const { head, body } = withDpi(best, dpi)
    const missing = minBytes - head.length - body.length
    const filler = missing > 0 ? padding(Math.max(missing, 4)) : new Uint8Array(0)
    return new Blob([head, filler, body] as BlobPart[], { type: "image/jpeg" })
}
