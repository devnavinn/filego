import { MediaToolError } from "@/lib/use-ffmpeg"

export type AudioMeta = {
    duration: number
}

export function getAudioMeta(file: File): Promise<AudioMeta & { url: string }> {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file)
        const audio = document.createElement("audio")
        audio.preload = "metadata"
        audio.onloadedmetadata = () => {
            resolve({ duration: audio.duration, url })
        }
        audio.onerror = () => {
            URL.revokeObjectURL(url)
            reject(
                new MediaToolError(
                    isAudioFile(file)
                        ? "Your browser can't play this audio format. Convert it to MP3 with the Audio Converter first."
                        : "This isn't an audio file. Please choose audio such as MP3, WAV or M4A."
                )
            )
        }
        audio.src = url
    })
}

const AUDIO_EXTENSIONS = /\.(mp3|wav|m4a|aac|ogg|oga|opus|flac|wma|aiff?|amr|webm|3gp|caf)$/i

/** Browsers often leave the MIME type empty (or wrong) for audio, so also check the extension. */
export function isAudioFile(file: File) {
    return file.type.startsWith("audio/") || AUDIO_EXTENSIONS.test(file.name)
}
