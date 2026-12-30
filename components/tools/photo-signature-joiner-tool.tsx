"use client"

import { useEffect, useState } from "react"

import { ImageDropzone } from "@/components/tools/image-dropzone"
import {
    ImageLimitFields,
    parseLimits,
    toLimitText,
    type ImageLimits,
    type ImageLimitText,
} from "@/components/tools/image-limit-fields"
import { JpgResult } from "@/components/tools/jpg-result"
import { loadPicture, PictureFramer, type Picture } from "@/components/tools/picture-framer"
import { ToolSegmentedControl } from "@/components/tools/tool-segmented-control"
import { Slider } from "@/components/ui/slider"
import { exportWithinLimits, getFrameInfo, getJoinBoxes, joinPictures, type JoinLayout } from "@/lib/exam-photo"

type PartName = "photo" | "signature"

const PARTS: { name: PartName; label: string }[] = [
    { name: "photo", label: "Photo" },
    { name: "signature", label: "Signature" },
]

/** A passport-shaped photo with a wide signature, in each layout. */
const STARTING_SIZE: Record<JoinLayout, { limits: ImageLimits; share: number }> = {
    below: { limits: { width: 350, height: 570, minKb: 20, maxKb: 100 }, share: 0.2 },
    beside: { limits: { width: 600, height: 300, minKb: 20, maxKb: 100 }, share: 0.6 },
}

export function PhotoSignatureJoinerTool() {
    const [layout, setLayout] = useState<JoinLayout>("below")
    const [text, setText] = useState<ImageLimitText>(() => toLimitText(STARTING_SIZE.below.limits))
    const [share, setShare] = useState(STARTING_SIZE.below.share)
    const [pictures, setPictures] = useState<Record<PartName, Picture | null>>({ photo: null, signature: null })
    const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null)
    const [error, setError] = useState<string | null>(null)

    const size = parseLimits(text)
    const limits = "limits" in size ? size.limits : null
    const { width = 0, height = 0, minKb = 0, maxKb = 0 } = limits ?? {}
    const boxes = limits ? getJoinBoxes(layout, width, height, share) : null
    const { photo, signature } = pictures

    useEffect(() => {
        if (!photo || !signature || !width) return
        let cancelled = false
        let url: string | null = null
        const timer = setTimeout(async () => {
            try {
                const places = getJoinBoxes(layout, width, height, share)
                const canvas = joinPictures(width, height, [
                    { box: places.photo, picture: photo },
                    { box: places.signature, picture: signature },
                ])
                const blob = await exportWithinLimits(canvas, { minKb, maxKb, dpi: 200 })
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
    }, [photo, signature, layout, width, height, share, minKb, maxKb])

    function changeLayout(next: JoinLayout) {
        if (next === layout) return
        setLayout(next)
        setShare(STARTING_SIZE[next].share)
        // KB limits come from the form, so only the shape changes.
        const { limits: start } = STARTING_SIZE[next]
        setText({ ...text, width: String(start.width), height: String(start.height) })
    }

    function updatePicture(name: PartName, change: Partial<Picture>) {
        setPictures((current) => {
            const existing = current[name]
            return existing ? { ...current, [name]: { ...existing, ...change } } : current
        })
    }

    async function handleFile(name: PartName, file: File) {
        setError(null)
        try {
            const picture = await loadPicture(file)
            setPictures((current) => ({ ...current, [name]: picture }))
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not load that image.")
        }
    }

    const enlarged =
        boxes !== null &&
        PARTS.some(({ name }) => {
            const picture = pictures[name]
            return picture && getFrameInfo(picture.img, boxes[name].width, boxes[name].height, picture.view).enlarged
        })

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-4 sm:p-6">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Join Photo and Signature</h1>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Put both in one JPG at the size your form needs. Your files stay on your device.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="min-w-0 space-y-4">
                    <div className="space-y-1.5">
                        <p className="text-xs font-medium text-muted-foreground">Signature position</p>
                        <ToolSegmentedControl
                            value={layout}
                            onChange={changeLayout}
                            options={[
                                { value: "below", label: "Below the photo" },
                                { value: "beside", label: "Beside the photo" },
                            ]}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <p className="text-xs font-medium text-muted-foreground">Size of the joined image</p>
                        <ImageLimitFields value={text} onChange={setText} />
                    </div>
                    {"error" in size && <p role="alert" className="text-sm text-destructive">{size.error}</p>}

                    <div className="flex items-center gap-3">
                        <span className="shrink-0 text-xs font-medium text-muted-foreground">Signature space</span>
                        <Slider
                            aria-label="Signature space"
                            min={0.1}
                            max={0.8}
                            step={0.01}
                            value={[share]}
                            onValueChange={([next]) => setShare(next)}
                        />
                        <span className="w-9 shrink-0 text-right text-xs text-muted-foreground">
                            {Math.round(share * 100)}%
                        </span>
                    </div>

                    {PARTS.map(({ name, label }) => {
                        const picture = pictures[name]
                        return (
                            <section key={name} aria-label={label} className="space-y-1.5">
                                <p className="text-sm font-medium">{label}</p>
                                {!picture ? (
                                    <ImageDropzone
                                        accept="image/png,image/jpeg,image/webp"
                                        onFileSelect={(file) => handleFile(name, file)}
                                        hint={`Add your ${name} (PNG, JPG, or WEBP)`}
                                    />
                                ) : (
                                    boxes && (
                                        <PictureFramer
                                            picture={picture}
                                            width={boxes[name].width}
                                            height={boxes[name].height}
                                            canWhiten={name === "signature"}
                                            onChange={(change) => updatePicture(name, change)}
                                            onRemove={() => setPictures({ ...pictures, [name]: null })}
                                        />
                                    )
                                )}
                            </section>
                        )
                    })}

                    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                </div>

                <JpgResult
                    result={result}
                    limits={{ width, height, minKb, maxKb }}
                    label="joined image"
                    filename="photo-signature.jpg"
                    emptyText={
                        photo && !signature
                            ? "Now add your signature."
                            : signature && !photo
                              ? "Now add your photo."
                              : "Add your photo and signature to see them joined here."
                    }
                    enlarged={enlarged}
                />
            </div>
        </div>
    )
}
