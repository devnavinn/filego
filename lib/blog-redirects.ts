/**
 * Blog posts merged into a stronger post on the same topic: old slug -> slug to keep.
 *
 * next.config.ts redirects the old addresses, and prisma/cleanup-blog.ts unpublishes
 * the old posts. Deploy the redirects before running the script, so no address 404s.
 */
export const MERGED_BLOG_POSTS: Record<string, string> = {
    // PDF
    "how-to-merge-pdf-files-online-free": "merge-pdf-files-online-free",
    "how-to-merge-pdf-files-online-without-losing-document-order": "merge-pdf-files-online-free",
    "how-to-convert-word-to-pdf-free": "how-to-convert-word-to-pdf-online-free-docx-to-pdf-converter",
    "why-word-to-pdf-is-essential-before-sharing-final-documents": "how-to-convert-word-to-pdf-online-free-docx-to-pdf-converter",
    "how-to-convert-pdf-to-word-free": "convert-pdf-to-word-online-without-losing-formatting",
    "when-to-convert-pdf-to-word-for-easier-editing": "convert-pdf-to-word-online-without-losing-formatting",
    "how-to-unlock-a-password-protected-pdf-online": "how-to-unlock-pdf-free-remove-pdf-password-online",
    "when-to-use-pdf-unlock-for-accessible-documents": "how-to-unlock-pdf-free-remove-pdf-password-online",
    "how-to-fix-sideways-or-upside-down-pdf-pages-online": "how-to-rotate-pdf-pages",
    "how-to-combine-jpg-images-into-one-pdf-document": "how-to-convert-jpg-to-pdf-free",
    "how-to-extract-specific-pages-from-a-pdf-online": "how-to-extract-pages-from-a-pdf-online",
    "how-to-extract-specific-pages-from-a-pdf-without-recreating-it": "how-to-extract-pages-from-a-pdf-online",
    "how-to-reduce-pdf-file-size-without-making-it-unusable": "how-to-compress-a-pdf-online-free",
    "how-watermarking-helps-protect-pdfs-shared-online": "how-to-add-watermark-to-pdf",
    "how-to-add-page-numbers-to-pdfs-for-better-navigation": "how-to-add-page-numbers-to-a-pdf-online",
    "why-you-should-password-protect-sensitive-pdf-files": "how-to-password-protect-a-pdf-online",
    "how-to-turn-pdf-pages-into-jpg-images-for-quick-sharing": "how-to-convert-pdf-to-jpg-free",

    // Images
    "how-to-compress-images-online-without-losing-quality": "how-to-compress-images-online-for-free-without-losing-quality",
    "how-to-compress-images-online-without-making-them-look-bad": "how-to-compress-images-online-for-free-without-losing-quality",
    "how-to-bulk-compress-images-without-losing-quality": "bulk-image-compressor-compress-multiple-images-at-once-online",
    "how-to-compress-images-to-under-200-kb-bulk-image-compressor-online": "bulk-image-compressor-compress-images-under-100kb-200kb-300kb-or-custom-size",
    "how-to-compress-images-to-under-300-kb-or-500-kb-bulk-image-compressor": "bulk-image-compressor-compress-images-under-100kb-200kb-300kb-or-custom-size",
    "how-to-resize-an-image-online-for-websites-social-media-and-documents": "how-to-resize-an-image-online-free",
    "how-to-add-a-watermark-to-an-image-online-for-branding-and-protection": "how-to-add-watermark-to-images-online",
    "how-to-crop-images-online-without-ruining-the-composition": "how-to-crop-an-image-online-free",
    "how-to-convert-png-to-jpg-for-smaller-image-files": "how-to-convert-png-to-jpg-online-free",
    "how-to-convert-jpg-to-png-online-and-when-it-makes-sense": "how-to-convert-jpg-to-png-online-free",
    "how-to-upscale-an-image-online-with-ai-for-better-detail": "how-to-upscale-an-image-with-ai-online",

    // Documents, developer, video
    "how-to-compare-two-text-files-and-spot-differences-online": "how-to-compare-two-text-files-online-free",
    "how-to-convert-a-web-page-into-clean-markdown": "how-to-convert-a-website-to-markdown-online",
    "how-to-extract-audio-from-a-video-online": "how-to-convert-video-to-mp3-online-free",

    // Archives: six near-identical posts became one guide
    "how-to-convert-zip-to-tar": "convert-zip-tar-and-7z-files",
    "how-to-convert-tar-to-zip": "convert-zip-tar-and-7z-files",
    "how-to-convert-zip-to-7z": "convert-zip-tar-and-7z-files",
    "how-to-convert-7z-to-zip": "convert-zip-tar-and-7z-files",
    "how-to-convert-tar-to-7z": "convert-zip-tar-and-7z-files",
    "how-to-convert-7z-to-tar": "convert-zip-tar-and-7z-files",
}

/**
 * Posts about the Background Remover, which doesn't work yet. The redirect is
 * temporary: when the tool works, remove an entry and publish its post again.
 */
export const PAUSED_BLOG_POSTS: Record<string, string> = {
    "remove-image-background-online-free-instant-accurate-ai-background-remover": "how-to-edit-photos-with-ai-remove-objects-change-background",
    "how-to-remove-image-background-online-free": "how-to-edit-photos-with-ai-remove-objects-change-background",
    "how-to-remove-a-background-from-an-image-online": "how-to-edit-photos-with-ai-remove-objects-change-background",
}
