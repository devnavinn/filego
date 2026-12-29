"use client"

import { useEffect, useRef, useState } from "react"
import { Download, ImageOff, Loader2, WandSparkles } from "lucide-react"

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

type Status = { label: string; percent?: number }
type Backdrop = "transparent" | "white" | "color"
type Result = { canvas: HTMLCanvasElement; url: string }

const MODEL_NOTES: Record<BackgroundModel, string> = {
    light: "Best for people, and the lighter choice for phones. One-time download of about 60 MB.",
    detailed: "Best for products and objects. Needs a computer with 8 GB of memory or more. One-time download of about 115 MB.",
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
    const [backdrop, setBackdrop] = useState<Backdrop>("transparent")
    const [color, setColor] = useState("#2f80ed")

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
            if (backdrop === "transparent") {
                downloadBlob(await canvasToBlob(result.canvas, "image/png"), replaceExtension(file.name, "no-bg.png"))
            } else {
                const filled = withBackground(result.canvas, backdrop === "white" ? "#ffffff" : color)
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
                                {backdrop === "transparent" && <div className="absolute inset-0" style={CHECKERBOARD_STYLE} />}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={result.url}
                                    alt="Photo with the background removed"
                                    className="relative max-h-96 max-w-full object-contain"
                                    style={
                                        backdrop === "transparent"
                                            ? undefined
                                            : { backgroundColor: backdrop === "white" ? "#ffffff" : color }
                                    }
                                />
                            </div>

                            <div className="space-y-1.5">
                                <p className="text-xs font-medium text-muted-foreground">New background</p>
                                <div className="flex flex-wrap items-center gap-2">
                                    <ToolSegmentedControl
                                        value={backdrop}
                                        onChange={setBackdrop}
                                        options={[
                                            { value: "transparent", label: "Transparent" },
                                            { value: "white", label: "White" },
                                            { value: "color", label: "Colour" },
                                        ]}
                                    />
                                    {backdrop === "color" && (
                                        <input
                                            type="color"
                                            aria-label="Background colour"
                                            value={color}
                                            onChange={(e) => setColor(e.target.value)}
                                            className="h-9 w-12 cursor-pointer rounded-lg border border-border/60 bg-background p-1"
                                        />
                                    )}
                                </div>
                            </div>

                            <Button type="button" className="w-full rounded-full" onClick={handleDownload}>
                                <Download />
                                Download {backdrop === "transparent" ? "PNG" : "JPG"}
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
