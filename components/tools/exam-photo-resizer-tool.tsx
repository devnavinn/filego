"use client"

import { useEffect, useState } from "react"
import { ExternalLink } from "lucide-react"

import { ImageDropzone } from "@/components/tools/image-dropzone"
import {
    ImageLimitFields,
    parseLimits,
    toLimitText,
    type ImageLimitText,
} from "@/components/tools/image-limit-fields"
import { JpgResult } from "@/components/tools/jpg-result"
import { loadPicture, PictureFramer, type Picture } from "@/components/tools/picture-framer"
import { ToolSegmentedControl } from "@/components/tools/tool-segmented-control"
import { Button } from "@/components/ui/button"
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
} from "@/lib/exam-photo"

type Result = { blob: Blob; url: string }

const CUSTOM_ID = "custom"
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
    const [custom, setCustom] = useState<ImageLimitText>(() => toLimitText(setup.custom ?? DEFAULT_CUSTOM))
    // One picture per file type, so switching between photo and signature keeps both.
    const [pictures, setPictures] = useState<Partial<Record<ExamFileKind, Picture>>>({})
    const [result, setResult] = useState<Result | null>(null)
    const [error, setError] = useState<string | null>(null)

    const exam = EXAM_PRESETS.find(({ id }) => id === examId)
    const customSize = parseLimits(custom)
    const kinds = exam ? exam.files.map((file) => file.kind) : (["photo", "signature"] as ExamFileKind[])
    const spec: ExamFileSpec | null = exam
        ? (exam.files.find((file) => file.kind === kind) ?? exam.files[0])
        : "limits" in customSize
          ? { kind, ...customSize.limits, dpi: 200 }
          : null

    const activeKind = spec?.kind ?? kind
    const picture = pictures[activeKind]
    const img = picture?.img
    const whiten = picture?.whiten ?? false
    const { width = 0, height = 0, minKb = 0, maxKb = 0, dpi = 200 } = spec ?? {}
    const view = img && spec ? clampView(img, width, height, picture.view) : DEFAULT_VIEW
    const { zoom, x, y, turns } = view
    const frame = img && spec ? getFrameInfo(img, width, height, view) : null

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
            const next = await loadPicture(file)
            setPictures((current) => ({ ...current, [activeKind]: next }))
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not load that image.")
        }
    }

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-4 sm:p-6">
            {showHeading && (
                <div className="mb-6">
                    <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                        Exam Photo &amp; Signature Resizer
                    </h1>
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

                    {!exam && <ImageLimitFields value={custom} onChange={setCustom} />}
                    {!exam && "error" in customSize && (
                        <p role="alert" className="text-sm text-destructive">{customSize.error}</p>
                    )}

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
                            <PictureFramer
                                key={activeKind}
                                picture={picture}
                                width={width}
                                height={height}
                                canWhiten={activeKind === "signature" || activeKind === "declaration"}
                                onChange={updatePicture}
                                onRemove={() => setPictures({ ...pictures, [activeKind]: undefined })}
                            />
                        )
                    )}

                    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                </div>

                <JpgResult
                    result={picture ? result : null}
                    limits={{ width, height, minKb, maxKb }}
                    label={FILE_KIND_LABELS[activeKind].toLowerCase()}
                    filename={`${activeKind}.jpg`}
                    emptyText="Your resized file will appear here."
                    enlarged={frame?.enlarged}
                />
            </div>
        </div>
    )
}
