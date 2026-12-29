"use client"

import { useRef, useState } from "react"
import { fetchFile } from "@ffmpeg/util"
import { Download, Music, Pause, Play, Scissors } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { AudioDropzone } from "@/components/tools/audio-dropzone"
import { FFmpegStatus } from "@/components/tools/ffmpeg-status"
import { friendlyMediaError, inputFileName, runFfmpeg, useFFmpeg } from "@/lib/use-ffmpeg"
import { getAudioMeta } from "@/lib/audio-tool-utils"
import { formatDuration, bytesToBlob } from "@/lib/video-tool-utils"
import { downloadBlob, replaceExtension } from "@/lib/pdf-tool-utils"

export function Mp3CutterTool() {
    const { ensureLoaded, isLoading, progress, error: engineError, setError: setEngineError } = useFFmpeg()
    const [file, setFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [duration, setDuration] = useState(0)
    const [range, setRange] = useState<[number, number]>([0, 0])
    const [output, setOutput] = useState<{ blob: Blob; url: string } | null>(null)
    const [isProcessing, setIsProcessing] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [isPreviewing, setIsPreviewing] = useState(false)
    const previewAudioRef = useRef<HTMLAudioElement | null>(null)

    function handleClear() {
        previewAudioRef.current?.pause()
        setIsPreviewing(false)
        setFile(null)
        setPreviewUrl(null)
        setDuration(0)
        setOutput(null)
        setError(null)
        setRange([0, 0])
    }

    async function handleFileSelect(next: File) {
        previewAudioRef.current?.pause()
        setIsPreviewing(false)
        setError(null)
        setOutput(null)
        try {
            const info = await getAudioMeta(next)
            setFile(next)
            setPreviewUrl(info.url)
            setDuration(info.duration)
            setRange([0, info.duration])
        } catch (err) {
            setError(friendlyMediaError(err, "Could not load this audio file."))
        }
    }

    function handleTogglePreview() {
        const audio = previewAudioRef.current
        if (!audio) return

        if (isPreviewing) {
            audio.pause()
            return
        }

        audio.currentTime = range[0]
        audio.play()
        setIsPreviewing(true)
    }

    async function handleCut() {
        if (!file) return
        setIsProcessing(true)
        setError(null)
        setEngineError(null)
        setOutput(null)

        try {
            const ffmpeg = await ensureLoaded()
            const inputName = inputFileName(file, 0, "mp3")
            const outputName = `output.mp3`

            await ffmpeg.writeFile(inputName, await fetchFile(file))

            const [start, end] = range
            await runFfmpeg(ffmpeg, [
                "-ss", start.toFixed(2),
                "-i", inputName,
                "-t", (end - start).toFixed(2),
                "-vn",
                "-c:a", "libmp3lame", "-q:a", "2",
                outputName,
            ], "Could not cut this audio file.")

            const data = await ffmpeg.readFile(outputName)
            const blob = bytesToBlob(data as Uint8Array, "audio/mpeg")
            setOutput({ blob, url: URL.createObjectURL(blob) })

            await ffmpeg.deleteFile(inputName)
            await ffmpeg.deleteFile(outputName)
        } catch (err) {
            setError(friendlyMediaError(err, "Could not cut this audio file."))
        } finally {
            setIsProcessing(false)
        }
    }

    function handleDownload() {
        if (!output || !file) return
        downloadBlob(output.blob, replaceExtension(file.name, "mp3"))
    }

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-4 sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">MP3 Cutter</h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Trim an audio file to the exact section you need.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="space-y-4">
                    <AudioDropzone
                        onFileSelect={handleFileSelect}
                        file={file}
                        previewUrl={previewUrl}
                        meta={duration ? { duration } : null}
                        onClear={handleClear}
                    />

                    {file && duration > 0 && (
                        <div className="space-y-4 rounded-2xl border border-border/60 bg-muted/30 p-4">
                            <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        {formatDuration(range[0])} – {formatDuration(range[1])} ·{" "}
                                        {formatDuration(range[1] - range[0])} selected
                                    </p>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="rounded-full"
                                        onClick={handleTogglePreview}
                                        disabled={range[1] <= range[0]}
                                    >
                                        {isPreviewing ? <Pause /> : <Play />}
                                        {isPreviewing ? "Stop" : "Preview"}
                                    </Button>
                                </div>
                                <Slider
                                    value={range}
                                    onValueChange={(v) => setRange([v[0], v[1]] as [number, number])}
                                    min={0}
                                    max={duration}
                                    step={0.1}
                                    minStepsBetweenThumbs={1}
                                />
                                <p className="text-[11px] text-muted-foreground">
                                    Preview plays just the selected section so you can fine-tune it before cutting.
                                </p>
                                {previewUrl && (
                                    <audio
                                        ref={previewAudioRef}
                                        src={previewUrl}
                                        className="hidden"
                                        onTimeUpdate={(e) => {
                                            const audio = e.currentTarget
                                            if (audio.currentTime >= range[1]) {
                                                audio.pause()
                                                audio.currentTime = range[0]
                                                setIsPreviewing(false)
                                            }
                                        }}
                                        onPause={() => setIsPreviewing(false)}
                                    />
                                )}
                            </div>

                            <Button
                                type="button"
                                className="w-full rounded-full"
                                onClick={handleCut}
                                disabled={isProcessing || isLoading || range[1] <= range[0]}
                            >
                                <Scissors />
                                {isProcessing ? "Cutting..." : "Cut audio"}
                            </Button>

                            <FFmpegStatus isLoadingEngine={isLoading} isProcessing={isProcessing} progress={progress} />
                        </div>
                    )}

                    {(error || engineError) && <p className="text-sm text-destructive">{error || engineError}</p>}
                </div>

                <div className="space-y-3">
                    <p className="text-sm font-medium">Result</p>
                    <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border border-border/60 bg-muted/30 p-6">
                        {output ? (
                            <>
                                <audio src={output.url} controls className="w-full" />
                                <Button type="button" className="w-full rounded-full sm:w-auto" onClick={handleDownload}>
                                    <Download />
                                    Download MP3
                                </Button>
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                <Music className="h-8 w-8" />
                                <p className="text-xs">Trimmed audio will appear here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
