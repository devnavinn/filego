"use client"

import { useState } from "react"
import { fetchFile } from "@ffmpeg/util"
import { ArrowDown, ArrowUp, Combine, Download, FileVideo, Upload, Video, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FFmpegStatus } from "@/components/tools/ffmpeg-status"
import { MediaToolError, friendlyMediaError, inputFileName, probeStreams, removeFiles, runFfmpeg, useFFmpeg } from "@/lib/use-ffmpeg"
import { bytesToBlob, isVideoFile } from "@/lib/video-tool-utils"
import { formatBytes } from "@/lib/image-utils"
import { downloadBlob } from "@/lib/pdf-tool-utils"
import { useFileLimits } from "@/hooks/use-file-limits"

type FileEntry = { id: string; file: File }

export function VideoMergerTool() {
    const { ensureLoaded, isLoading, progress, error: engineError, setError: setEngineError } = useFFmpeg()
    const [entries, setEntries] = useState<FileEntry[]>([])
    const { allowFiles } = useFileLimits()
    const [output, setOutput] = useState<{ blob: Blob; url: string } | null>(null)
    const [isProcessing, setIsProcessing] = useState(false)
    const [error, setError] = useState<string | null>(null)

    function addFiles(fileList: FileList | null) {
        const all = Array.from(fileList ?? [])
        const videos = all.filter(isVideoFile)
        const skipped = all.length - videos.length
        setError(skipped > 0 ? `${skipped} file${skipped > 1 ? "s were" : " was"} skipped because ${skipped > 1 ? "they aren't videos" : "it isn't a video"}.` : null)
        const files = allowFiles(videos, { existing: entries.length })
        if (files.length === 0) return
        setOutput(null)
        setEntries((prev) => [...prev, ...files.map((file) => ({ id: crypto.randomUUID(), file }))])
    }

    function removeEntry(id: string) {
        setEntries((prev) => prev.filter((entry) => entry.id !== id))
    }

    function moveEntry(index: number, direction: -1 | 1) {
        setEntries((prev) => {
            const next = [...prev]
            const target = index + direction
            if (target < 0 || target >= next.length) return prev
            ;[next[index], next[target]] = [next[target], next[index]]
            return next
        })
    }

    async function handleMerge() {
        if (entries.length < 2) return
        setIsProcessing(true)
        setError(null)
        setEngineError(null)
        setOutput(null)

        try {
            const ffmpeg = await ensureLoaded()
            const inputNames: string[] = []
            const metas: Awaited<ReturnType<typeof probeStreams>>[] = []
            for (let i = 0; i < entries.length; i++) {
                const name = inputFileName(entries[i].file, i, "mp4")
                await ffmpeg.writeFile(name, await fetchFile(entries[i].file))
                inputNames.push(name)
                const info = await probeStreams(ffmpeg, name)
                if (!info.hasVideo) {
                    throw new MediaToolError(`"${entries[i].file.name}" has no video track, so it can't be merged.`)
                }
                metas.push(info)
            }
            const hasAudio = metas.map((meta) => meta.hasAudio)

            // Every clip is fitted (not stretched) into the first clip's frame size.
            const even = (n: number) => Math.max(2, n - (n % 2))
            const width = even(metas[0].width || 1280)
            const height = even(metas[0].height || 720)

            const args: string[] = []
            inputNames.forEach((name) => args.push("-i", name))

            const streamLabels: string[] = []
            const filterParts: string[] = []
            inputNames.forEach((_, i) => {
                filterParts.push(
                    `[${i}:v]scale=${width}:${height}:force_original_aspect_ratio=decrease,` +
                    `pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30,format=yuv420p[v${i}]`
                )
                // Clips without sound (e.g. screen recordings) get matching silence so they can still be joined.
                filterParts.push(
                    hasAudio[i]
                        ? `[${i}:a]aformat=sample_rates=44100:channel_layouts=stereo[a${i}]`
                        : `anullsrc=r=44100:cl=stereo,atrim=duration=${Math.max(0.1, metas[i].duration || 0).toFixed(3)}[a${i}]`
                )
                streamLabels.push(`[v${i}][a${i}]`)
            })
            filterParts.push(`${streamLabels.join("")}concat=n=${inputNames.length}:v=1:a=1[outv][outa]`)

            args.push(
                "-filter_complex", filterParts.join(";"),
                "-map", "[outv]", "-map", "[outa]",
                "-c:v", "libx264", "-preset", "veryfast", "-c:a", "aac",
                "-movflags", "+faststart",
                "output.mp4"
            )

            await runFfmpeg(ffmpeg, args, "Could not merge these videos.")

            const data = await ffmpeg.readFile("output.mp4")
            const blob = bytesToBlob(data as Uint8Array, "video/mp4")
            setOutput({ blob, url: URL.createObjectURL(blob) })

            await removeFiles(ffmpeg, [...inputNames, "output.mp4"])
        } catch (err) {
            setError(friendlyMediaError(err, "Could not merge these videos."))
        } finally {
            setIsProcessing(false)
        }
    }

    function handleDownload() {
        if (!output) return
        downloadBlob(output.blob, "merged.mp4")
    }

    const totalSize = entries.reduce((sum, e) => sum + e.file.size, 0)

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-4 sm:p-6">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Merge Videos Online</h1>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Combine multiple video clips into one file, in the order you choose.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="space-y-4">
                    <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-border/60 bg-muted/30 p-6 text-center transition-colors hover:bg-muted/50 sm:p-8">
                        <Upload className="h-6 w-6 text-muted-foreground" />
                        <p className="text-sm font-medium">Click to add clips or drag & drop</p>
                        <p className="text-xs text-muted-foreground">Add at least 2 video files</p>
                        <input
                            type="file"
                            accept="video/*,.mkv,.avi,.wmv,.flv,.3gp,.ts,.mts,.m2ts"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                                addFiles(e.target.files)
                                e.target.value = ""
                            }}
                        />
                    </label>

                    {entries.length > 0 && (
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground">
                                {entries.length} clip{entries.length === 1 ? "" : "s"} · {formatBytes(totalSize)}
                            </p>
                            {entries.map((entry, index) => (
                                <div
                                    key={entry.id}
                                    className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-3 py-2"
                                >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-background text-xs font-medium">
                                            {index + 1}
                                        </span>
                                        <FileVideo className="h-4 w-4 shrink-0 text-muted-foreground" />
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-medium" title={entry.file.name}>{entry.file.name}</p>
                                            <p className="text-[11px] text-muted-foreground">{formatBytes(entry.file.size)}</p>
                                        </div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-1">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon-sm"
                                            className="rounded-full"
                                            onClick={() => moveEntry(index, -1)}
                                            disabled={index === 0}
                                        >
                                            <ArrowUp />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon-sm"
                                            className="rounded-full"
                                            onClick={() => moveEntry(index, 1)}
                                            disabled={index === entries.length - 1}
                                        >
                                            <ArrowDown />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon-sm"
                                            className="rounded-full"
                                            onClick={() => removeEntry(entry.id)}
                                        >
                                            <X />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <Button
                        type="button"
                        className="w-full rounded-full sm:w-auto"
                        onClick={handleMerge}
                        disabled={entries.length < 2 || isProcessing || isLoading}
                    >
                        <Combine />
                        {isProcessing ? "Merging..." : `Merge ${entries.length || ""} clips`}
                    </Button>

                    <FFmpegStatus isLoadingEngine={isLoading} isProcessing={isProcessing} progress={progress} />
                    {(error || engineError) && <p className="text-sm text-destructive">{error || engineError}</p>}
                </div>

                <div className="space-y-3">
                    <p className="text-sm font-medium">Result</p>
                    <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border border-border/60 bg-muted/30 p-6">
                        {output ? (
                            <>
                                <video src={output.url} controls className="max-h-56 max-w-full rounded-xl border border-border/60" />
                                <p className="text-xs text-muted-foreground">{formatBytes(output.blob.size)}</p>
                                <Button type="button" className="w-full rounded-full sm:w-auto" onClick={handleDownload}>
                                    <Download />
                                    Download video
                                </Button>
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                <Video className="h-8 w-8" />
                                <p className="text-xs">Merged video will appear here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
