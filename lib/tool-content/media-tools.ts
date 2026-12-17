import type { ToolContent } from "./types"

const FFMPEG_NOTE =
    "Processing uses FFmpeg compiled to WebAssembly, so it runs on your device. The engine (about 30 MB) downloads the first time you use a video or audio tool, and your browser usually caches it for next time. Speed depends on your device: a laptop is much faster than an older phone for long files."

export const videoToolsContent: Record<string, ToolContent> = {
    "video-compressor": {
        processing: "browser",
        intro: [
            "Video Compressor makes video files smaller so they fit WhatsApp, email and upload limits, or simply take less space. It re-encodes the video as H.264 MP4, the most widely supported format, and can lower the resolution at the same time.",
            "Pick High quality, Balanced or Small size, and optionally cap the resolution at 1080p, 720p or 480p.",
        ],
        howToTitle: "How to compress a video",
        steps: [
            "Add your video file.",
            "Choose a quality level: High quality (larger file), Balanced, or Small size.",
            "Optionally set a maximum resolution. Dropping a 4K phone video to 1080p or 720p saves the most space.",
            "Compress, preview the result, and click Download video.",
        ],
        tips: [
            "Resolution is the biggest lever. A 1080p video at Balanced is usually 3–5× smaller than the phone original.",
            "Audio is re-encoded to 128 kbps AAC, which is plenty for speech and music on phones.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "How do I compress a video for WhatsApp?",
                a: "Choose Balanced and 720p. That usually brings a few minutes of phone video well under WhatsApp's limits while keeping it clear on a phone screen.",
            },
            {
                q: "What format is the output?",
                a: "MP4 with H.264 video and AAC audio, which plays everywhere.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. Compression runs in your browser, so even long personal videos stay on your device.",
            },
        ],
    },

    "video-to-gif": {
        processing: "browser",
        intro: [
            "Video to GIF turns a short part of a video into an animated GIF for chats, documentation, bug reports and social posts. Filego builds a colour palette from your clip first, so the GIF looks noticeably better than a basic conversion.",
            "Choose the start point, a length of up to 10 seconds, the frame rate (8, 12 or 18 fps) and the width (320, 480 or 640 px).",
        ],
        howToTitle: "How to convert a video to GIF",
        steps: [
            "Add a video.",
            "Pick the start time and duration (up to 10 seconds).",
            "Choose the frame rate and width.",
            "Convert, preview, and click Download GIF.",
        ],
        tips: [
            "GIFs get big fast. 12 fps at 480 px is a good balance for most clips.",
            "For screen recordings, 8 fps is often smooth enough and keeps the file small.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Why is the GIF limited to 10 seconds?",
                a: "GIF is an old, inefficient format. Longer clips quickly become tens of megabytes and are too big to share. For longer clips, trim and compress the video instead.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. The GIF is created in your browser.",
            },
        ],
    },

    "video-trimmer": {
        processing: "browser",
        intro: [
            "Video Trimmer cuts a video down to the part you want: remove a slow start, cut the end, or pull out one moment to share. You set the start and end points while watching a preview.",
        ],
        howToTitle: "How to trim a video",
        steps: [
            "Add your video.",
            "Set the start and end points of the section you want to keep.",
            "Trim, check the result, and click Download video.",
        ],
        tips: [
            "The trimmed clip is re-encoded as H.264 MP4, so cuts land exactly where you set them, not at the nearest keyframe.",
            "To cut out a middle section, trim the first part and the last part separately, then join them with Video Merger.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Does trimming reduce quality?",
                a: "The clip is re-encoded at high quality, so the difference isn't noticeable in normal viewing.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. Trimming happens in your browser.",
            },
        ],
    },

    "video-merger": {
        processing: "browser",
        intro: [
            "Video Merger joins two or more clips into one MP4, in the order you choose. Use it to combine phone clips from an event, stitch an intro onto a video, or join parts of a recording.",
            "Clips don't have to match. Each is scaled to the first clip's frame size (with black bars if the shape differs), so portrait and landscape clips can be merged.",
        ],
        howToTitle: "How to merge videos",
        steps: [
            "Add at least two video clips. MP4, MOV, MKV, AVI, WebM, 3GP and more are accepted.",
            "Put them in the order you want.",
            "Merge, preview, and click Download video.",
        ],
        tips: [
            "The first clip sets the output size and shape, so put a clip with the orientation you want first.",
            "Merging re-encodes everything, so it takes longer than a simple trim. Try a short test first on slower devices.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Can I merge videos with different resolutions?",
                a: "Yes. Every clip is scaled to fit the first clip's size, keeping its aspect ratio.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. Merging runs in your browser.",
            },
        ],
    },

    "extract-audio-from-video": {
        processing: "browser",
        intro: [
            "Extract Audio from Video pulls out the soundtrack of a video as MP3, M4A (AAC) or WAV. Use it to save a lecture or podcast recording as audio, grab music from your own video, or prepare audio for transcription.",
        ],
        howToTitle: "How to extract audio from a video",
        steps: [
            "Add your video.",
            "Choose the output format: MP3 (most compatible), M4A/AAC (smaller at the same quality) or WAV (uncompressed, for editing).",
            "Extract, listen to the preview, and click Download audio.",
        ],
        tips: [
            "Choose WAV only if you'll edit the audio further. It's roughly 10× larger than MP3.",
            "To turn speech into text, use Speech to Text on the extracted audio.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "What's the difference between this and Video to MP3?",
                a: "Video to MP3 always outputs MP3 and lets you pick the bitrate. This tool offers MP3, M4A and WAV.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. Audio is extracted in your browser.",
            },
        ],
    },

    "video-to-mp3": {
        processing: "browser",
        intro: [
            "Video to MP3 converts a video file into an MP3 audio track at the quality you choose: Standard (128 kbps), High (192 kbps) or Best (320 kbps).",
            "It works with videos already on your device, such as recordings, downloads and WhatsApp videos. It doesn't download from YouTube or other sites.",
        ],
        howToTitle: "How to convert a video to MP3",
        steps: [
            "Add your video file.",
            "Pick the MP3 quality.",
            "Convert and click Download MP3.",
        ],
        tips: [
            "128 kbps is fine for speech. Use 192 or 320 kbps for music.",
            "A higher bitrate can't improve on the quality of the video's original audio.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Can I convert a YouTube link to MP3?",
                a: "No. Filego only converts files you already have. Downloading from YouTube breaks its terms of service.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. Conversion happens in your browser.",
            },
        ],
    },

    "video-converter-mp4-mov-avi": {
        processing: "browser",
        intro: [
            "Video Converter changes a video's format between MP4, WebM, MOV and AVI. Use it when a TV, editor, website or app won't accept the file you have, for example an iPhone .mov that needs to be MP4.",
        ],
        howToTitle: "How to convert a video",
        steps: [
            "Add your video.",
            "Choose the output format under Convert to.",
            "Convert and click Download video.",
        ],
        tips: [
            "MP4 (H.264) is the safest choice for sharing and uploading. WebM (VP9) is mainly for websites. AVI is for older software and players.",
            "WebM encoding is much slower in the browser than MP4.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Which format should I choose?",
                a: "MP4, unless a specific app asks for something else. It plays on almost every phone, TV, browser and editor.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. Conversion runs in your browser.",
            },
        ],
    },

    "thumbnail-generator": {
        processing: "browser",
        intro: [
            "Thumbnail Generator captures any frame of a video as a full-resolution PNG image. It's useful for YouTube and course thumbnails, a still for a blog post, or a clear screenshot of one moment.",
        ],
        howToTitle: "How to get a thumbnail from a video",
        steps: [
            "Add your video.",
            "Drag the slider to the exact moment you want.",
            "Capture the frame and click Download PNG.",
        ],
        tips: [
            "Frames from moments with motion can look blurry. Pick a still moment for a sharp thumbnail.",
            "Add text in a design tool afterwards. YouTube recommends 1280 × 720 for custom thumbnails.",
        ],
        faqs: [
            {
                q: "What resolution is the thumbnail?",
                a: "The same as the video, so a 1080p video gives a 1920 × 1080 PNG.",
            },
            {
                q: "Is my video uploaded?",
                a: "No. The frame is captured in your browser.",
            },
        ],
    },
}

