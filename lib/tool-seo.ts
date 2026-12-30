/**
 * Search titles and descriptions for tool pages, keyed by tool slug.
 *
 * Titles lead with the words people search for ("Merge PDF", not "PDF Merge Tool").
 * The root layout adds " | Filego", so leave the brand out. Keep titles under about
 * 60 characters and descriptions under 160. Only say files stay on the device for
 * tools that run in the browser (`processing: "browser"` in lib/tool-content).
 */
export type ToolSeo = { title: string; description: string }

const toolSeo: Record<string, ToolSeo> = {
    // PDF
    "edit-pdf": { title: "Edit PDF Online Free – Text, Images & Signature", description: "Change text in a PDF, add images, highlight, white out and sign, without converting to Word. Supports Hindi text. Your file stays on your device." },
    "pdf-merge": { title: "Merge PDF Files Online Free – No Sign-Up", description: "Combine two or more PDF files into one, in the order you choose. Text stays selectable, quality doesn't drop, and files never leave your device." },
    "pdf-split": { title: "Split PDF Online Free – By Page or Range", description: "Split a PDF into single pages, or type ranges like 1-3, 4-6 to get a separate file for each. Free, no sign-up, and your PDF stays on your device." },
    "pdf-compress": { title: "Compress PDF to 100KB, 200KB or Any Size Free", description: "Reduce PDF size to 50KB, 100KB, 200KB, 500KB or your own target for job portals, exam forms and email. Free, and your file stays on your device." },
    "pdf-to-word": { title: "PDF to Word Converter Free – Editable DOCX", description: "Turn the text of a PDF into an editable Word document you can open in Word, Google Docs or LibreOffice. Free, no sign-up, nothing is uploaded." },
    "word-to-pdf": { title: "Word to PDF Converter Online Free – DOCX to PDF", description: "Convert a DOCX file to PDF without Microsoft Word. Preview it, fix small mistakes, and set page size and margins before you download. Free." },
    "pdf-to-excel": { title: "PDF to Excel Converter Free – PDF Tables to XLSX", description: "Pull tables from a PDF into an Excel workbook, with one sheet per page. Good for bank statements and price lists. Your file stays on your device." },
    "excel-to-pdf": { title: "Excel to PDF Converter Online Free – XLSX to PDF", description: "Turn an Excel sheet into a clean PDF table with repeated header rows and a landscape option for wide sheets. Free, with no upload or sign-up." },
    "pdf-to-jpg": { title: "PDF to JPG Converter Free – High Quality Images", description: "Save every page of a PDF as a JPG image. Choose the quality and scale so small text stays sharp. Free, no sign-up, and nothing is uploaded." },
    "jpg-to-pdf": { title: "JPG to PDF Converter Free – Images to One PDF", description: "Combine JPG, PNG or WebP photos into one PDF. Reorder them, then set page size, orientation and margins. Free, and photos stay on your device." },
    "pdf-watermark": { title: "Add Watermark to PDF Online Free", description: "Stamp CONFIDENTIAL, DRAFT or your name on every page of a PDF. Set the text, colour, size, opacity and angle. Free, and no file is uploaded." },
    "pdf-password-protect": { title: "Password Protect PDF Online Free – AES-256", description: "Lock a PDF with a password and AES-256 encryption, and restrict printing, copying or editing. It runs in your browser, so the file isn't uploaded." },
    "pdf-unlock": { title: "Unlock PDF Online Free – Remove a Known Password", description: "Remove the password from a bank statement or any PDF you can already open. You need the current password. Free, and the file stays on your device." },
    "pdf-page-numbering": { title: "Add Page Numbers to PDF Online Free", description: "Number the pages of a report, thesis or legal bundle. Choose the position, the format (1, Page 1, Page 1 of N), the start number and the size." },
    "rotate-pdf": { title: "Rotate PDF Pages Online Free & Save", description: "Fix sideways or upside-down PDF pages. Rotate single pages or the whole file by 90° and save it that way for everyone. Free, with no sign-up." },
    "delete-pdf-pages": { title: "Delete Pages from PDF Online Free", description: "Remove blank, duplicate or unwanted pages from a PDF by picking them from thumbnails. Free, no sign-up, and your file stays on your device." },
    "extract-pdf-pages": { title: "Extract Pages from PDF Online Free", description: "Save only the PDF pages you need as a new file and keep the original unchanged. Pick pages and download. Free, with no upload or sign-up." },

    // Images
    "image-compressor": { title: "Image Compressor Online Free – JPG, PNG, WebP", description: "Reduce image file size for websites, forms and sharing. Compress one photo with a live preview, or many at once. Free online image compressor." },
    "image-resizer": { title: "Resize Image Online Free – Exact Pixel Size", description: "Change a photo's width and height in pixels for exam forms, Instagram or product listings. Lock the aspect ratio to avoid stretching. Free." },
    "image-cropper": { title: "Crop Image Online Free – 1:1, 4:3, 16:9 or Custom", description: "Crop a photo freely or lock it to 1:1, 4:3, 3:4 or 16:9 for profile pictures, passport-style shots and thumbnails. Photos stay on your device." },
    "exam-photo-signature-resizer": { title: "Exam Photo & Signature Resizer – SSC, NEET, UPSC", description: "Resize your photo and signature for SSC, bank, NEET, JEE, UPSC and RRB forms, or set your own pixels and KB. Free, and files stay on your device." },
    "photo-signature-joiner": { title: "Join Photo and Signature in One Image Free", description: "Put your photo and signature together in one JPG, one below the other or side by side, with your own pixels and KB. Files stay on your device." },
    "background-remover": { title: "Background Remover – Free Transparent PNG", description: "Remove the background from a photo free and download a transparent PNG, or add a white or coloured background. Your photo stays on your device." },
    "png-to-jpg": { title: "PNG to JPG Converter Online Free", description: "Convert PNG images to smaller JPG files and choose the colour that fills transparent areas. Free, no sign-up, and images stay on your device." },
    "jpg-to-png": { title: "JPG to PNG Converter Online Free", description: "Convert JPG or JPEG images to lossless PNG with no further quality loss. Free, no sign-up, and your images never leave your device." },
    "webp-to-jpg": { title: "WebP to JPG Converter Online Free", description: "Convert WebP images saved from the web to JPG that opens in every app and upload form. Free, no sign-up, and nothing is uploaded." },
    "webp-to-png": { title: "WebP to PNG Converter Free – Keep Transparency", description: "Convert WebP logos, stickers and screenshots to lossless PNG and keep the transparent background. Free, and images stay on your device." },
    "heic-to-jpg": { title: "HEIC to JPG Converter Free – Bulk iPhone Photos", description: "Convert iPhone HEIC photos to JPG that opens on Windows, Android and any website. Convert many at once and download a ZIP. No upload needed." },
    "svg-to-png": { title: "SVG to PNG Converter Online Free – Up to 400%", description: "Turn SVG logos, icons and illustrations into sharp PNG images at up to 400% of the original size. Free, no sign-up, and nothing is uploaded." },
    "image-watermark": { title: "Add Watermark to Photo Online Free", description: "Put your name, shop or website on a photo with a live preview. Set the position, colour, size and opacity. Free, and photos stay on your device." },
    "image-upscaler-ai": { title: "Image Upscaler Online Free – Enlarge 2x or 4x", description: "Enlarge small logos, product photos and old pictures 2x or 4x, with optional edge sharpening. Free, no sign-up, and nothing is uploaded." },
    "image-metadata-viewer": { title: "EXIF Viewer Online – Check Photo Metadata & GPS", description: "See the hidden data in a photo: camera, date taken, settings and GPS location. Check before you post it. Free, and photos stay on your device." },

    // Documents and data
    "excel-to-csv": { title: "Excel to CSV Converter Online Free – XLSX to CSV", description: "Convert a sheet from an XLSX workbook to CSV for accounting software, Shopify, CRMs or databases. Preview, copy or download. Nothing is uploaded." },
    "csv-to-excel": { title: "CSV to Excel Converter Online Free – CSV to XLSX", description: "Turn a CSV export into a proper XLSX workbook with a bold header row, ready to sort and filter. Free, and your data stays on your device." },
    "json-formatter": { title: "JSON Formatter & Validator Online Free", description: "Format, validate and minify JSON as you type, with 2-space, 4-space or tab indentation and clear error messages. Runs in your browser." },
    "json-to-csv": { title: "JSON to CSV Converter Online Free", description: "Convert a JSON array to CSV for Excel or Google Sheets. Nested objects become columns like address.city. Free, and it runs in your browser." },
    "xml-formatter": { title: "XML Formatter & Validator Online Free", description: "Indent and check XML such as SOAP responses, sitemaps, RSS feeds and e-invoice files, with clear errors. Free, and it runs in your browser." },
    "xml-to-json": { title: "XML to JSON Converter Online Free", description: "Convert XML to clean JSON, with attributes kept and repeated elements turned into arrays. Free, no sign-up, and it runs in your browser." },
    "markdown-to-html": { title: "Markdown to HTML Converter with Live Preview", description: "Convert Markdown to HTML with a live preview. Supports GitHub-style tables, task lists and code blocks. Free, and it runs in your browser." },
    "html-to-markdown": { title: "HTML to Markdown Converter Online Free", description: "Convert HTML to clean Markdown for a README, Obsidian, Notion or a static site. Free, no sign-up, and it runs in your browser." },
    "text-compare-tool": { title: "Compare Text Online Free – Find Differences", description: "Compare two texts and see what was added or removed, by word or by line. Good for contracts, essays, code and lists. Runs in your browser." },
    "word-counter": { title: "Word Counter Online Free – Words & Characters", description: "Count words, characters, sentences and paragraphs as you type, with reading and speaking time. Made for essays, SOPs and social posts." },

    // Video
    "video-compressor": { title: "Compress Video Online Free – For WhatsApp & Email", description: "Make a video smaller for WhatsApp, email or upload limits. Choose the quality and cap it at 1080p, 720p or 480p. Videos stay on your device." },
    "video-to-gif": { title: "Video to GIF Converter Online Free", description: "Turn up to 10 seconds of a video into an animated GIF. Choose the start, frame rate and width. Free, no sign-up, and nothing is uploaded." },
    "video-trimmer": { title: "Trim Video Online Free – Cut Start & End", description: "Cut a video down to the part you want, with a preview as you set the start and end. Free, no sign-up, and your video stays on your device." },
    "video-merger": { title: "Merge Videos Online Free – Join Clips into MP4", description: "Join two or more video clips into one MP4, even if some are portrait and others landscape. Free, no sign-up, and clips stay on your device." },
    "extract-audio-from-video": { title: "Extract Audio from Video Free – MP3, M4A, WAV", description: "Save the sound from a video as MP3, M4A or WAV. Good for lectures, podcasts and transcription. Free, and your video stays on your device." },
    "video-to-mp3": { title: "Video to MP3 Converter Free – Up to 320kbps", description: "Convert a video on your device to MP3 at 128, 192 or 320 kbps. Works with phone recordings and WhatsApp videos. Free, with no upload." },
    "video-converter-mp4-mov-avi": { title: "Video Converter Online Free – MP4, MOV, AVI, WebM", description: "Convert video between MP4, MOV, AVI and WebM, such as an iPhone MOV to MP4. Free, no sign-up, and your video stays on your device." },
    "thumbnail-generator": { title: "Video Thumbnail Generator – Save a Frame as PNG", description: "Capture any frame of a video as a full-resolution PNG for YouTube thumbnails, courses or blog posts. Free, and nothing is uploaded." },

    // Audio
    "mp3-cutter": { title: "MP3 Cutter Online Free – Trim Songs & Ringtones", description: "Cut an audio file to the part you need for a ringtone, reel or podcast clip, and preview it first. Free, and your audio stays on your device." },
    "audio-converter": { title: "Audio Converter Free – MP3, WAV, M4A, OGG, FLAC", description: "Convert audio between MP3, WAV, M4A, OGG and FLAC, including WhatsApp voice notes and phone recordings. Free, no sign-up, no upload." },
    "audio-merger": { title: "Merge Audio Files Online Free – Join MP3s", description: "Join songs, voice notes or podcast parts into one MP3, in the order you choose, even in different formats. Audio stays on your device." },
    "audio-compressor": { title: "Compress Audio Online Free – Reduce MP3 Size", description: "Make long recordings and lectures smaller by choosing a bitrate from 64 to 192 kbps. Free, no sign-up, and your audio stays on your device." },
    "voice-recorder": { title: "Online Voice Recorder Free – Record in Browser", description: "Record your voice from the microphone and download it, with no app to install. Free, and recordings stay on your device." },
    "volume-booster": { title: "MP3 Volume Booster Online Free – Up to 400%", description: "Make quiet lectures, voice notes or music louder, up to 400%. Free, no sign-up, and your audio stays on your device." },

    // Security
    "sha256-generator": { title: "SHA256 Hash Generator Online Free", description: "Create the SHA-256 hash of any text as you type, with MD5, SHA-1, SHA-384 and SHA-512 alongside. Runs in your browser; nothing is sent." },
    "md5-generator": { title: "MD5 Hash Generator Online Free", description: "Create the MD5 hash of any text as you type, with SHA-1, SHA-256 and SHA-512 alongside. Runs in your browser; nothing is sent." },
    "password-generator": { title: "Strong Password Generator – Random & Secure", description: "Create random passwords of 6 to 64 characters, skip look-alike letters, and see how strong they are. Made in your browser and never sent." },
    "file-checksum-generator": { title: "File Checksum Calculator – MD5, SHA-1, SHA-256", description: "Get the MD5, SHA-1, SHA-256 and SHA-512 checksum of any file to verify a download. Free, and the file stays on your device." },
    "aes-encrypt-decrypt": { title: "AES Encryption & Decryption Online – AES-256", description: "Encrypt or decrypt text with a passphrase using AES-256-GCM. It all happens in your browser, so your text and passphrase are never sent." },
    "base64-encode-decode": { title: "Base64 Encode & Decode Online Free", description: "Convert text to Base64 and back with full UTF-8 support, including Hindi and emoji. Free, and it runs in your browser." },

    // Archives
    "zip-extractor": { title: "ZIP Extractor Online Free – Open ZIP Files", description: "Open a ZIP file and download what's inside, on a phone, Chromebook or work laptop. Nothing to install, and files stay on your device." },
    "zip-creator": { title: "Create ZIP File Online Free – Zip Files", description: "Pack several files into one ZIP to email or upload. Free, no sign-up, nothing to install, and your files stay on your device." },
    "tar-extractor": { title: "TAR Extractor Online Free – Open TAR Files", description: "Open a TAR archive and download the files inside, without the command line. Free, no sign-up, and files stay on your device." },
    "7z-extractor": { title: "7Z Extractor Online Free – Open 7z Files", description: "Open 7z files without installing 7-Zip. Download files one by one or all together as a ZIP. Free, and files stay on your device." },
    "zip-to-tar": { title: "ZIP to TAR Converter Online Free", description: "Convert a ZIP to a TAR archive with the same folders, for Linux servers and Docker. Free, no sign-up, and files stay on your device." },
    "tar-to-zip": { title: "TAR to ZIP Converter Online Free", description: "Convert a TAR archive to a ZIP that opens with a double-click on Windows and Mac. Free, no sign-up, and files stay on your device." },
    "zip-to-7z": { title: "ZIP to 7Z Converter Online Free", description: "Recompress a ZIP as 7z, which usually makes it smaller, to save space or fit an upload limit. Free, and files stay on your device." },
    "7z-to-zip": { title: "7Z to ZIP Converter Online Free", description: "Convert a 7z archive to a ZIP that anyone can open on Windows, Mac, Android or iPhone. Free, and files stay on your device." },
    "tar-to-7z": { title: "TAR to 7Z Converter Online Free", description: "Compress a TAR backup or log bundle into a much smaller 7z file. Free, no sign-up, and files stay on your device." },
    "7z-to-tar": { title: "7Z to TAR Converter Online Free", description: "Convert a 7z archive to TAR with the same folders, for Linux tools, servers and builds. Free, and files stay on your device." },

    // Developer
    "jwt-decoder": { title: "JWT Decoder Online – Check Claims & Expiry", description: "Decode a JSON Web Token to see its header, claims and expiry as readable dates. Free, and the token never leaves your browser." },
    "url-encoder-decoder": { title: "URL Encoder & Decoder Online Free", description: "Encode or decode URLs and query values, with component and full URI modes. Free, no sign-up, and it runs in your browser." },
    "regex-tester": { title: "Regex Tester Online – JavaScript Live Matches", description: "Test a JavaScript regular expression on sample text and see matches as you type. Toggle the g, i, m and s flags. Runs in your browser." },
    "uuid-generator": { title: "UUID Generator Online – Bulk UUID v4", description: "Generate 1 to 100 random version 4 UUIDs at once, in upper or lower case, with or without hyphens. Free, and it runs in your browser." },
    "timestamp-converter": { title: "Unix Timestamp Converter – Epoch to Date", description: "Convert a Unix timestamp to a date and back, in seconds or milliseconds. Shows ISO 8601, UTC, local and relative time. Free." },
    "sql-formatter": { title: "SQL Formatter Online Free – Beautify Queries", description: "Format SQL for MySQL, PostgreSQL, SQL Server, SQLite, BigQuery, Snowflake and more. Free, and queries stay in your browser." },
    "code-beautifier": { title: "Code Beautifier Online – JS, HTML, CSS, JSON", description: "Reformat minified or messy JavaScript, TypeScript, HTML, CSS and JSON with 2 or 4 spaces. Free, and it runs in your browser." },
    "qr-code-generator": { title: "Free QR Code Generator – Codes Never Expire", description: "Make a QR code for a link, Wi-Fi, menu or review page and download it as a PNG. Codes never expire. Free, with no sign-up." },
    "qr-code-scanner": { title: "QR Code Scanner Online – Scan from Image or Camera", description: "Scan a QR code with your camera or from a screenshot, and see what it contains before opening any link. Free, and images aren't uploaded." },
    "website-to-markdown": { title: "Website to Markdown Converter – URL to Markdown", description: "Paste a public page's URL and get clean Markdown with headings, links, lists and code, ready for Obsidian, Notion or an AI prompt." },
    "lorem-ipsum-generator": { title: "Lorem Ipsum Generator – Free Placeholder Text", description: "Generate placeholder text by paragraphs, sentences or words, with optional HTML <p> tags. Free, no sign-up, and ready to copy." },

    // AI
    "ai-photo-editor": { title: "AI Photo Editor – Remove Objects & Change Backgrounds", description: "Edit a photo by typing what you want: remove people or objects, change the background, or make a professional headshot. Pay per edit, no subscription." },
    "ocr-image-to-text": { title: "Image to Text Converter – AI OCR for Photos", description: "Copy the text from a screenshot, sign or scanned page. AI OCR handles angled photos, mixed fonts and Indian languages. Try it with a free account." },
    "pdf-ocr": { title: "PDF OCR Online – Scanned PDF to Text with AI", description: "Turn a scanned PDF into text you can copy, edit and search. Good for old certificates, agreements and notes. Try it with a free account." },
    "handwriting-to-text": { title: "Handwriting to Text Converter – AI OCR for Notes", description: "Convert a photo of handwritten notes, letters or a whiteboard into typed text. AI reads joined-up writing too. Try it with a free account." },
    "speech-to-text": { title: "Speech to Text Online – AI Audio Transcription", description: "Transcribe lectures, interviews, meetings and voice notes to text in English, Hindi, Hinglish and more. Try it with a free account." },
    "subtitle-generator": { title: "AI Subtitle Generator – Free SRT & VTT Captions", description: "Upload a video or audio file and get timed SRT or VTT subtitles for YouTube, Reels and Shorts. Translate captions into Hindi and 35+ languages." },
    "document-summarizer": { title: "AI Document Summarizer – Summarize PDF & Word", description: "Get a short summary and the key points of a PDF, Word or text file, from research papers to contracts. Try it with a free account." },
    "pdf-to-quiz-flashcards": { title: "PDF to Quiz & Flashcards – Free AI Quiz Maker", description: "Turn a PDF, notes or a chapter into a multiple-choice quiz with answers, plus flashcards for Anki and Quizlet. Works in Hindi and 35+ languages." },
    "document-translator": { title: "Translate PDF & Word Documents Online with AI", description: "Translate PDF, DOCX and TXT files into Hindi, Tamil, Bengali, Spanish, Arabic and 35+ languages with AI. Download as Word or PDF." },
    "youtube-summarizer": { title: "YouTube Video Summarizer – AI Summary & Timestamps", description: "Paste a YouTube link and get an AI summary, key points and clickable timestamped chapters in English, Hindi and 35+ languages." },
    "resume-parser": { title: "Resume Parser Online – Resume to JSON with AI", description: "Extract contact details, skills, experience and education from a PDF, DOCX or TXT resume as clean JSON. Try it with a free account." },
    "ats-resume-checker": { title: "ATS Resume Checker – Free Resume Score & Keywords", description: "Score your resume against a job description. See missing keywords and what to fix for Naukri, LinkedIn and company portals. Free account needed." },
    "ai-file-chat": { title: "Chat with PDF – Ask AI Questions About Documents", description: "Ask questions about a PDF, Word or text file and get answers based on what it says, from contract terms to chapter summaries." },
}

export function getToolSeo(slug: string): ToolSeo | null {
    return toolSeo[slug] ?? null
}
