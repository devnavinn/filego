"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { FFmpeg } from "@ffmpeg/ffmpeg"
import { toBlobURL } from "@ffmpeg/util"

// Must match the ffmpeg-core version bundled by the installed @ffmpeg/ffmpeg release.
const CORE_VERSION = "0.12.9"
// Tried in order: if one CDN is blocked (ad-blockers, school/office networks), the next one is used.
const CORE_BASE_URLS = [
    `https://unpkg.com/@ffmpeg/core@${CORE_VERSION}/dist/umd`,
    `https://cdn.jsdelivr.net/npm/@ffmpeg/core@${CORE_VERSION}/dist/umd`,
]

/** An error whose message is written for the person using the tool. */
export class MediaToolError extends Error {}

let sharedFfmpeg: FFmpeg | null = null
let loadPromise: Promise<FFmpeg> | null = null
const progressListeners = new Set<(progress: number) => void>()
let recentLogs: string[] = []

async function loadCore(ffmpeg: FFmpeg) {
    let lastError: unknown = null
    for (const base of CORE_BASE_URLS) {
        try {
            await ffmpeg.load({
                coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, "text/javascript"),
                wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, "application/wasm"),
            })
            return
        } catch (err) {
            lastError = err
        }
    }
    throw lastError
}

async function loadFfmpeg() {
    if (sharedFfmpeg?.loaded) return sharedFfmpeg

    if (!loadPromise) {
        loadPromise = (async () => {
            const ffmpeg = new FFmpeg()
            ffmpeg.on("log", ({ message }) => {
                recentLogs.push(message)
                if (recentLogs.length > 200) recentLogs = recentLogs.slice(-200)
            })
            ffmpeg.on("progress", ({ progress }) => {
                const value = Math.min(1, Math.max(0, progress))
                progressListeners.forEach((listener) => listener(value))
            })

            await loadCore(ffmpeg)
            sharedFfmpeg = ffmpeg
            return ffmpeg
        })().catch((err) => {
            // Let the next attempt try again instead of replaying the same failure.
            loadPromise = null
            console.error("ffmpeg load failed", err)
            throw new MediaToolError(
                "Couldn't download the audio/video engine. Check your internet connection, turn off ad-blockers for this site, and try again."
            )
        })
    }

    return loadPromise
}

/** Throws away a crashed engine so the next run starts from a fresh one. */
function resetEngine() {
    try {
        sharedFfmpeg?.terminate()
    } catch {
        // already gone
    }
    sharedFfmpeg = null
    loadPromise = null
}

/** A safe in-memory file name for an upload: ffmpeg only needs the extension. */
export function inputFileName(file: File, index = 0, fallbackExt = "mp4") {
    const match = /\.([a-z0-9]{1,5})$/i.exec(file.name)
    const ext = (match?.[1] ?? fallbackExt).toLowerCase()
    return `input${index}.${ext}`
}

function messageFromLogs(logs: string): string | null {
    if (/does not contain any stream|matches no streams|Stream map .* matches no streams|Output file .* does not contain/i.test(logs)) {
        return "This file doesn't have the audio or video track this tool needs (for example, a video with no sound)."
    }
    if (/Invalid data found when processing input|moov atom not found|could not find codec parameters|EBML header parsing failed/i.test(logs)) {
        return "This file looks damaged or uses a format we can't read. Try re-exporting or re-downloading it."
    }
    if (/Cannot allocate memory|out of memory|OOM/i.test(logs)) {
        return "This file is too large to process in your browser. Try a shorter or smaller file, or close other tabs."
    }
    if (/Unknown encoder|Unknown decoder|Decoder .* not found|codec not currently supported/i.test(logs)) {
        return "This file uses a codec that isn't supported in the browser. Try converting it to MP4 or MP3 first."
    }
    return null
}

/**
 * Runs one ffmpeg command and throws a readable error when it fails.
 * ffmpeg.wasm doesn't throw on a failed command; it only returns a non-zero
 * exit code, which otherwise surfaces later as a cryptic "FS error".
 */
