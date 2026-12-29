title: Image Squoosh: How to Shrink One Image and Compare the Result
seoTitle: Image Squoosh: Compress an Image & Compare Quality
seoDescription: Use Image Squoosh to compress one image with a before and after view. What the format, quality and effort settings do, and good starting values.
excerpt: What the format, quality, effort and resize settings in an image squoosher do, and good starting values for each kind of image.
---
"Squooshing" an image means making the file smaller while watching what happens to it. The word comes from Squoosh, a free open-source image app made by the Google Chrome team. Filego's [Image Squoosh](/image-squoosh) is a separate tool that works in a similar way: one image, a few settings, and a before and after view.

It's the right choice for an image that matters, such as a homepage banner. For a whole folder, use the [Bulk Image Compressor](/bulk-image-compressor).

## How to squoosh an image

1. Open [Image Squoosh](/image-squoosh) and add an image.
2. If it's larger than you need, turn on resize and set the width.
3. Pick a format.
4. Lower the quality until you can see a difference, then go back up a little.
5. Download the result.

The work happens in your browser, so the image isn't uploaded.

## What each setting does

**Format** decides how the image is stored.

- **WebP:** a good default for websites
- **AVIF:** often smaller still, but slower to create and not supported by some older apps
- **JPEG:** best when you don't know where the image will be opened
- **PNG:** keeps every pixel, so the quality setting is turned off

**Quality** decides how much detail is thrown away. It isn't a percentage of the original, and 75 in WebP isn't the same as 75 in JPEG. Trust your eyes more than the number.

**Effort** is for WebP and AVIF. Higher effort takes longer and looks for a smaller file.

**Resize** changes the number of pixels. For large photos it saves more than any other setting.

## Good starting values

| Image | Format | Quality | Width |
|---|---|---|---|
| Website banner | WebP | 75–80 | 1600–2000 px |
| Photo in an article | WebP | 75 | 1200 px |
| Screenshot with text | WebP | 85–90 | Original |
| Photo for email or a form | JPEG | 80 | 1200 px |

## Where to look for damage

Compare these areas at full size:

- faces and hair
- small text and thin lines
- skies and plain walls, where bands or blocks appear first
- strong edges, such as a dark object on white

If they look right, the rest will too.

## Common questions

**Is this Google's Squoosh?**
No. It's Filego's own tool, and it isn't connected with Google.

**Why is my new file bigger than the original?**
The original was already compressed well, or you chose PNG for a photo. Lower the quality or choose WebP.

**Can I set an exact size in KB?**
Use the bulk tool for that. See [compressing images to a custom size](/blog/bulk-image-compressor-compress-images-under-100kb-200kb-300kb-or-custom-size).
