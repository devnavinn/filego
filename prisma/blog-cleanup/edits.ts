/**
 * Small corrections to posts we keep: [text to find, replacement]. Each find text must
 * occur exactly once, so the script stops if a post was edited since this was written.
 */
export const POST_EDITS: Record<string, [string, string][]> = {
    "how-to-edit-a-pdf-online-free": [
        ["- Add text where a field was left blank\n", "- Correct existing text, such as a typo or an old date\n- Add text where a field was left blank\n"],
        ["3. Add text boxes, images, or shapes directly onto the page, or use whiteout to cover something up.", "3. Choose **Edit text** and click a line to change it. Or add text boxes, images, or shapes, and use whiteout to cover something up."],
        ["- **Use whiteout sparingly** — it covers content visually but the goal is a clean final page, not a patch job, so double-check alignment before downloading.", "- **Don't rely on whiteout to hide private details.** It covers the text, but the original can still be copied from underneath."],
        ["isn't converted into editable text unless you convert it to Word first — see [PDF to Word](/pdf-to-word).", "is a picture, so it can't be edited as text. Use [PDF OCR](/tools/ai-tools/pdf-ocr) to read the text first."],
        ["The editor is built to process files in your browser, so editing doesn't require sending the document to a remote server first.", "No. The editor runs in your browser, so the PDF stays on your device."],
    ],
    "how-to-split-pdf-into-separate-pages": [
        ["3. Preview every page directly in the browser.\n4. Choose whether to split into individual pages or a custom page range.\n5. Download the resulting file(s) instantly.", "3. Choose **Split every page**, or type page ranges such as `1-3, 4-6, 7`. Each range becomes its own PDF.\n4. Click **Split**. If there's more than one file, they download together as a ZIP."],
        ["- **Preview before you split.** Since every page renders in the browser first, you can confirm you're keeping the right pages before exporting.", "- **Check the page numbers first.** Open the PDF and note where each section starts. The number printed on a page can differ from its position in the file."],
        ["If a page looks sideways in the preview, [rotate it]", "If a page is sideways, [rotate it]"],
    ],
    "how-to-extract-pages-from-a-pdf-online": [
        ["## Tips for a clean extraction\n", "## Extract, split or delete?\n\n| You want | Use |\n|---|---|\n| One new PDF with a few chosen pages | [Extract PDF Pages](/tools/pdf-tools/extract-pdf-pages) |\n| Several PDFs, one per page or range | [PDF Split](/tools/pdf-tools/pdf-split) |\n| The same PDF without a few pages | [Delete PDF Pages](/tools/pdf-tools/delete-pdf-pages) |\n\nExtracted pages stay in their original order. To change the order, extract them separately and merge them the way you want.\n\n## Tips for a clean extraction\n"],
    ],
    "how-to-password-protect-a-pdf-online": [
        ["This adds a password required to open the file. For restricting editing specifically, check whether your workflow needs additional permission controls beyond an open-password.", "The password stops people opening it. You can also tick \"Also restrict printing, copying, and editing\". Common PDF readers respect those limits, but they aren't a hard guarantee, so the password is the real protection."],
        ["3. Set a password for the file.\n", "3. Set a password of at least 4 characters. Longer is much safer.\n"],
        ["## Tips for protecting a PDF properly\n", "The file is encrypted with AES-256 in your browser. Neither the PDF nor the password is uploaded.\n\n## Which documents are worth protecting?\n\nUse a password for anything that would cause trouble if it were forwarded by mistake: payslips, bank statements, tax papers, medical reports, signed contracts and copies of ID. A public brochure or an event schedule doesn't need one, and a password only annoys the reader.\n\n## Tips for protecting a PDF properly\n"],
    ],
    "how-to-add-page-numbers-to-a-pdf-online": [
        ["3. Choose the position (like bottom-center or bottom-right) and starting number.\n4. Preview the numbering on the pages.\n5. Download the numbered PDF.", "3. Choose the position (top or bottom; left, centre or right) and the format: `1`, `Page 1` or `Page 1 of N`.\n4. Set the font size and the starting number.\n5. Apply, then download the numbered PDF."],
        ["## Tips for clean page numbering\n", "## How to skip the cover page\n\n1. Split off the cover with [PDF Split](/tools/pdf-tools/pdf-split).\n2. Number the remaining pages, starting at 2.\n3. Join the cover and the numbered pages with [PDF Merge](/tools/pdf-tools/pdf-merge).\n\n## Tips for clean page numbering\n"],
        ["so numbers don't overlap with your document's content — preview before downloading to confirm.", "so numbers don't overlap with your document's content. Open the downloaded file and check a few pages."],
    ],
    "how-to-add-watermark-to-pdf": [
        ["(usually 10–25%)", "(usually 20–35%)"],
        ["## Tips for a watermark that doesn't ruin readability\n", "## What to write\n\n| Document | Watermark |\n|---|---|\n| Unfinished proposal or contract | DRAFT |\n| Internal report | CONFIDENTIAL |\n| Copy of an ID | For bank KYC only, 12/2026 |\n| Preview of paid work | SAMPLE |\n\nFor ID copies, always write the purpose and the date. It makes the copy much harder to reuse for something else.\n\n## Tips for a watermark that doesn't ruin readability\n"],
    ],
    "how-to-rotate-pdf-pages": [
        ["3. Preview each page and identify which ones are rotated incorrectly.\n4. Rotate just the affected pages, or the entire document, in 90° steps.", "3. Look through the thumbnails and click a sideways page to turn it 90° clockwise. Click again to keep turning it.\n4. If every page is wrong, use **Rotate all 90°** instead."],
    ],
    "how-to-convert-jpg-to-pdf-free": [
        ["3. Drag to reorder them into the sequence you want in the final PDF.\n4. Choose the page size and margins.", "3. Use **Move up** and **Move down** to set the page order.\n4. Choose the page size (Fit, A4 or Letter), orientation and margins."],
        ["## Tips for a clean result\n", "## Which page size to choose\n\n- **A4** for anything that will be printed or handed to an office in India or Europe.\n- **Letter** for the US and Canada.\n- **Fit** when the PDF will only be read on a screen. Each page takes the size of its image.\n\n## Tips for a clean result\n"],
        ["Yes — upload as many images as you need and they'll be combined into a single multi-page PDF, in the order you choose.", "Yes. Each image becomes one page, in the order you choose. You can add 5 images at a time without an account, or 20 with a free account."],
    ],
    "how-to-convert-pdf-to-jpg-free": [
        ["3. Choose the quality and scale for the exported images.\n4. Preview each page before exporting.\n5. Download the JPG image(s) — one per page, or just the pages you need.", "3. Choose the quality (High, Medium or Low) and the scale (1x, 1.5x or 2x).\n4. Click **Convert to JPG**.\n5. Download the pages you want one by one, or all of them as a ZIP."],
        ["- **Export only the pages you need** rather than the whole document, to keep file sizes manageable.", "- **Save only the pages you need.** Every page is converted, but each one has its own download button."],
        ["Yes — preview the pages and export only the ones you actually need.", "Every page is converted, but you can download just the one you need."],
        ["very low scale settings can make small text blurry, so preview before downloading.", "at 1x, small text can look blurry, so use 2x for documents with fine print."],
    ],
    "how-to-resize-an-image-online-free": [
        ["3. Enter the exact width and height you need, or choose a preset size.", "3. Enter the exact width or height in pixels, or tap 25%, 50% or 75%."],
        ["## Tips for resizing without distortion\n", "## Sizes people often need\n\n| Use | Pixels |\n|---|---|\n| Square Instagram post | 1080 × 1080 |\n| YouTube thumbnail | 1280 × 720 |\n| Full HD wallpaper or slide | 1920 × 1080 |\n| Image inside a blog post | about 1200 wide |\n\nFor a form, always use the size in its own instructions. Many forms also set a limit in KB. Resize first, then follow the guide on [getting an image under 100 KB](/blog/how-to-compress-images-to-under-100-kb-bulk-image-compressor-online).\n\n## Tips for resizing without distortion\n"],
        ["try the [AI Image Upscaler]", "try the [Image Upscaler]"],
        ["Yes — apply the same width and height to each image you upload for a consistent set.", "The tool handles one image at a time. Enter the same width and height for each one to get a matching set."],
    ],
    "how-to-crop-an-image-online-free": [
        ["(square, 16:9, etc.)", "(1:1, 4:3, 3:4 or 16:9)"],
        ["- **Use a preset ratio** (1:1, 4:5, 16:9)", "- **Use a preset ratio** (1:1, 4:3, 16:9)"],
        ["## Tips for a better crop\n", "## Which shape to choose\n\n- **1:1** for profile pictures and product grids. Use the same shape for every product so the page looks even.\n- **4:3 or 3:4** for ordinary photos and passport-style portraits.\n- **16:9** for video thumbnails, slides and wide banners.\n\nLeave a little space around faces and logos, because many sites cut profile pictures into a circle.\n\n## Tips for a better crop\n"],
        ["No — cropping only removes pixels outside the selected frame; it doesn't recompress or degrade what remains.", "Not in a way you'll notice. The area you keep has the same resolution. PNG stays lossless, and JPG and WebP are saved again at high quality."],
    ],
    "how-to-convert-png-to-jpg-online-free": [
        ["2. Upload the PNG file(s) you want to convert.\n3. The tool converts the image to JPG format automatically.\n4. Preview the result to confirm it looks right.", "2. Add your PNG image.\n3. Choose a background colour for transparent areas, and the quality. 90% is a good default.\n4. Convert it and check the result."],
        ["will fill it with a solid color (usually white).", "will fill it with a solid color. It's white unless you choose another."],
    ],
    "how-to-convert-jpg-to-png-online-free": [
        ["Converting JPG to PNG solves both, at the cost of a larger file.", "Converting to PNG stops any further quality loss and gives you a format that supports transparency, at the cost of a larger file. It doesn't repair damage that's already there."],
        ["- A logo, screenshot, or graphic saved as JPG shows blurry or noisy edges around text and hard lines\n", "- You'll edit and save a logo, screenshot, or graphic several times and don't want it to get worse\n"],
        ["4. Preview the result — edges and text should look noticeably crisper.", "4. Check the result. It should look the same as the JPG."],
        ["- **Remove the background next** if you're prepping a cutout — PNG's transparency support makes the [Background Remover](/tools/image-tools/background-remover) step straightforward after this conversion.", "- **Don't expect a transparent background.** PNG allows transparency, but you still have to remove the background in an image editor."],
        ["you'd use the [Background Remover](/tools/image-tools/background-remover) separately to actually create a transparent area.", "you need an image editor to remove the background and create a transparent area."],
        ["Need sharper edges or transparency support?", "Need a lossless copy to edit?"],
        ["- You need to remove the background afterward and want a format that supports transparency", "- You'll remove the background in an image editor afterward and need a format that supports transparency"],
    ],
    "how-to-convert-webp-to-jpg-online-free": [
        ["- **Batch convert** if you have several WEBP files from the same source to fix at once.\n", ""],
        ["3. The tool converts it into standard JPG format.", "3. Choose the JPG quality, and a background colour if the image is transparent."],
        ["4. Preview the result to confirm it looks correct.", "4. Convert it and check the result."],
    ],
    "how-to-convert-svg-to-png-online-free": [
        ["3. Choose the output resolution or size for the PNG.", "3. Set the scale, from 25% to 400% of the original size."],
        ["Yes — set the resolution before converting so the output matches exactly what you need.", "You set it with the scale. For example, a 200-pixel-wide SVG at 400% gives an 800-pixel-wide PNG. For an exact number, export larger and then use the [Image Resizer](/tools/image-tools/image-resizer)."],
        ["If you need a much larger version later, consider the [AI Image Upscaler](/tools/image-tools/image-upscaler-ai).", "If you need a larger version later, export the SVG again at a higher scale."],
    ],
    "how-to-convert-excel-to-csv-online-free": [
        ["2. Upload your XLSX or XLS file.", "2. Upload your .xlsx file. If you have an older .xls file, save it as .xlsx in Excel first."],
    ],
    "how-to-format-json-online-free": [
        ["5. Copy or download the formatted result.", "5. Copy the formatted result."],
        ["Once you've fixed and reviewed the structure, most JSON libraries and tools can re-minify it in one step when you're ready to ship it.", "Yes. Switch the same tool from **Pretty print** to **Minify** to get a single line again."],
    ],
    "how-to-convert-json-to-csv-online-free": [
        ["2. Paste or upload your JSON data.", "2. Paste a JSON array of objects."],
        ["5. Download the CSV file.", "5. Copy the CSV and paste it into a spreadsheet or a .csv file."],
        ["They're typically flattened into dot-notation column names or stringified, depending on the structure — review the preview to confirm it matches what you need.", "Nested objects become columns with dots in the name, such as `address.city`. Arrays are joined into one cell, separated by semicolons."],
    ],
    "how-to-format-xml-online-free": [
        ["5. Copy or download the formatted result.", "5. Copy the formatted result."],
    ],
    "how-to-convert-xml-to-json-online-free": [
        ["2. Paste or upload your XML content.", "2. Paste your XML."],
        ["5. Copy or download the JSON output.", "5. Copy the JSON output."],
        ["Yes, though the exact representation (as a nested key or a prefixed field) depends on the conversion convention used — check the preview against what your code expects.", "Yes. Each attribute becomes a key that starts with `@`, so `<item id=\"5\">` becomes `{\"@id\": \"5\"}`."],
    ],
    "how-to-convert-markdown-to-html-online-free": [
        ["5. Copy or download the HTML.", "5. Copy the HTML."],
    ],
    "how-to-convert-html-to-markdown-online-free": [
        ["5. Copy or download the Markdown output.", "5. Copy the Markdown output."],
    ],
    "how-to-compress-a-video-online-without-losing-quality": [
        ["3. Choose a compression level and watch the estimated output size update.", "3. Choose High quality, Balanced or Small size. If you like, cap the resolution at 1080p, 720p or 480p."],
        ["Compression reduces file size within the same format.", "Compression makes the file smaller. This tool always saves an MP4, which plays almost everywhere."],
    ],
    "how-to-convert-video-to-gif-online": [
        ["3. Select the start and end points of the section to convert.\n4. Adjust quality and size settings for the output GIF.", "3. Pick the start time and a length of up to 10 seconds.\n4. Choose the frame rate (8, 12 or 18 fps) and the width (320, 480 or 640 pixels)."],
        ["Shorter clips convert to smaller, more shareable GIFs — very long clips will produce a large file, so trimming to the essential moment is recommended.", "Yes, 10 seconds. GIF is an old format and longer clips quickly become too large to share. For anything longer, share a short video instead."],
        ["- **Keep the clip short.** GIFs get large fast — a few seconds usually looks better and loads faster than a long clip.", "- **Keep the clip short.** GIFs get large fast. Two to four seconds at 12 fps and 480 pixels wide is a good starting point."],
    ],
    "how-to-merge-multiple-videos-into-one-online": [
        ["3. Drag to reorder them into the sequence you want in the final video.\n4. Preview the order before exporting.", "3. Use the arrows to put them in order.\n4. Merge them and play the result."],
        ["- **Keep similar resolutions and orientations** across clips where possible, so the merged video doesn't look inconsistent between sections.", "- **Put the right clip first.** The first clip sets the frame size for the whole video. Clips with a different shape get black bars, so start with the orientation you want."],
        ["- **Double-check the order** in the preview before exporting — reordering afterward means merging again.", "- **Do a short test first** on a phone or older laptop. Merging re-encodes every clip, so long videos take time."],
        ["Upload the clips you want combined; the tool handles bringing them together into a single output file.", "Yes. MP4, MOV, MKV, AVI, WebM and 3GP clips can be mixed, and the result is one MP4."],
        ["You can combine as many clips as you need into one sequence.", "You can merge 5 clips at a time without an account, or 20 with a free account. For more, merge in groups and then join the results."],
    ],
    "how-to-merge-audio-files-online-free": [
        ["3. Drag to reorder them into the sequence you want.\n4. Preview the order before exporting.\n5. Download the merged audio file.", "3. Use the arrows to put them in order.\n4. Merge them and listen to the points where one file meets the next.\n5. Download the merged MP3."],
        ["- **Double-check the order** in the preview before exporting, since reordering afterward means merging again.", "- **Leave a short pause.** If speakers seem to interrupt each other at a join, keep half a second of silence at the end of each part."],
        ["Upload the clips you want combined; the tool handles bringing them together into a single output file.", "Yes. You can mix MP3, WAV, M4A, OGG, Opus (WhatsApp voice notes) and FLAC. The result is always an MP3."],
        ["You can combine as many audio files as you need into one sequence.", "You can merge 5 files at a time without an account, or 20 with a free account."],
    ],
    "how-to-generate-a-thumbnail-from-a-video-online": [
        ["It's exported as a standard still image file, ready to use directly or edit further with Filego's image tools.", "PNG, at the same resolution as the video. A 1080p video gives a 1920 × 1080 image."],
    ],
    "how-to-cut-an-mp3-file-online-free": [
        ["No — cutting only removes the parts outside your selection; the audio quality of the kept section stays the same.", "The selected part is saved as a new high-quality MP3, so there's no difference you're likely to hear."],
        ["- Creating a ringtone from a specific part of a song\n", "- Creating a ringtone from a specific part of a song (20–30 seconds works well)\n"],
    ],
    "how-to-convert-audio-files-online-free": [
        ["3. Choose the output format you need.", "3. Choose the output format: MP3, WAV, M4A, OGG or FLAC."],
        ["- **Check quality settings** if the destination format supports variable quality — higher settings mean better sound but a larger file.", "- **Don't convert MP3 to FLAC or WAV to improve it.** The file gets much bigger, but lost detail doesn't come back."],
    ],
    "how-to-compress-an-audio-file-online-free": [
        ["3. Choose a compression level and see the estimated output size.", "3. Choose a bitrate: 64, 96, 128 or 192 kbps."],
        ["## Tips for the best size-to-quality tradeoff\n", "## Which bitrate to choose\n\n| Bitrate | Good for | One hour is about |\n|---|---|---|\n| 64 kbps | Speech, lectures, voice notes | 29 MB |\n| 96 kbps | Podcasts with some music | 43 MB |\n| 128 kbps | Music on a phone | 58 MB |\n| 192 kbps | Music when quality matters | 86 MB |\n\nThe result is always an MP3.\n\n## Tips for the best size-to-quality tradeoff\n"],
        ["Compression reduces file size within roughly the same format; converting", "Compression lowers the bitrate to make the file smaller. Converting"],
    ],
    "how-to-record-voice-online-free": [
        ["**Can I trim the recording afterward?**", "**What file type do I get?**\nIt depends on your browser. Chrome and Edge save WebM, and Safari saves M4A. Use the [Audio Converter](/tools/audio-tools/audio-converter) if you need an MP3.\n\n**Can I trim the recording afterward?**"],
    ],
    "how-to-increase-volume-of-an-audio-file-online": [
        ["3. Increase the volume boost and preview the result.", "3. Set the boost, up to 400%. Start around 150% and listen to the result."],
    ],
    "how-to-generate-a-sha256-hash-online": [
        ["2. Type or paste the text you want to hash, or upload a file.", "2. Type or paste the text you want to hash."],
        ["Yes — upload the file directly and the tool generates its SHA256 hash.", "Not in this tool, which hashes text. Use the [File Checksum Generator](/tools/security-tools/file-checksum-generator) to get the SHA256 hash of a file."],
        ["Need a SHA256 hash for text or a file?", "Need a SHA256 hash for some text?"],
    ],
    "how-to-generate-an-md5-hash-online": [
        ["2. Type or paste text, or upload a file.", "2. Type or paste your text."],
        ["Yes — upload the file directly to generate its MD5 hash.", "Not in this tool, which hashes text. Use the [File Checksum Generator](/tools/security-tools/file-checksum-generator) to get the MD5 hash of a file."],
    ],
    "how-to-test-a-regular-expression-online": [
        ["Different programming languages sometimes have slightly different regex syntax or flags — double-check the flavor your language expects.", "This tester uses JavaScript's regex rules. Python, PHP, Java and others differ in places, such as named groups and lookbehind, so check the syntax for your language."],
    ],
    "how-to-generate-a-uuid-online": [
        ["2. A random UUID is generated instantly.\n3. Copy it, or generate another if you need more than one.", "2. Choose how many you need, from 1 to 100.\n3. Pick upper or lower case, with or without hyphens.\n4. Copy the result."],
        ["Generate as many as you need, one at a time, copying each as you go.", "Yes, up to 100 at once."],
        ["That makes it a safe default for database record IDs, API keys, session tokens, and anywhere else", "That makes it a safe default for database record IDs, file names, request IDs, and anywhere else"],
    ],
    "how-to-beautify-code-online-free": [
        ["It handles common web and general-purpose languages well; highly specialized or unusual syntax may format less predictably.", "No. It supports JavaScript, TypeScript, HTML, CSS and JSON."],
        ["this tool is for general-purpose code.", "this tool is for web code."],
    ],
    "how-to-convert-heic-to-jpg-online-free": [
        ["This tool is focused on JPG output, the most broadly compatible choice for photos. For a format with transparency support, see [PNG to JPG](/tools/image-tools/png-to-jpg) and related converters for other combinations.", "This tool saves JPG only. If you need PNG, convert to JPG first and then use [JPG to PNG](/tools/image-tools/jpg-to-png)."],
    ],
    "how-to-edit-photos-with-ai-remove-objects-change-background": [
        ["- Need a transparent PNG cut-out? Use the free [Background Remover](/tools/image-tools/background-remover), which runs in your browser.", "- Need a transparent PNG cut-out? This tool replaces backgrounds with a new one. For a transparent file, use an image editor."],
    ],
}
