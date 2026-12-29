title: How to Make a PNG Smaller Without Ruining It
seoTitle: How to Compress PNG Files (and When to Use WebP)
seoDescription: PNG has no quality slider, so it shrinks differently. Learn when to resize, reduce colours or switch to WebP, and how to keep transparency.
excerpt: PNG files don't have a quality slider, so they need a different approach. Here are the methods that work and when to use each.
---
PNG keeps every pixel exactly. That's why text and logos look crisp, and why the files get big. It also means there's no quality slider: you can't save a PNG "at 80%" the way you can with a JPG.

To make one smaller, you have four real options.

## 1. Convert it to WebP

For websites and apps this is usually the best answer. WebP supports transparency like PNG does, and files are normally much smaller.

1. Open [Image Squoosh](/image-squoosh) for one image, or the [Bulk Image Compressor](/bulk-image-compressor) for several.
2. Choose WebP.
3. Compare the result with the original, especially around text and edges.
4. Download it.

Keep the PNG as your master copy for editing.

## 2. Resize it

Screenshots from modern phones and laptops are often two or three times larger than they're displayed. Halving the width and height leaves a quarter of the pixels. Use the [Image Resizer](/tools/image-tools/image-resizer), and check that small text is still readable.

## 3. Convert photos to JPG

If the PNG is a photograph with no transparent areas, it shouldn't be a PNG. [PNG to JPG](/tools/image-tools/png-to-jpg) will usually make it several times smaller. Don't do this with screenshots of text, which get fuzzy edges.

## 4. Reduce the number of colours

If the file must stay a PNG, for example for an app store or a printer, reduce its colours. A simple logo may need fewer than 64, but the file might allow for millions. This is called PNG-8 or indexed colour.

Filego doesn't do this. Photoshop and GIMP can, and `pngquant` is a well-known free command-line tool. To shrink a PNG without changing a single pixel, `oxipng` is a good choice, though the saving is smaller.

## Which method should you use?

| Your PNG | Do this |
|---|---|
| Logo or icon for a website | WebP, or SVG if you have it |
| Screenshot for a blog post | Resize, then WebP |
| Photo saved as PNG | JPG or WebP |
| File that must stay PNG | Fewer colours, or `oxipng` |

## Common questions

**Why did my PNG not get smaller when I re-saved it as PNG?**
Saving again stores the same pixels, so the size stays similar and can even grow. Change the dimensions, colours or format instead.

**Will I lose the transparent background?**
Not with WebP or PNG. JPG can't store transparency and fills it with a colour.

**Does compressing change the width and height?**
No. Only resizing does that.
