export type BackgroundModel = "light" | "detailed"

/** Input size each model expects, in pixels per side. */
export const MODEL_INPUT_SIZE: Record<BackgroundModel, number> = { light: 1024, detailed: 512 }

export type WorkerRequest = { id: number; model: BackgroundModel; pixels: ArrayBuffer }

export type WorkerResponse =
    | { type: "download"; progress: number }
    | { type: "starting" }
    | { type: "processing" }
    | { type: "done"; id: number; mask: ArrayBuffer; kept: number }
    | { type: "error"; id: number; reason: "download" | "run" }

// iPhones refuse to draw a canvas with more pixels than this.
const MAX_PIXELS = 16_777_216

function createCanvas(width: number, height: number) {
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Canvas is not supported in this browser.")
    ctx.imageSmoothingQuality = "high"
    return { canvas, ctx }
}

/** The photo squeezed to the square the model reads. Transparent areas become white. */
export function toModelInput(img: HTMLImageElement, model: BackgroundModel): ArrayBuffer {
    const size = MODEL_INPUT_SIZE[model]
    const { ctx } = createCanvas(size, size)
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, size, size)
    ctx.drawImage(img, 0, 0, size, size)
    return ctx.getImageData(0, 0, size, size).data.buffer as ArrayBuffer
}

/** Cuts the subject out of the full-size photo using the model's mask. */
export function applyMask(img: HTMLImageElement, mask: ArrayBuffer, model: BackgroundModel): HTMLCanvasElement {
    const size = MODEL_INPUT_SIZE[model]
    const small = createCanvas(size, size)
    small.ctx.putImageData(new ImageData(new Uint8ClampedArray(mask), size, size), 0, 0)

    const scale = Math.min(1, Math.sqrt(MAX_PIXELS / (img.naturalWidth * img.naturalHeight)))
    const { canvas, ctx } = createCanvas(
        Math.max(1, Math.floor(img.naturalWidth * scale)),
        Math.max(1, Math.floor(img.naturalHeight * scale))
    )
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    ctx.globalCompositeOperation = "destination-in"
    ctx.drawImage(small.canvas, 0, 0, canvas.width, canvas.height)
    return canvas
}

/** Puts a solid colour behind the cut-out. */
export function withBackground(cutout: HTMLCanvasElement, color: string): HTMLCanvasElement {
    const { canvas, ctx } = createCanvas(cutout.width, cutout.height)
    ctx.fillStyle = color
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(cutout, 0, 0)
    return canvas
}
