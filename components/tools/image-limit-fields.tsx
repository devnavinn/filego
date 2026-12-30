"use client"

import { useId } from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export type ImageLimits = { width: number; height: number; minKb: number; maxKb: number }
/** What is typed in the boxes, which may not be a valid number yet. */
export type ImageLimitText = Record<keyof ImageLimits, string>

const FIELDS: { key: keyof ImageLimits; label: string; min: number; max: number }[] = [
    { key: "width", label: "Width (px)", min: 20, max: 4000 },
    { key: "height", label: "Height (px)", min: 20, max: 4000 },
    { key: "minKb", label: "Minimum KB", min: 0, max: 5000 },
    { key: "maxKb", label: "Maximum KB", min: 1, max: 5000 },
]

export function toLimitText({ width, height, minKb, maxKb }: ImageLimits): ImageLimitText {
    return { width: String(width), height: String(height), minKb: String(minKb), maxKb: String(maxKb) }
}

export function parseLimits(text: ImageLimitText): { limits: ImageLimits } | { error: string } {
    for (const { key, label, min, max } of FIELDS) {
        const value = Number(text[key])
        if (text[key].trim() === "" || !Number.isInteger(value) || value < min || value > max) {
            return { error: `${label} must be a whole number from ${min} to ${max}.` }
        }
    }
    const limits = {
        width: Number(text.width),
        height: Number(text.height),
        minKb: Number(text.minKb),
        maxKb: Number(text.maxKb),
    }
    // 1 KB is 1000 bytes on some sites and 1024 on others, so very narrow ranges can't satisfy both.
    if (limits.minKb * 1024 > limits.maxKb * 1000) return { error: "Maximum KB must be higher than minimum KB." }
    return { limits }
}

export function ImageLimitFields({ value, onChange }: { value: ImageLimitText; onChange: (value: ImageLimitText) => void }) {
    const id = useId()

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FIELDS.map(({ key, label, min, max }) => (
                <div key={key} className="space-y-1.5">
                    <Label htmlFor={`${id}-${key}`}>{label}</Label>
                    <Input
                        id={`${id}-${key}`}
                        type="number"
                        inputMode="numeric"
                        min={min}
                        max={max}
                        value={value[key]}
                        onChange={(e) => onChange({ ...value, [key]: e.target.value })}
                    />
                </div>
            ))}
        </div>
    )
}
