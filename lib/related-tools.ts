import { toolCategories, type ToolCategory, type ToolItem } from "@/lib/tools-data"

/**
 * What people often need before or after each tool, best match first. Tools can
 * come from any category. Anything short of six is filled from the same category.
 */
const RELATED: Record<string, string[]> = {
    // PDF
    "edit-pdf": ["pdf-merge", "rotate-pdf", "delete-pdf-pages", "pdf-to-word", "pdf-watermark", "pdf-compress"],
    "pdf-merge": ["pdf-compress", "pdf-split", "jpg-to-pdf", "pdf-page-numbering", "delete-pdf-pages", "rotate-pdf"],
    "pdf-split": ["extract-pdf-pages", "delete-pdf-pages", "pdf-merge", "pdf-compress", "pdf-to-jpg", "zip-creator"],
    "pdf-compress": ["pdf-merge", "pdf-split", "image-compressor", "exam-photo-signature-resizer", "delete-pdf-pages", "jpg-to-pdf"],
    "pdf-to-word": ["word-to-pdf", "pdf-ocr", "edit-pdf", "pdf-to-excel", "document-translator", "document-summarizer"],
    "word-to-pdf": ["pdf-to-word", "pdf-compress", "pdf-merge", "pdf-password-protect", "excel-to-pdf", "word-counter"],
    "pdf-to-excel": ["excel-to-csv", "excel-to-pdf", "pdf-unlock", "pdf-ocr", "pdf-to-word", "csv-to-excel"],
    "excel-to-pdf": ["pdf-to-excel", "excel-to-csv", "pdf-merge", "word-to-pdf", "pdf-compress", "pdf-password-protect"],
    "pdf-to-jpg": ["jpg-to-pdf", "pdf-split", "image-compressor", "extract-pdf-pages", "image-resizer", "pdf-ocr"],
    "jpg-to-pdf": ["pdf-to-jpg", "pdf-compress", "pdf-merge", "image-cropper", "heic-to-jpg", "exam-photo-signature-resizer"],
    "pdf-watermark": ["pdf-password-protect", "pdf-page-numbering", "image-watermark", "edit-pdf", "pdf-merge", "pdf-compress"],
    "pdf-password-protect": ["pdf-unlock", "password-generator", "pdf-watermark", "aes-encrypt-decrypt", "pdf-compress", "pdf-merge"],
    "pdf-unlock": ["pdf-password-protect", "edit-pdf", "pdf-to-excel", "pdf-merge", "pdf-to-word", "pdf-compress"],
    "pdf-page-numbering": ["pdf-merge", "pdf-watermark", "delete-pdf-pages", "rotate-pdf", "edit-pdf", "pdf-compress"],
    "rotate-pdf": ["delete-pdf-pages", "pdf-merge", "edit-pdf", "extract-pdf-pages", "pdf-page-numbering", "pdf-compress"],
    "delete-pdf-pages": ["extract-pdf-pages", "pdf-split", "rotate-pdf", "pdf-merge", "pdf-page-numbering", "pdf-compress"],
    "extract-pdf-pages": ["delete-pdf-pages", "pdf-split", "pdf-merge", "pdf-to-jpg", "rotate-pdf", "pdf-compress"],

    // Images
    "image-compressor": ["image-resizer", "exam-photo-signature-resizer", "image-cropper", "png-to-jpg", "pdf-compress", "webp-to-jpg"],
    "image-resizer": ["exam-photo-signature-resizer", "image-cropper", "image-compressor", "image-upscaler-ai", "background-remover", "png-to-jpg"],
    "image-cropper": ["image-resizer", "background-remover", "exam-photo-signature-resizer", "photo-signature-joiner", "image-compressor", "jpg-to-pdf"],
    "exam-photo-signature-resizer": ["photo-signature-joiner", "background-remover", "pdf-compress", "jpg-to-pdf", "image-cropper", "image-compressor", "heic-to-jpg"],
    "photo-signature-joiner": ["exam-photo-signature-resizer", "background-remover", "jpg-to-pdf", "image-cropper", "image-compressor", "pdf-compress"],
    "background-remover": ["exam-photo-signature-resizer", "photo-signature-joiner", "ai-photo-editor", "image-cropper", "image-resizer", "png-to-jpg", "image-upscaler-ai"],
    "png-to-jpg": ["jpg-to-png", "image-compressor", "webp-to-jpg", "image-resizer", "jpg-to-pdf", "background-remover"],
    "jpg-to-png": ["png-to-jpg", "background-remover", "jpg-to-pdf", "image-compressor", "webp-to-png", "image-resizer"],
    "webp-to-jpg": ["webp-to-png", "image-compressor", "png-to-jpg", "jpg-to-pdf", "image-resizer", "heic-to-jpg"],
    "webp-to-png": ["webp-to-jpg", "png-to-jpg", "background-remover", "image-compressor", "svg-to-png", "image-resizer"],
    "heic-to-jpg": ["jpg-to-pdf", "image-compressor", "image-resizer", "exam-photo-signature-resizer", "image-metadata-viewer", "webp-to-jpg"],
    "svg-to-png": ["png-to-jpg", "image-resizer", "image-compressor", "webp-to-png", "qr-code-generator", "background-remover"],
    "image-watermark": ["pdf-watermark", "image-compressor", "image-resizer", "image-cropper", "image-metadata-viewer", "ai-photo-editor"],
    "image-upscaler-ai": ["ai-photo-editor", "image-resizer", "image-cropper", "background-remover", "image-compressor", "png-to-jpg"],
    "image-metadata-viewer": ["heic-to-jpg", "image-compressor", "file-checksum-generator", "image-watermark", "image-cropper", "png-to-jpg"],

    // Documents and data
    "excel-to-csv": ["csv-to-excel", "excel-to-pdf", "json-to-csv", "pdf-to-excel", "text-compare-tool", "json-formatter"],
    "csv-to-excel": ["excel-to-csv", "json-to-csv", "excel-to-pdf", "pdf-to-excel", "json-formatter", "text-compare-tool"],
    "json-formatter": ["json-to-csv", "xml-to-json", "code-beautifier", "jwt-decoder", "xml-formatter", "text-compare-tool"],
    "json-to-csv": ["csv-to-excel", "json-formatter", "xml-to-json", "excel-to-csv", "excel-to-pdf", "text-compare-tool"],
    "xml-formatter": ["xml-to-json", "json-formatter", "code-beautifier", "text-compare-tool", "sql-formatter", "json-to-csv"],
    "xml-to-json": ["json-formatter", "json-to-csv", "xml-formatter", "code-beautifier", "text-compare-tool", "csv-to-excel"],
    "markdown-to-html": ["html-to-markdown", "website-to-markdown", "code-beautifier", "word-counter", "text-compare-tool", "lorem-ipsum-generator"],
    "html-to-markdown": ["website-to-markdown", "markdown-to-html", "code-beautifier", "text-compare-tool", "word-counter", "document-summarizer"],
    "text-compare-tool": ["word-counter", "json-formatter", "code-beautifier", "file-checksum-generator", "pdf-to-word", "xml-formatter"],
    "word-counter": ["text-compare-tool", "document-summarizer", "document-translator", "lorem-ipsum-generator", "speech-to-text", "word-to-pdf"],

    // Video
    "video-compressor": ["video-trimmer", "video-converter-mp4-mov-avi", "video-to-gif", "video-merger", "audio-compressor", "zip-creator"],
    "video-to-gif": ["video-trimmer", "video-compressor", "thumbnail-generator", "video-converter-mp4-mov-avi", "video-merger", "image-compressor"],
    "video-trimmer": ["video-merger", "video-compressor", "video-to-gif", "mp3-cutter", "subtitle-generator", "thumbnail-generator"],
    "video-merger": ["video-trimmer", "video-compressor", "audio-merger", "video-converter-mp4-mov-avi", "subtitle-generator", "thumbnail-generator"],
    "extract-audio-from-video": ["speech-to-text", "mp3-cutter", "audio-converter", "audio-compressor", "subtitle-generator", "volume-booster"],
    "video-to-mp3": ["mp3-cutter", "audio-compressor", "volume-booster", "speech-to-text", "audio-merger", "extract-audio-from-video"],
    "video-converter-mp4-mov-avi": ["video-compressor", "video-trimmer", "video-to-mp3", "video-merger", "video-to-gif", "thumbnail-generator"],
    "thumbnail-generator": ["image-resizer", "image-cropper", "video-to-gif", "ai-photo-editor", "video-trimmer", "image-compressor"],

    // Audio
    "mp3-cutter": ["audio-merger", "volume-booster", "video-to-mp3", "audio-converter", "audio-compressor", "voice-recorder"],
    "audio-converter": ["audio-compressor", "mp3-cutter", "extract-audio-from-video", "audio-merger", "volume-booster", "speech-to-text"],
    "audio-merger": ["mp3-cutter", "audio-converter", "audio-compressor", "volume-booster", "voice-recorder", "video-merger"],
    "audio-compressor": ["audio-converter", "mp3-cutter", "video-compressor", "audio-merger", "volume-booster", "video-to-mp3"],
    "voice-recorder": ["speech-to-text", "mp3-cutter", "volume-booster", "audio-compressor", "audio-merger", "audio-converter"],
    "volume-booster": ["mp3-cutter", "audio-converter", "voice-recorder", "audio-merger", "extract-audio-from-video", "speech-to-text"],

    // Security
    "sha256-generator": ["file-checksum-generator", "md5-generator", "aes-encrypt-decrypt", "password-generator", "base64-encode-decode", "jwt-decoder"],
    "md5-generator": ["sha256-generator", "file-checksum-generator", "password-generator", "base64-encode-decode", "aes-encrypt-decrypt", "uuid-generator"],
    "password-generator": ["pdf-password-protect", "aes-encrypt-decrypt", "uuid-generator", "sha256-generator", "qr-code-generator", "md5-generator"],
    "file-checksum-generator": ["sha256-generator", "md5-generator", "zip-extractor", "text-compare-tool", "aes-encrypt-decrypt", "image-metadata-viewer"],
    "aes-encrypt-decrypt": ["password-generator", "pdf-password-protect", "base64-encode-decode", "sha256-generator", "file-checksum-generator", "md5-generator"],
    "base64-encode-decode": ["url-encoder-decoder", "jwt-decoder", "aes-encrypt-decrypt", "json-formatter", "sha256-generator", "md5-generator"],

    // Archives
    "zip-extractor": ["zip-creator", "7z-extractor", "tar-extractor", "zip-to-7z", "zip-to-tar", "file-checksum-generator"],
    "zip-creator": ["zip-extractor", "zip-to-7z", "pdf-merge", "image-compressor", "zip-to-tar", "7z-to-zip"],
    "tar-extractor": ["tar-to-zip", "zip-extractor", "7z-extractor", "tar-to-7z", "zip-to-tar", "zip-creator"],
    "7z-extractor": ["7z-to-zip", "zip-extractor", "tar-extractor", "7z-to-tar", "zip-to-7z", "zip-creator"],
    "zip-to-tar": ["tar-to-zip", "zip-to-7z", "zip-extractor", "tar-extractor", "7z-to-tar", "zip-creator"],
    "tar-to-zip": ["zip-to-tar", "tar-extractor", "7z-to-zip", "tar-to-7z", "zip-extractor", "zip-creator"],
    "zip-to-7z": ["7z-to-zip", "7z-extractor", "tar-to-7z", "zip-creator", "zip-to-tar", "zip-extractor"],
    "7z-to-zip": ["zip-to-7z", "7z-extractor", "zip-extractor", "tar-to-zip", "7z-to-tar", "zip-creator"],
    "tar-to-7z": ["7z-to-tar", "tar-to-zip", "zip-to-7z", "tar-extractor", "7z-extractor", "zip-creator"],
    "7z-to-tar": ["tar-to-7z", "7z-to-zip", "zip-to-tar", "7z-extractor", "tar-extractor", "zip-creator"],

    // Developer
    "jwt-decoder": ["base64-encode-decode", "json-formatter", "timestamp-converter", "url-encoder-decoder", "sha256-generator", "regex-tester"],
    "url-encoder-decoder": ["base64-encode-decode", "qr-code-generator", "json-formatter", "regex-tester", "jwt-decoder", "code-beautifier"],
    "regex-tester": ["text-compare-tool", "json-formatter", "code-beautifier", "url-encoder-decoder", "sql-formatter", "xml-formatter"],
    "uuid-generator": ["password-generator", "timestamp-converter", "sha256-generator", "json-formatter", "sql-formatter", "lorem-ipsum-generator"],
    "timestamp-converter": ["jwt-decoder", "uuid-generator", "json-formatter", "sql-formatter", "regex-tester", "url-encoder-decoder"],
    "sql-formatter": ["code-beautifier", "json-formatter", "csv-to-excel", "xml-formatter", "text-compare-tool", "uuid-generator"],
    "code-beautifier": ["json-formatter", "sql-formatter", "xml-formatter", "text-compare-tool", "html-to-markdown", "regex-tester"],
    "qr-code-generator": ["qr-code-scanner", "url-encoder-decoder", "image-resizer", "svg-to-png", "jpg-to-pdf", "password-generator"],
    "qr-code-scanner": ["qr-code-generator", "ocr-image-to-text", "url-encoder-decoder", "image-cropper", "image-metadata-viewer", "base64-encode-decode"],
    "website-to-markdown": ["html-to-markdown", "document-summarizer", "markdown-to-html", "word-counter", "youtube-summarizer", "text-compare-tool"],
    "lorem-ipsum-generator": ["word-counter", "markdown-to-html", "uuid-generator", "code-beautifier", "qr-code-generator", "text-compare-tool"],

    // AI
    "ai-photo-editor": ["background-remover", "image-upscaler-ai", "image-cropper", "image-resizer", "exam-photo-signature-resizer", "image-compressor"],
    "ocr-image-to-text": ["handwriting-to-text", "pdf-ocr", "document-translator", "word-counter", "document-summarizer", "image-cropper"],
    "pdf-ocr": ["ocr-image-to-text", "pdf-to-word", "ai-file-chat", "document-translator", "handwriting-to-text", "document-summarizer"],
    "handwriting-to-text": ["ocr-image-to-text", "pdf-to-quiz-flashcards", "pdf-ocr", "document-translator", "word-counter", "jpg-to-pdf"],
    "speech-to-text": ["subtitle-generator", "voice-recorder", "extract-audio-from-video", "document-summarizer", "youtube-summarizer", "audio-converter"],
    "subtitle-generator": ["speech-to-text", "youtube-summarizer", "video-trimmer", "video-compressor", "document-translator", "extract-audio-from-video"],
    "document-summarizer": ["ai-file-chat", "youtube-summarizer", "pdf-to-quiz-flashcards", "document-translator", "pdf-ocr", "word-counter"],
    "pdf-to-quiz-flashcards": ["document-summarizer", "ai-file-chat", "youtube-summarizer", "handwriting-to-text", "pdf-ocr", "pdf-merge"],
    "document-translator": ["document-summarizer", "pdf-ocr", "pdf-to-word", "ocr-image-to-text", "subtitle-generator", "word-counter"],
    "youtube-summarizer": ["subtitle-generator", "document-summarizer", "speech-to-text", "pdf-to-quiz-flashcards", "ai-file-chat", "website-to-markdown"],
    "resume-parser": ["ats-resume-checker", "pdf-to-word", "word-to-pdf", "json-formatter", "pdf-compress", "word-counter"],
    "ats-resume-checker": ["resume-parser", "word-to-pdf", "pdf-to-word", "word-counter", "pdf-compress", "exam-photo-signature-resizer"],
    "ai-file-chat": ["document-summarizer", "pdf-to-quiz-flashcards", "pdf-ocr", "document-translator", "youtube-summarizer", "pdf-to-word"],
}

