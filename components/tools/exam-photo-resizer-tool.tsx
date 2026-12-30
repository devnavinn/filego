"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Download, ExternalLink, ImageOff, RotateCw, X } from "lucide-react"

import { ImageDropzone } from "@/components/tools/image-dropzone"
import { ToolSegmentedControl } from "@/components/tools/tool-segmented-control"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
    clampView,
    DEFAULT_VIEW,
    drawFrame,
    EXAM_PRESETS,
    exportWithinLimits,
    FILE_KIND_LABELS,
    getFrameInfo,
    type ExamFileKind,
    type ExamFileSpec,
    type ExamToolSetup,
    type FrameView,
} from "@/lib/exam-photo"
import { downloadBlob, loadImageElement } from "@/lib/image-tool-utils"
import { formatBytes } from "@/lib/image-utils"

type Picture = { img: HTMLImageElement; name: string; view: FrameView; whiten: boolean }
type Result = { blob: Blob; url: string }
type CustomField = "width" | "height" | "minKb" | "maxKb"

const CUSTOM_ID = "custom"
const PREVIEW_SIDE = 720

const CUSTOM_FIELDS: { key: CustomField; label: string; min: number; max: number }[] = [
    { key: "width", label: "Width (px)", min: 20, max: 4000 },
    { key: "height", label: "Height (px)", min: 20, max: 4000 },
    { key: "minKb", label: "Minimum KB", min: 0, max: 5000 },
    { key: "maxKb", label: "Maximum KB", min: 1, max: 5000 },
]

function checkCustom(values: Record<CustomField, string>): string | null {
    for (const { key, label, min, max } of CUSTOM_FIELDS) {
        const value = Number(values[key])
        if (values[key].trim() === "" || !Number.isInteger(value) || value < min || value > max) {
            return `${label} must be a whole number from ${min} to ${max}.`
        }
    }
    // 1 KB is 1000 bytes on some sites and 1024 on others, so very narrow ranges can't satisfy both.
    if (Number(values.minKb) * 1024 > Number(values.maxKb) * 1000) {
        return "Maximum KB must be higher than minimum KB."
    }
    return null
}

const DEFAULT_SETUP: ExamToolSetup = { examId: EXAM_PRESETS[0].id, kind: "signature" }
const DEFAULT_CUSTOM = { width: 200, height: 230, minKb: 20, maxKb: 50 }

type ExamPhotoResizerToolProps = {
    setup?: ExamToolSetup
    /** Turn off when the page already has its own heading. */
    showHeading?: boolean
}

