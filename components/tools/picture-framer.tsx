"use client"

import { useEffect, useId, useRef } from "react"
import { RotateCw, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { clampView, DEFAULT_VIEW, drawFrame, getFrameInfo, type FrameView } from "@/lib/exam-photo"
import { loadImageElement } from "@/lib/image-tool-utils"

export type Picture = { img: HTMLImageElement; name: string; view: FrameView; whiten: boolean }

const PREVIEW_SIDE = 720

export async function loadPicture(file: File): Promise<Picture> {
    const loaded = await loadImageElement(file)
    URL.revokeObjectURL(loaded.url)
    return { img: loaded.img, name: file.name, view: DEFAULT_VIEW, whiten: false }
}

type PictureFramerProps = {
    picture: Picture
    /** Size of the frame in the finished file, in pixels. */
    width: number
    height: number
    /** Offer "Make the paper white", for signatures and handwriting. */
    canWhiten?: boolean
    onChange: (change: Partial<Picture>) => void
    onRemove: () => void
}

/** Lets someone drag, zoom and rotate a picture inside a fixed frame. */
export function PictureFramer({ picture, width, height, canWhiten = false, onChange, onRemove }: PictureFramerProps) {
    const { img, name, whiten } = picture
    const view = clampView(img, width, height, picture.view)
    const { zoom, x, y, turns } = view
    const { minZoom } = getFrameInfo(img, width, height, view)

    const whitenId = useId()
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const dragRef = useRef<{ x: number; y: number; view: FrameView } | null>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const scale = PREVIEW_SIDE / Math.max(width, height)
        canvas.width = Math.max(1, Math.round(width * scale))
        canvas.height = Math.max(1, Math.round(height * scale))
        drawFrame(canvas, img, { zoom, x, y, turns }, whiten)
    }, [img, width, height, zoom, x, y, turns, whiten])

    function move(dx: number, dy: number, from: FrameView = view) {
        onChange({ view: clampView(img, width, height, { ...from, x: from.x + dx, y: from.y + dy }) })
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

    function endDrag() {
        dragRef.current = null
    }

    return (
        <div className="space-y-4 rounded-2xl border border-border/60 bg-muted/30 p-4">
            <div className="flex items-center justify-between gap-3">
                <p className="min-w-0 truncate text-xs font-medium" title={name}>
                    {name}
                </p>
                <Button type="button" size="sm" variant="outline" className="shrink-0 rounded-full" onClick={onRemove}>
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
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
            />
            <p className="text-center text-xs text-muted-foreground">Drag to move the picture.</p>

            <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground">Zoom</span>
                <Slider
                    aria-label="Zoom"
                    min={minZoom}
                    max={5}
                    step={0.01}
                    value={[zoom]}
                    onValueChange={([next]) => onChange({ view: { ...view, zoom: next } })}
                />
                <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="rounded-full"
                    onClick={() => onChange({ view: { ...DEFAULT_VIEW, turns: (turns + 1) % 4 } })}
                >
                    <RotateCw />
                    Rotate
                </Button>
            </div>

            {canWhiten && (
                <div className="flex items-center justify-between gap-3">
                    <Label htmlFor={whitenId}>Make the paper white</Label>
                    <Switch
                        id={whitenId}
                        checked={whiten}
                        onCheckedChange={(checked) => onChange({ whiten: checked })}
                    />
                </div>
            )}
        </div>
    )
}
