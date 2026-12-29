title: How to Compress an Image to Under 100 KB for Online Forms
seoTitle: Compress Image to Under 100KB, 50KB or 20KB Free
seoDescription: Get a photo or signature under 100 KB, 50 KB or 20 KB for an online form. Set the pixel size first, save as JPG and keep it readable.
excerpt: Get a photo, signature or scan under a strict form limit, in the right pixel size and format, without making it unreadable.
---
Exam, admission, job and bank forms often have strict upload rules: a photo under 100 KB, a signature under 20 KB, a certain width and height, JPG only. If one rule is broken, the upload fails.

Do the steps in this order and it usually works the first time.

## 1. Read the rules on the form

Write down four things: the maximum size in KB, the **minimum** size if there is one, the width and height in pixels, and the file type. Rules differ between forms and change from year to year, so use the current notice, not an old blog post or video.

## 2. Crop and resize first

1. Crop the photo with the [Image Cropper](/tools/image-tools/image-cropper). Keep only the face and shoulders, or the signature without extra white paper.
2. Set the exact width and height with the [Image Resizer](/tools/image-tools/image-resizer).

This step does most of the work. A 4000-pixel photo forced under 100 KB looks terrible. The same photo at 400 pixels wide may be under 100 KB already.

## 3. Compress to the limit

1. Open the [Bulk Image Compressor](/bulk-image-compressor) and add the image.
2. Choose **20 KB**, **50 KB** or **100 KB**, or type a custom size.
3. **Change the output format to JPG.** Size targets switch to WebP, which many forms reject.
4. Compress, check the new size, and download.

Your photo and signature stay on your device while this happens.

## If the form still rejects it

| Message | Likely reason | Fix |
|---|---|---|
| File too large | The target couldn't be reached, so you got the original back | Make the width and height smaller, then compress again |
| File too small | The form has a minimum size | Use a slightly higher target |
| Invalid format | The file is WebP, PNG or HEIC | Save as JPG. For iPhone photos, use [HEIC to JPG](/tools/image-tools/heic-to-jpg) |
| Invalid dimensions | Width and height don't match | Enter the exact pixels in the [Image Resizer](/tools/image-tools/image-resizer) |

## Tips for a clear result

- Take the photo in daylight against a plain wall. Busy backgrounds need more KB.
- Sign with a dark pen on white, unlined paper, and photograph it from directly above.
- Aim a little under the limit, such as 95 KB for 100 KB.
- Always start again from the original photo, not from a compressed copy.

## Common questions

**The form wants a PDF under 100 KB. What do I do?**
That's a different tool. See [how to compress a PDF to 100 KB](/blog/how-to-compress-pdf-to-100kb-or-any-target-size).

**Can I do this on my phone?**
Yes. All three tools work in a mobile browser.

**Can I prepare several photos together?**
Yes. Add them all and the same limit is applied to each one.