export const audioToolsContent: Record<string, ToolContent> = {
    "mp3-cutter": {
        processing: "browser",
        intro: [
            "MP3 Cutter trims an audio file to the exact section you need, such as a ringtone, a podcast clip or a song excerpt for a reel. The preview plays only the selected part, so you can fine-tune the start and end before cutting.",
        ],
        howToTitle: "How to cut an MP3",
        steps: [
            "Add an audio file (MP3, WAV, M4A and other common formats work).",
            "Set the start and end points, and play the preview to check them.",
            "Cut and click Download MP3.",
        ],
        tips: [
            "Ringtones work best at around 20–30 seconds.",
            "The output is always MP3 at high VBR quality, whatever the input format.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Can I cut WAV or M4A files?",
                a: "Yes. Most audio formats can be loaded, and the result is saved as MP3.",
            },
            {
                q: "Is my audio uploaded?",
                a: "No. Cutting happens in your browser.",
            },
        ],
    },

    "audio-converter": {
        processing: "browser",
        intro: [
            "Audio Converter changes audio files between MP3, WAV, M4A (AAC), OGG and FLAC. Use it when a phone, car stereo, editor or website needs a particular format, such as converting a WhatsApp voice note or a .m4a recording to MP3.",
        ],
        howToTitle: "How to convert an audio file",
        steps: [
            "Add your audio file.",
            "Choose the output format under Convert to.",
            "Convert and click Download audio.",
        ],
        tips: [
            "MP3 is the most compatible. FLAC and WAV are lossless but large. OGG and M4A are efficient for web and mobile.",
            "Converting a compressed file such as MP3 to FLAC won't restore lost quality. It just stores the current quality losslessly.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Can I convert WhatsApp voice notes?",
                a: "Yes. WhatsApp voice notes (.opus or .ogg) can be converted to MP3 or any other format listed.",
            },
            {
                q: "Is my audio uploaded?",
                a: "No. Conversion runs in your browser.",
            },
        ],
    },

    "audio-merger": {
        processing: "browser",
        intro: [
            "Audio Merger joins two or more audio files into a single MP3, in the order you choose. Use it to combine podcast segments, voice notes, interview parts or songs for a playlist or presentation.",
            "Files can be in different formats (MP3, WAV, M4A, AAC, OGG, Opus, FLAC, WMA, AIFF and AMR).",
        ],
        howToTitle: "How to merge audio files",
        steps: [
            "Add at least two audio files.",
            "Put them in the order you want.",
            "Merge, preview, and click Download audio.",
        ],
        tips: [
            "If the volume differs between files, run the quiet ones through Volume Booster first.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Can I merge files in different formats?",
                a: "Yes. Mixed formats are fine, and the merged result is saved as MP3.",
            },
            {
                q: "Is my audio uploaded?",
                a: "No. Merging happens in your browser.",
            },
        ],
    },

    "audio-compressor": {
        processing: "browser",
        intro: [
            "Audio Compressor reduces the file size of audio by re-encoding it as MP3 at a lower bitrate. That's useful for sharing long recordings, emailing lectures, or fitting upload limits.",
            "Choose 64 kbps (voice and podcasts), 96 kbps, 128 kbps (standard) or 192 kbps (near-CD quality).",
        ],
        howToTitle: "How to compress an audio file",
        steps: [
            "Add your audio file.",
            "Choose a bitrate.",
            "Compress, compare the size, and click Download audio.",
        ],
        tips: [
            "64 kbps keeps speech perfectly clear and makes an hour of audio roughly 28 MB.",
            "This tool reduces file size. It doesn't compress dynamic range (the loud/quiet difference) the way audio-production compressors do.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "Which bitrate should I use?",
                a: "64 kbps for speech, and 128 kbps for music on phones and laptops. Use 192 kbps only if quality matters more than size.",
            },
            {
                q: "Is my audio uploaded?",
                a: "No. Compression runs in your browser.",
            },
        ],
    },

    "voice-recorder": {
        processing: "browser",
        intro: [
            "Voice Recorder records audio from your microphone directly in the browser, with no app to install. Use it for voice notes, practising a speech or interview answers, or recording a quick message to send.",
        ],
        howToTitle: "How to record your voice online",
        steps: [
            "Click Start recording and allow microphone access when your browser asks.",
            "Speak, then click Stop recording.",
            "Play it back and click Download.",
        ],
        tips: [
            "The file format depends on your browser: Chrome and Edge save WebM, and Safari saves M4A. Use Audio Converter to turn it into MP3.",
            "Use a headset microphone and a quiet room for clearer recordings.",
        ],
        faqs: [
            {
                q: "Is my recording uploaded?",
                a: "No. Audio is recorded and stored only in your browser until you download it.",
            },
            {
                q: "Why can't it access my microphone?",
                a: "Check that you allowed microphone access for filego.in in your browser's site settings, and that no other app is using the mic.",
            },
        ],
    },

    "volume-booster": {
        processing: "browser",
        intro: [
            "Volume Booster makes quiet audio louder, from 50% (quieter) up to 400%. It's useful for soft lecture recordings, voice notes recorded far from the phone, or a music track that's quieter than the rest.",
        ],
        howToTitle: "How to increase the volume of an audio file",
        steps: [
            "Add your audio file.",
            "Set the boost percentage.",
            "Process, listen to the preview, and click Download audio (MP3).",
        ],
        tips: [
            "Large boosts can cause distortion (clipping) in parts that were already loud. Increase gradually and listen before downloading.",
            "To boost a video's sound, extract the audio first, boost it, and then use it in your editor.",
            FFMPEG_NOTE,
        ],
        faqs: [
            {
                q: "How much can I boost the volume?",
                a: "Up to 400% of the original level. You can also go down to 50% to make audio quieter.",
            },
            {
                q: "Is my audio uploaded?",
                a: "No. Processing happens in your browser.",
            },
        ],
    },
}
