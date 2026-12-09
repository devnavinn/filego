"use client"

import { Loader2 } from "lucide-react"

import { Progress } from "@/components/ui/progress"

type FFmpegStatusProps = {
    isLoadingEngine: boolean
    isProcessing: boolean
    progress: number
    statusText?: string
}

export function FFmpegStatus({ isLoadingEngine, isProcessing, progress, statusText }: FFmpegStatusProps) {
    if (!isLoadingEngine && !isProcessing) return null

    const percent = Math.round(progress * 100)

    return (
        <div className="space-y-2 rounded-2xl border border-border/60 bg-muted/30 p-4" role="status" aria-live="polite">
            <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    {isLoadingEngine
                        ? "Getting the editor ready (one-time ~30MB download)..."
                        : statusText || "Processing your file..."}
                </p>
                {!isLoadingEngine && percent > 0 && (
                    <span className="text-xs tabular-nums text-muted-foreground">{percent}%</span>
                )}
            </div>
            {!isLoadingEngine && <Progress value={percent} className="h-1.5" />}
            <p className="text-[11px] text-muted-foreground">
                Everything runs on your device. Keep this tab open until it finishes. Long or large files can take a few minutes.
            </p>
        </div>
    )
}