export async function runFfmpeg(ffmpeg: FFmpeg, args: string[], fallbackMessage: string) {
    recentLogs = []
    let code: number
    try {
        code = await ffmpeg.exec(args)
    } catch (err) {
        // The wasm instance usually can't be reused after a crash (often out of memory).
        resetEngine()
        console.error("ffmpeg crashed", err)
        const text = err instanceof Error ? err.message : String(err)
        throw new MediaToolError(
            /memory|out of bounds|abort/i.test(text)
                ? "Your browser ran out of memory on this file. Try a shorter or smaller file, or close other tabs."
                : fallbackMessage
        )
    }

    if (code !== 0) {
        const logs = recentLogs.join("\n")
        console.error("ffmpeg exited with code", code, logs)
        throw new MediaToolError(messageFromLogs(logs) ?? fallbackMessage)
    }
}

/** Collects what ffmpeg prints about a file's streams, e.g. to check for an audio track. */
export async function probeStreams(ffmpeg: FFmpeg, name: string) {
    recentLogs = []
    // With no output file ffmpeg prints the input info and exits non-zero; that's expected.
    await ffmpeg.exec(["-hide_banner", "-i", name]).catch(() => null)
    const logs = recentLogs.join("\n")
    const duration = /Duration: (\d+):(\d+):([\d.]+)/.exec(logs)
    const size = /Stream #\d+:\d+.*Video:.*?, (\d{2,5})x(\d{2,5})/.exec(logs)
    return {
        duration: duration ? Number(duration[1]) * 3600 + Number(duration[2]) * 60 + Number(duration[3]) : 0,
        width: size ? Number(size[1]) : 0,
        height: size ? Number(size[2]) : 0,
        hasAudio: /Stream #\d+:\d+.*Audio:/.test(logs),
        hasVideo: /Stream #\d+:\d+.*Video:/.test(logs),
    }
}

/** Clears files a previous (possibly failed) job left in ffmpeg's in-memory disk. */
async function clearWorkspace(ffmpeg: FFmpeg) {
    try {
        const entries = await ffmpeg.listDir("/")
        for (const entry of entries) {
            if (!entry.isDir) await ffmpeg.deleteFile(entry.name).catch(() => null)
        }
    } catch {
        // nothing to clear
    }
}

/** Removes temp files from ffmpeg's in-memory disk, ignoring ones that don't exist. */
export async function removeFiles(ffmpeg: FFmpeg, names: string[]) {
    for (const name of names) {
        await ffmpeg.deleteFile(name).catch(() => null)
    }
}

/** Picks the message to show for any error thrown while processing a file. */
export function friendlyMediaError(err: unknown, fallback: string) {
    if (err instanceof MediaToolError) return err.message
    console.error(err)
    const text = err instanceof Error ? err.message : ""
    if (/memory|allocation/i.test(text)) {
        return "Your browser ran out of memory on this file. Try a shorter or smaller file, or close other tabs."
    }
    return fallback
}

/** Lazily loads the shared ffmpeg.wasm engine (~31MB, cached after first use). */
export function useFFmpeg() {
    const [isLoading, setIsLoading] = useState(false)
    const [isReady, setIsReady] = useState(false)
    const [progress, setProgress] = useState(0)
    const [error, setError] = useState<string | null>(null)
    const ffmpegRef = useRef<FFmpeg | null>(null)

    useEffect(() => {
        progressListeners.add(setProgress)
        return () => {
            progressListeners.delete(setProgress)
        }
    }, [])

    const ensureLoaded = useCallback(async () => {
        setProgress(0)
        if (ffmpegRef.current?.loaded && ffmpegRef.current === sharedFfmpeg) {
            await clearWorkspace(ffmpegRef.current)
            return ffmpegRef.current
        }

        setIsLoading(true)
        setError(null)

        try {
            const ffmpeg = await loadFfmpeg()
            ffmpegRef.current = ffmpeg
            setIsReady(true)
            return ffmpeg
        } catch (err) {
            const message = friendlyMediaError(err, "Couldn't start the audio/video engine. Please reload the page and try again.")
            setError(message)
            throw new MediaToolError(message)
        } finally {
            setIsLoading(false)
        }
    }, [])

    return { ensureLoaded, isLoading, isReady, progress, setProgress, error, setError }
}