export function ExamPhotoResizerTool({ setup = DEFAULT_SETUP, showHeading = true }: ExamPhotoResizerToolProps) {
    const [examId, setExamId] = useState(setup.examId)
    const [kind, setKind] = useState<ExamFileKind>(setup.kind)
    const [custom, setCustom] = useState<Record<CustomField, string>>(() => {
        const { width, height, minKb, maxKb } = setup.custom ?? DEFAULT_CUSTOM
        return { width: String(width), height: String(height), minKb: String(minKb), maxKb: String(maxKb) }
    })
    // One picture per file type, so switching between photo and signature keeps both.
    const [pictures, setPictures] = useState<Partial<Record<ExamFileKind, Picture>>>({})
    const [result, setResult] = useState<Result | null>(null)
    const [error, setError] = useState<string | null>(null)

    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const dragRef = useRef<{ x: number; y: number; view: FrameView } | null>(null)

    const exam = EXAM_PRESETS.find(({ id }) => id === examId)
    const customError = exam ? null : checkCustom(custom)
    const kinds = exam ? exam.files.map((file) => file.kind) : (["photo", "signature"] as ExamFileKind[])
    const spec: ExamFileSpec | null = exam
        ? (exam.files.find((file) => file.kind === kind) ?? exam.files[0])
        : customError
          ? null
          : {
                kind,
                width: Number(custom.width),
                height: Number(custom.height),
                minKb: Number(custom.minKb),
                maxKb: Number(custom.maxKb),
                dpi: 200,
            }

    const activeKind = spec?.kind ?? kind
    const picture = pictures[activeKind]
    const img = picture?.img
    const whiten = picture?.whiten ?? false
    const { width = 0, height = 0, minKb = 0, maxKb = 0, dpi = 200 } = spec ?? {}
    const view = img && spec ? clampView(img, width, height, picture.view) : DEFAULT_VIEW
    const { zoom, x, y, turns } = view
    const frame = img && spec ? getFrameInfo(img, width, height, view) : null

    // Live preview.
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas || !img || !width) return
        const scale = PREVIEW_SIDE / Math.max(width, height)
        canvas.width = Math.round(width * scale)
        canvas.height = Math.round(height * scale)
        drawFrame(canvas, img, { zoom, x, y, turns }, whiten)
    }, [img, width, height, zoom, x, y, turns, whiten])

    // The finished file, rebuilt shortly after the last change.
    useEffect(() => {
        if (!img || !width) return
        let cancelled = false
        let url: string | null = null
        const timer = setTimeout(async () => {
            try {
                const canvas = document.createElement("canvas")
                canvas.width = width
                canvas.height = height
                drawFrame(canvas, img, { zoom, x, y, turns }, whiten)
                const blob = await exportWithinLimits(canvas, { minKb, maxKb, dpi })
                if (cancelled) return
                url = URL.createObjectURL(blob)
                setResult({ blob, url })
            } catch (err) {
                if (!cancelled) setError(err instanceof Error ? err.message : "Could not export the image.")
            }
        }, 250)
        return () => {
            cancelled = true
            clearTimeout(timer)
            if (url) URL.revokeObjectURL(url)
            // An old result must never be downloadable with new settings.
            setResult(null)
            setError(null)
        }
    }, [img, width, height, minKb, maxKb, dpi, zoom, x, y, turns, whiten])

    function updatePicture(change: Partial<Picture>) {
        setPictures((current) => {
            const existing = current[activeKind]
            return existing ? { ...current, [activeKind]: { ...existing, ...change } } : current
        })
    }

    async function handleFile(file: File) {
        setError(null)
        try {
            const loaded = await loadImageElement(file)
            URL.revokeObjectURL(loaded.url)
            setPictures((current) => ({
                ...current,
                [activeKind]: { img: loaded.img, name: file.name, view: DEFAULT_VIEW, whiten: false },
            }))
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not load that image.")
        }
    }

    function move(dx: number, dy: number, from: FrameView = view) {
        if (!img) return
        updatePicture({ view: clampView(img, width, height, { ...from, x: from.x + dx, y: from.y + dy }) })
    }

    function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
        const drag = dragRef.current
        if (!drag) return
        const box = e.currentTarget.getBoundingClientRect()
        move((e.clientX - drag.x) / box.width, (e.clientY - drag.y) / box.height, drag.view)
    }

    function handleKeyDown(e: React.KeyboardEvent) {
        const step = { ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, -0.01], ArrowDown: [0, 0.01] }[e.key]
        if (!step) return
        e.preventDefault()
        move(step[0], step[1])
    }

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-4 sm:p-6">
            {showHeading && (
                <div className="mb-6">
                    <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                        Exam Photo &amp; Signature Resizer
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                        Pick your exam and get a JPG with the right pixels and KB. Your files stay on your device.
                    </p>
                </div>
            )}

            <div className="space-y-2" role="group" aria-label="Exam">
                <p className="text-xs font-medium text-muted-foreground">Exam</p>
                <div className="flex flex-wrap gap-2">
                    {[...EXAM_PRESETS, { id: CUSTOM_ID, name: "Custom size" }].map(({ id, name }) => (
                        <Button
                            key={id}
                            type="button"
                            size="sm"
                            variant={examId === id ? "default" : "outline"}
                            aria-pressed={examId === id}
                            className="rounded-full"
                            onClick={() => setExamId(id)}
                        >
                            {name}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="min-w-0 space-y-4">
                    {kinds.length > 1 && (
                        <ToolSegmentedControl
                            value={activeKind}
                            onChange={setKind}
                            options={kinds.map((value) => ({ value, label: FILE_KIND_LABELS[value] }))}
                        />
                    )}

                    {!exam && (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {CUSTOM_FIELDS.map(({ key, label, min, max }) => (
                                <div key={key} className="space-y-1.5">
                                    <Label htmlFor={`exam-${key}`}>{label}</Label>
                                    <Input
                                        id={`exam-${key}`}
                                        type="number"
                                        inputMode="numeric"
                                        min={min}
                                        max={max}
                                        value={custom[key]}
                                        onChange={(e) => setCustom({ ...custom, [key]: e.target.value })}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                    {customError && <p role="alert" className="text-sm text-destructive">{customError}</p>}

                    {spec && (
                        <div className="space-y-2 rounded-2xl border border-border/60 bg-muted/30 p-4 text-xs text-muted-foreground">
                            <p className="text-sm font-medium text-foreground">
                                {FILE_KIND_LABELS[activeKind]}: {width} x {height} px, {minKb} to {maxKb} KB, JPG
                            </p>
                            {spec.note && <p>{spec.note}</p>}
                            {exam?.note && <p>{exam.note}</p>}
                            {exam &&
                                (exam.officialSource ? (
                                    <p>
                                        Source:{" "}
                                        <a
                                            href={exam.officialSource.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                                        >
                                            {exam.officialSource.label}
                                            <ExternalLink className="size-3" />
                                        </a>
                                    </p>
                                ) : (
                                    <p className="font-medium text-foreground">
                                        We took these limits from exam guides, not the official notice. Compare them with
                                        your form before you upload.
                                    </p>
                                ))}
                        </div>
                    )}

                    {!picture ? (
                        <ImageDropzone
                            key={activeKind}
                            accept="image/png,image/jpeg,image/webp"
                            onFileSelect={handleFile}
                            hint={`Add your ${FILE_KIND_LABELS[activeKind].toLowerCase()} (PNG, JPG, or WEBP)`}
                        />
                    ) : (
                        spec && (
                            <div className="space-y-4 rounded-2xl border border-border/60 bg-muted/30 p-4">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="min-w-0 truncate text-xs font-medium" title={picture.name}>
                                        {picture.name}
                                    </p>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="shrink-0 rounded-full"
                                        onClick={() => setPictures({ ...pictures, [activeKind]: undefined })}
                                    >
                                        <X />
                                        Remove
                                    </Button>
                                </div>

                                <canvas
                                    ref={canvasRef}
                                    tabIndex={0}
                                    role="img"
                                    aria-label="Picture position. Drag, or use the arrow keys, to move the picture."
                                    className="mx-auto block w-full cursor-move touch-none rounded-lg border border-border bg-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                    style={{ maxWidth: Math.min(480, (340 * width) / height) }}
                                    onKeyDown={handleKeyDown}
                                    onPointerDown={(e) => {
                                        e.currentTarget.setPointerCapture(e.pointerId)
                                        dragRef.current = { x: e.clientX, y: e.clientY, view }
                                    }}
                                    onPointerMove={handlePointerMove}
                                    onPointerUp={() => {
                                        dragRef.current = null
                                    }}
                                    onPointerCancel={() => {
                                        dragRef.current = null
                                    }}
                                />
                                <p className="text-center text-xs text-muted-foreground">Drag to move the picture.</p>

                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-medium text-muted-foreground">Zoom</span>
                                    <Slider
                                        aria-label="Zoom"
                                        min={frame?.minZoom ?? 1}
                                        max={5}
                                        step={0.01}
                                        value={[zoom]}
                                        onValueChange={([next]) => updatePicture({ view: { ...view, zoom: next } })}
                                    />
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="rounded-full"
                                        onClick={() =>
                                            updatePicture({ view: { ...DEFAULT_VIEW, turns: (turns + 1) % 4 } })
                                        }
                                    >
                                        <RotateCw />
                                        Rotate
                                    </Button>
                                </div>

                                {(activeKind === "signature" || activeKind === "declaration") && (
                                    <div className="flex items-center justify-between gap-3">
                                        <Label htmlFor="exam-whiten">Make the paper white</Label>
                                        <Switch
                                            id="exam-whiten"
                                            checked={whiten}
                                            onCheckedChange={(checked) => updatePicture({ whiten: checked })}
                                        />
                                    </div>
                                )}
                            </div>
                        )
                    )}

                    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                </div>

                <div className="min-w-0 space-y-3">
                    <p className="text-sm font-medium">Result</p>
                    <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border border-border/60 bg-muted/30 p-6">
                        {picture && result ? (
                            <>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={result.url}
                                    alt={`Resized ${FILE_KIND_LABELS[activeKind].toLowerCase()}`}
                                    className="max-h-72 max-w-full border border-border/60 object-contain"
                                />
                                <ul className="space-y-1 text-xs">
                                    {[
                                        `${width} x ${height} px`,
                                        `${formatBytes(result.blob.size)} (allowed: ${minKb} to ${maxKb} KB)`,
                                        "JPG format",
                                    ].map((line) => (
                                        <li key={line} className="flex items-center gap-2">
                                            <Check className="size-3.5 shrink-0 text-primary" />
                                            {line}
                                        </li>
                                    ))}
                                </ul>
                                {frame?.enlarged && (
                                    <p className="text-center text-xs text-muted-foreground">
                                        Your picture is smaller than the size needed, so it may look soft. Zoom out or use
                                        a larger picture.
                                    </p>
                                )}
                                <Button
                                    type="button"
                                    className="w-full rounded-full"
                                    onClick={() => downloadBlob(result.blob, `${activeKind}.jpg`)}
                                >
                                    <Download />
                                    Download {FILE_KIND_LABELS[activeKind].toLowerCase()}
                                </Button>
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                <ImageOff className="h-8 w-8" />
                                <p className="text-xs">Your resized file will appear here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
