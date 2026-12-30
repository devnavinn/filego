"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Download, ImageOff, Loader2, Pipette, WandSparkles } from "lucide-react"

import { CHECKERBOARD_STYLE, ImageDropzone } from "@/components/tools/image-dropzone"
import { ToolSegmentedControl } from "@/components/tools/tool-segmented-control"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
    applyMask,
    toModelInput,
    withBackground,
    type BackgroundModel,
    type WorkerRequest,
    type WorkerResponse,
} from "@/lib/background-removal"
import { canvasToBlob, downloadBlob, loadImageElement, replaceExtension } from "@/lib/image-tool-utils"
import { cn } from "@/lib/utils"

type Status = { label: string; percent?: number }
type Result = { canvas: HTMLCanvasElement; url: string }

const MODEL_NOTES: Record<BackgroundModel, string> = {
    light: "Best for people, and the lighter choice for phones. One-time download of about 60 MB.",
    detailed: "Best for products and objects. Needs a computer with 8 GB of memory or more. One-time download of about 115 MB.",
}

const PRESET_COLORS = [
    { name: "White", value: "#ffffff" },
    { name: "Light grey", value: "#e5e7eb" },
    { name: "Dark grey", value: "#4b5563" },
    { name: "Black", value: "#000000" },
    { name: "Cream", value: "#f5ebdc" },
    { name: "Light blue", value: "#bfdbfe" },
    { name: "Blue", value: "#2563eb" },
    { name: "Navy", value: "#1e3a5f" },
    { name: "Teal", value: "#14b8a6" },
    { name: "Green", value: "#22c55e" },
    { name: "Yellow", value: "#facc15" },
    { name: "Orange", value: "#f97316" },
    { name: "Red", value: "#dc2626" },
    { name: "Pink", value: "#f9a8d4" },
    { name: "Purple", value: "#8b5cf6" },
]

const SWATCH_CLASS =
    "relative flex size-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-foreground/20 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
const SELECTED_CLASS = "ring-2 ring-primary ring-offset-2 ring-offset-background"

/** Black or white, whichever is easier to see on the colour. */
function contrastColor(hex: string) {
    const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))
    return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#000000" : "#ffffff"
}

const ERRORS = {
    download: "Couldn't download the background remover. Check your internet connection, turn off ad-blockers for this site, and try again.",
    run: "This device couldn't process the image, probably because it ran out of memory. Close other tabs and try again, or use the Standard mode.",
    empty: "We couldn't find a clear subject in this photo. Try the other mode, or crop closer to what you want to keep.",
}