const ARCHIVE_GUIDE = { slug: "convert-zip-tar-and-7z-files", title: "ZIP, TAR and 7Z: which to use and how to convert" }

/** The blog guide that goes with each tool. The posts live in the database, so keep these in step. */
const GUIDES: Record<string, { slug: string; title: string }> = {
    "edit-pdf": { slug: "how-to-edit-a-pdf-online-free", title: "How to edit a PDF" },
    "pdf-merge": { slug: "merge-pdf-files-online-free", title: "How to merge PDF files" },
    "pdf-split": { slug: "how-to-split-pdf-into-separate-pages", title: "How to split a PDF into pages or files" },
    "pdf-compress": { slug: "how-to-compress-pdf-to-100kb-or-any-target-size", title: "How to compress a PDF to 100 KB or any size" },
    "pdf-to-word": { slug: "convert-pdf-to-word-online-without-losing-formatting", title: "PDF to Word: what happens to the formatting" },
    "word-to-pdf": { slug: "how-to-convert-word-to-pdf-online-free-docx-to-pdf-converter", title: "How to convert Word to PDF" },
    "pdf-to-excel": { slug: "how-to-convert-pdf-to-excel-online-free", title: "How to convert a PDF to Excel" },
    "excel-to-pdf": { slug: "how-to-convert-excel-to-pdf-online-free", title: "How to convert an Excel sheet to PDF" },
    "pdf-to-jpg": { slug: "how-to-convert-pdf-to-jpg-free", title: "How to turn PDF pages into JPG images" },
    "jpg-to-pdf": { slug: "how-to-convert-jpg-to-pdf-free", title: "How to put JPG images into one PDF" },
    "pdf-watermark": { slug: "how-to-add-watermark-to-pdf", title: "How to add a watermark to a PDF" },
    "pdf-password-protect": { slug: "how-to-password-protect-a-pdf-online", title: "How to password protect a PDF" },
    "pdf-unlock": { slug: "how-to-unlock-pdf-free-remove-pdf-password-online", title: "How to remove a password from a PDF you can open" },
    "pdf-page-numbering": { slug: "how-to-add-page-numbers-to-a-pdf-online", title: "How to add page numbers to a PDF" },
    "rotate-pdf": { slug: "how-to-rotate-pdf-pages", title: "How to fix sideways or upside-down PDF pages" },
    "delete-pdf-pages": { slug: "how-to-delete-pages-from-a-pdf-online", title: "How to delete pages from a PDF" },
    "extract-pdf-pages": { slug: "how-to-extract-pages-from-a-pdf-online", title: "How to extract pages from a PDF" },
    "image-compressor": { slug: "how-to-compress-images-online-for-free-without-losing-quality", title: "How to compress images without visible quality loss" },
    "image-resizer": { slug: "how-to-resize-an-image-online-free", title: "How to resize an image to exact dimensions" },
    "image-cropper": { slug: "how-to-crop-an-image-online-free", title: "How to crop an image for banners and product photos" },
    "exam-photo-signature-resizer": { slug: "ssc-cgl-signature-size-and-photo-rules", title: "SSC CGL signature size and photo rules" },
    "background-remover": { slug: "how-to-remove-image-background-online-free", title: "How to remove a background and add a new colour" },
    "png-to-jpg": { slug: "how-to-convert-png-to-jpg-online-free", title: "How to convert PNG to JPG" },
    "jpg-to-png": { slug: "how-to-convert-jpg-to-png-online-free", title: "How to convert JPG to PNG" },
    "webp-to-jpg": { slug: "how-to-convert-webp-to-jpg-online-free", title: "How to convert WebP to JPG" },
    "webp-to-png": { slug: "how-to-convert-webp-to-png-online-free", title: "How to convert WebP to PNG and keep transparency" },
    "heic-to-jpg": { slug: "how-to-convert-heic-to-jpg-online-free", title: "How to convert HEIC photos to JPG" },
    "svg-to-png": { slug: "how-to-convert-svg-to-png-online-free", title: "How to convert SVG to PNG" },
    "image-watermark": { slug: "how-to-add-watermark-to-images-online", title: "How to add a text watermark to a photo" },
    "image-upscaler-ai": { slug: "how-to-upscale-an-image-with-ai-online", title: "How to make a small image bigger" },
    "image-metadata-viewer": { slug: "how-to-view-image-metadata-exif-online", title: "How to view a photo's EXIF data" },
    "excel-to-csv": { slug: "how-to-convert-excel-to-csv-online-free", title: "How to convert Excel to CSV" },
    "csv-to-excel": { slug: "how-to-convert-csv-to-excel-online-free", title: "How to convert CSV to Excel" },
    "json-formatter": { slug: "how-to-format-json-online-free", title: "How to format messy JSON" },
    "json-to-csv": { slug: "how-to-convert-json-to-csv-online-free", title: "How to convert JSON to CSV" },
    "xml-formatter": { slug: "how-to-format-xml-online-free", title: "How to format and validate XML" },
    "xml-to-json": { slug: "how-to-convert-xml-to-json-online-free", title: "How to convert XML to JSON" },
    "markdown-to-html": { slug: "how-to-convert-markdown-to-html-online-free", title: "How to convert Markdown to HTML" },
    "html-to-markdown": { slug: "how-to-convert-html-to-markdown-online-free", title: "How to convert HTML to Markdown" },
    "text-compare-tool": { slug: "how-to-compare-two-text-files-online-free", title: "How to compare two text files" },
    "word-counter": { slug: "how-to-count-words-and-characters-online-free", title: "How to count words and characters" },
    "video-compressor": { slug: "how-to-compress-a-video-online-without-losing-quality", title: "How to compress a video" },
    "video-to-gif": { slug: "how-to-convert-video-to-gif-online", title: "How to turn a video clip into a GIF" },
    "video-trimmer": { slug: "how-to-trim-a-video-online-free", title: "How to trim a video" },
    "video-merger": { slug: "how-to-merge-multiple-videos-into-one-online", title: "How to merge video clips into one file" },
    "extract-audio-from-video": { slug: "how-to-convert-video-to-mp3-online-free", title: "How to save a video's audio as MP3, M4A or WAV" },
    "video-to-mp3": { slug: "how-to-convert-video-to-mp3-online-free", title: "How to save a video's audio as MP3, M4A or WAV" },
    "video-converter-mp4-mov-avi": { slug: "how-to-convert-video-formats-online-mp4-mov-avi", title: "How to convert between MP4, MOV and AVI" },
    "thumbnail-generator": { slug: "how-to-generate-a-thumbnail-from-a-video-online", title: "How to make a thumbnail from a video" },
    "mp3-cutter": { slug: "how-to-cut-an-mp3-file-online-free", title: "How to cut an MP3 file" },
    "audio-converter": { slug: "how-to-convert-audio-files-online-free", title: "How to convert audio files" },
    "audio-merger": { slug: "how-to-merge-audio-files-online-free", title: "How to join audio files" },
    "audio-compressor": { slug: "how-to-compress-an-audio-file-online-free", title: "How to compress an audio file" },
    "voice-recorder": { slug: "how-to-record-voice-online-free", title: "How to record your voice in the browser" },
    "volume-booster": { slug: "how-to-increase-volume-of-an-audio-file-online", title: "How to make a quiet audio file louder" },
    "sha256-generator": { slug: "how-to-generate-a-sha256-hash-online", title: "How to generate a SHA256 hash" },
    "md5-generator": { slug: "how-to-generate-an-md5-hash-online", title: "How to generate an MD5 hash" },
    "password-generator": { slug: "how-to-generate-a-secure-password-online", title: "How to generate a secure password" },
    "file-checksum-generator": { slug: "how-to-generate-a-file-checksum-online", title: "How to check a file with a checksum" },
    "aes-encrypt-decrypt": { slug: "how-to-encrypt-and-decrypt-text-with-aes-online", title: "How to encrypt and decrypt text with AES" },
    "base64-encode-decode": { slug: "how-to-base64-encode-and-decode-online", title: "How to encode and decode Base64" },
    "zip-extractor": { slug: "how-to-extract-a-zip-file-online", title: "How to open a ZIP file" },
    "zip-creator": { slug: "how-to-create-a-zip-file-online", title: "How to create a ZIP file" },
    "tar-extractor": { slug: "how-to-extract-a-tar-file-online", title: "How to extract a TAR archive" },
    "7z-extractor": { slug: "how-to-extract-a-7z-file-online", title: "How to open a 7Z file" },
    "zip-to-tar": ARCHIVE_GUIDE,
    "tar-to-zip": ARCHIVE_GUIDE,
    "zip-to-7z": ARCHIVE_GUIDE,
    "7z-to-zip": ARCHIVE_GUIDE,
    "tar-to-7z": ARCHIVE_GUIDE,
    "7z-to-tar": ARCHIVE_GUIDE,
    "jwt-decoder": { slug: "how-to-decode-a-jwt-token-online", title: "How to decode a JWT" },
    "url-encoder-decoder": { slug: "how-to-url-encode-and-decode-online", title: "How to encode and decode URLs" },
    "regex-tester": { slug: "how-to-test-a-regular-expression-online", title: "How to test a regular expression" },
    "uuid-generator": { slug: "how-to-generate-a-uuid-online", title: "How to generate a UUID" },
    "timestamp-converter": { slug: "how-to-convert-unix-timestamp-to-date-online", title: "How to convert a Unix timestamp to a date" },
    "sql-formatter": { slug: "how-to-format-sql-queries-online", title: "How to format SQL queries" },
    "code-beautifier": { slug: "how-to-beautify-code-online-free", title: "How to beautify code" },
    "qr-code-generator": { slug: "how-to-generate-a-qr-code-online-free", title: "How to make a QR code" },
    "qr-code-scanner": { slug: "how-to-scan-a-qr-code-online-from-an-image", title: "How to scan a QR code from an image" },
    "website-to-markdown": { slug: "how-to-convert-a-website-to-markdown-online", title: "How to turn a web page into Markdown" },
    "lorem-ipsum-generator": { slug: "how-to-generate-lorem-ipsum-placeholder-text-online", title: "How to generate placeholder text" },
    "ai-photo-editor": { slug: "how-to-edit-photos-with-ai-remove-objects-change-background", title: "How to edit photos with AI" },
    "ocr-image-to-text": { slug: "how-to-extract-text-from-an-image-online-with-ai", title: "How to extract text from an image" },
    "pdf-ocr": { slug: "how-to-ocr-a-scanned-pdf-online", title: "How to get text out of a scanned PDF" },
    "handwriting-to-text": { slug: "how-to-convert-handwriting-to-text-with-ai", title: "How to turn handwritten notes into text" },
    "speech-to-text": { slug: "how-to-transcribe-audio-to-text-with-ai", title: "How to transcribe audio to text" },
    "subtitle-generator": { slug: "how-to-add-subtitles-to-a-video-with-ai", title: "How to create subtitles for a video" },
    "document-summarizer": { slug: "how-to-summarize-a-document-with-ai", title: "How to summarize a long document" },
    "pdf-to-quiz-flashcards": { slug: "how-to-make-a-quiz-and-flashcards-from-a-pdf", title: "How to turn a PDF into a quiz and flashcards" },
    "document-translator": { slug: "how-to-translate-a-pdf-or-word-document-online-with-ai", title: "How to translate a PDF or Word document" },
    "youtube-summarizer": { slug: "how-to-summarize-a-youtube-video-with-ai", title: "How to summarize a YouTube video" },
    "resume-parser": { slug: "how-to-parse-a-resume-with-ai", title: "How to extract data from a resume" },
    "ats-resume-checker": { slug: "how-to-check-resume-ats-score", title: "How to check your resume's ATS score" },
    "ai-file-chat": { slug: "how-to-chat-with-a-pdf-using-ai", title: "How to chat with a PDF" },
}

const RELATED_COUNT = 6

const toolsBySlug = new Map(
    toolCategories.flatMap((category) => category.tools.map((tool) => [tool.slug, { category, tool }] as const))
)

export function getRelatedTools(toolSlug: string): { category: ToolCategory; tool: ToolItem }[] {
    const sameCategory = toolsBySlug.get(toolSlug)?.category.tools.map(({ slug }) => slug) ?? []
    return [...new Set([...(RELATED[toolSlug] ?? []), ...sameCategory])]
        .filter((slug) => slug !== toolSlug)
        .flatMap((slug) => toolsBySlug.get(slug) ?? [])
        .slice(0, RELATED_COUNT)
}

export function getToolBlogGuide(toolSlug: string) {
    return GUIDES[toolSlug]
}