export function BackgroundRemoverTool() {
    const [file, setFile] = useState<File | null>(null)
    const [model, setModel] = useState<BackgroundModel>("light")
    const [status, setStatus] = useState<Status | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [result, setResult] = useState<Result | null>(null)
    // null keeps the background transparent.
    const [backdrop, setBackdrop] = useState<string | null>(null)
    const isCustom = backdrop !== null && !PRESET_COLORS.some(({ value }) => value === backdrop)

    const workerRef = useRef<{ worker: Worker; model: BackgroundModel } | null>(null)
    const jobRef = useRef(0)

    function stopWorker() {
        workerRef.current?.worker.terminate()
        workerRef.current = null
    }

    useEffect(() => () => workerRef.current?.worker.terminate(), [])

    useEffect(() => {
        if (!result) return
        return () => URL.revokeObjectURL(result.url)
    }, [result])

    /** Drops the current result and any job that is still running. */
    function reset() {
        jobRef.current++
        if (status) stopWorker()
        setStatus(null)
        setError(null)
        setResult(null)
    }

    function getWorker(): Worker {
        if (workerRef.current?.model !== model) {
            stopWorker()
            const worker = new Worker(new URL("../../workers/background-removal.worker.ts", import.meta.url), {
                type: "module",
            })
            workerRef.current = { worker, model }
        }
        return workerRef.current!.worker
    }

    function runModel(id: number, pixels: ArrayBuffer): Promise<{ mask: ArrayBuffer; kept: number }> {
        const worker = getWorker()

        return new Promise((resolve, reject) => {
            worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => {
                if (id !== jobRef.current) return
                if (data.type === "download") {
                    setStatus({ label: "Downloading (first time only)...", percent: Math.round(data.progress * 100) })
                } else if (data.type === "starting") {
                    setStatus({ label: "Getting ready..." })
                } else if (data.type === "processing") {
                    setStatus({ label: "Removing the background..." })
                } else if (data.type === "done") {
                    resolve(data)
                } else {
                    reject(new Error(ERRORS[data.reason]))
                }
            }
            worker.onerror = () => reject(new Error(ERRORS.run))
            const request: WorkerRequest = { id, model, pixels }
            worker.postMessage(request, [pixels])
        })
    }

    async function handleRemove() {
        if (!file) return
        reset()
        setStatus({ label: "Getting ready..." })

        const job = jobRef.current
        try {
            const loaded = await loadImageElement(file)
            URL.revokeObjectURL(loaded.url)
            if (job !== jobRef.current) return
            const { mask, kept } = await runModel(job, toModelInput(loaded.img, model))
            if (kept < 0.002) throw new Error(ERRORS.empty)

            const canvas = applyMask(loaded.img, mask, model)
            const blob = await canvasToBlob(canvas, "image/png")
            if (job !== jobRef.current) return
            setResult({ canvas, url: URL.createObjectURL(blob) })
        } catch (err) {
            if (job !== jobRef.current) return
            // A crashed engine can't be reused.
            if (!(err instanceof Error && err.message === ERRORS.empty)) stopWorker()
            setError(err instanceof Error ? err.message : ERRORS.run)
        }
        setStatus(null)
    }

    async function handleDownload() {
        if (!file || !result) return
        try {
            if (backdrop === null) {
                downloadBlob(await canvasToBlob(result.canvas, "image/png"), replaceExtension(file.name, "no-bg.png"))
            } else {
                const filled = withBackground(result.canvas, backdrop)
                downloadBlob(await canvasToBlob(filled, "image/jpeg", 0.95), replaceExtension(file.name, "new-bg.jpg"))
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not export the image.")
        }
    }

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-4 sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">Background Remover</h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Cut out the subject of a photo. Your photo stays on your device.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="min-w-0 space-y-4">
                    <ImageDropzone
                        file={file}
                        accept="image/png,image/jpeg,image/webp"
                        onFileSelect={(next) => {
                            reset()
                            setFile(next)
                        }}
                        onClear={() => {
                            reset()
                            setFile(null)
                        }}
                    />

                    {file && (
                        <div className="space-y-4 rounded-2xl border border-border/60 bg-muted/30 p-4">
                            <div className="space-y-1.5">
                                <p className="text-xs font-medium text-muted-foreground">Mode</p>
                                <ToolSegmentedControl
                                    value={model}
                                    onChange={(next) => {
                                        if (next === model) return
                                        reset()
                                        setModel(next)
                                    }}
                                    options={[
                                        { value: "light", label: "Standard" },
                                        { value: "detailed", label: "Detailed" },
                                    ]}
                                />
                                <p className="text-xs text-muted-foreground">{MODEL_NOTES[model]}</p>
                            </div>

                            <Button type="button" className="w-full rounded-full" onClick={handleRemove} disabled={!!status}>
                                {status ? <Loader2 className="animate-spin" /> : <WandSparkles />}
                                {status ? "Working..." : "Remove background"}
                            </Button>

                            {status && (
                                <div className="space-y-2" role="status" aria-live="polite">
                                    <p className="text-xs text-muted-foreground">
                                        {status.label}
                                        {status.percent !== undefined && ` ${status.percent}%`}
                                    </p>
                                    {status.percent !== undefined && <Progress value={status.percent} className="h-1.5" />}
                                </div>
                            )}
                        </div>
                    )}

                    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                </div>

                <div className="min-w-0 space-y-3">
                    <p className="text-sm font-medium">Result</p>
                    {result ? (
                        <div className="space-y-4 rounded-2xl border border-border/60 bg-muted/30 p-4">
                            <div className="relative flex justify-center overflow-hidden rounded-xl border border-border/60 bg-background">
                                {backdrop === null && <div className="absolute inset-0" style={CHECKERBOARD_STYLE} />}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={result.url}
                                    alt="Photo with the background removed"
                                    className="relative max-h-96 max-w-full object-contain"
                                    style={backdrop === null ? undefined : { backgroundColor: backdrop }}
                                />
                            </div>

                            <div className="space-y-2.5">
                                <p className="text-xs font-medium text-muted-foreground">New background</p>
                                <div role="group" aria-label="New background" className="flex flex-wrap gap-2.5">
                                    <button
                                        type="button"
                                        title="Transparent"
                                        aria-label="Transparent"
                                        aria-pressed={backdrop === null}
                                        onClick={() => setBackdrop(null)}
                                        className={cn(SWATCH_CLASS, backdrop === null && SELECTED_CLASS)}
                                    >
                                        <span className="absolute inset-0" style={CHECKERBOARD_STYLE} />
                                        {backdrop === null && <Check className="relative size-4 text-foreground" />}
                                    </button>
                                    {PRESET_COLORS.map(({ name, value }) => (
                                        <button
                                            key={value}
                                            type="button"
                                            title={name}
                                            aria-label={name}
                                            aria-pressed={backdrop === value}
                                            onClick={() => setBackdrop(value)}
                                            className={cn(SWATCH_CLASS, backdrop === value && SELECTED_CLASS)}
                                            style={{ backgroundColor: value }}
                                        >
                                            {backdrop === value && (
                                                <Check className="size-4" style={{ color: contrastColor(value) }} />
                                            )}
                                        </button>
                                    ))}
                                    <label
                                        title="Custom colour"
                                        className={cn(
                                            SWATCH_CLASS,
                                            "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
                                            isCustom && SELECTED_CLASS
                                        )}
                                        style={{
                                            background: isCustom
                                                ? backdrop
                                                : "conic-gradient(#ef4444, #eab308, #22c55e, #06b6d4, #3b82f6, #d946ef, #ef4444)",
                                        }}
                                    >
                                        <Pipette
                                            className="size-4"
                                            style={{ color: isCustom ? contrastColor(backdrop) : "#ffffff" }}
                                        />
                                        <input
                                            type="color"
                                            aria-label="Custom colour"
                                            value={backdrop ?? "#2f80ed"}
                                            onChange={(e) => setBackdrop(e.target.value)}
                                            className="absolute inset-0 size-full cursor-pointer opacity-0"
                                        />
                                    </label>
                                </div>
                            </div>

                            <Button type="button" className="w-full rounded-full" onClick={handleDownload}>
                                <Download />
                                Download {backdrop === null ? "PNG" : "JPG"}
                            </Button>
                            <p className="text-xs text-muted-foreground">
                                {result.canvas.width} x {result.canvas.height} px
                            </p>
                        </div>
                    ) : (
                        <div className="flex min-h-56 flex-col items-center justify-center gap-2 rounded-2xl border border-border/60 bg-muted/30 p-6 text-muted-foreground">
                            <ImageOff className="h-8 w-8" />
                            <p className="text-xs">Your cut-out will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
