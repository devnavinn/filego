import type { ToolContent } from "./types"

export const imageToolsContent: Record<string, ToolContent> = {
    "image-resizer": {
        processing: "browser",
        intro: [
            "Image Resizer changes an image's width and height in pixels. Use it to meet exact upload requirements, such as a 200 × 230 photo for an exam form, a 1080 × 1080 Instagram post or a 1200-pixel-wide product shot, or to shrink a large phone photo before sharing it.",
            "The aspect ratio is locked by default, so the picture doesn't get stretched. You can unlock it if you need exact dimensions.",
        ],
        howToTitle: "How to resize an image",
        steps: [
            "Drop in a PNG, JPG or WebP image.",
            "Type the width or height in pixels. With the lock on, the other side updates automatically. Or tap a preset: 25%, 50%, 75% or 100%.",
            "Check the result preview and its file size.",
            "Click Download image. The output keeps the original format.",
        ],
        tips: [
            "If a form asks for a size in KB as well as pixels, use the Exam Photo & Signature Resizer. It sets both in one step.",
            "Making a small image bigger won't add detail. For enlarging, the Image Upscaler sharpens edges for a better result.",
            "Turning the aspect lock off and forcing a different shape will stretch the picture. To change the shape without distortion, use the Image Cropper instead.",
        ],
        faqs: [
            {
                q: "How do I resize a photo for a government or exam form?",
                a: "Use the Exam Photo & Signature Resizer. It has ready-made sizes for common exams, and a custom option for exact pixels and KB without stretching your photo.",
            },
            {
                q: "Does resizing reduce quality?",
                a: "Making an image smaller keeps it sharp. Making it larger than the original spreads the same pixels over more space, so it can look soft.",
            },
            {
                q: "Is my image uploaded?",
                a: "No. Resizing happens in your browser using the canvas API.",
            },
        ],
    },

    "image-cropper": {
        processing: "browser",
        intro: [
            "Image Cropper cuts an image down to the part you want. Drag the crop box freely, or lock it to a common ratio: 1:1 for profile pictures and Instagram, 4:3 or 3:4 for photos and passport-style shots, and 16:9 for YouTube thumbnails and banners.",
        ],
        howToTitle: "How to crop an image",
        steps: [
            "Drop in a PNG, JPG or WebP image.",
            "Pick an aspect ratio (Free, 1:1, 4:3, 3:4 or 16:9).",
            "Drag and resize the crop box over the area you want to keep.",
            "Check the result and click Download image.",
        ],
        tips: [
            "Crop first, then resize. Cropping sets the shape, and resizing then sets the exact pixel size without distortion.",
            "For document photos, crop tight to the page edges before converting them to PDF. It makes the PDF look much cleaner.",
        ],
        faqs: [
            {
                q: "Can I crop to a square for a profile picture?",
                a: "Yes. Choose 1:1 and the crop box stays square while you move and resize it.",
            },
            {
                q: "Does cropping lower the quality?",
                a: "Cropping keeps the pixels inside the box at their original resolution. JPG and WebP are re-saved at high quality (92%), and PNG stays lossless.",
            },
            {
                q: "Is my image uploaded?",
                a: "No. Cropping is done in your browser.",
            },
        ],
    },

    "exam-photo-signature-resizer": {
        processing: "browser",
        intro: [
            "Online exam forms often reject a photo or signature because the file is a few KB too big, too small or the wrong shape. This tool sets the pixels, the KB range and the JPG format together, so you don't have to resize, crop and compress in three different places.",
            "There are ready-made sizes for SSC, bank exams, NEET UG, JEE Main, UPSC and Railway (RRB). If your form isn't listed, choose Custom size and type the numbers from its instructions.",
        ],
        howToTitle: "How to resize a photo and signature for an exam form",
        steps: [
            "Choose your exam, then the file you need, such as photo or signature.",
            "Compare the size shown with the instructions on your form. Use Custom size if they differ.",
            "Add your picture. Drag it into position, and zoom or rotate it if needed.",
            "For a signature photographed on paper, turn on Make the paper white.",
            "Check the result and download the JPG.",
        ],
        tips: [
            "Sign with a dark pen on plain white paper, and take the picture from straight above in daylight. Crop close, so the signature fills most of the frame.",
            "SSC no longer asks for a photo file. The 2026 CGL notice says the form takes your photo live with the camera, so you only prepare the signature.",
            "Need a white background? Use the Background Remover first, choose white, then bring that photo here.",
            "The SSC and bank sizes come from official documents linked in the tool. The others come from exam guides, so check them against your notice.",
        ],
        faqs: [
            {
                q: "What is the signature size for SSC CGL 2026?",
                a: "The notice asks for a JPG of 10 to 20 KB, about 6.0 cm wide and 2.0 cm high. A later page of the same notice says 4.0 cm x 2.0 cm, so follow what the form shows. SSC doesn't give a size in pixels; we use 472 x 157, which is 6 cm x 2 cm at 200 DPI.",
            },
            {
                q: "What photo and signature size do bank exam forms use?",
                a: "Commonly 200 x 230 pixels and 20 to 50 KB for the photo, and 140 x 60 pixels and 10 to 20 KB for the signature. Many forms also ask for a 240 x 240 thumb impression and an 800 x 400 handwritten declaration.",
            },
            {
                q: "How can the file reach the minimum KB if my signature is tiny?",
                a: "The tool saves at the highest quality first. If the file is still too small, it adds blank data inside the JPG. The picture doesn't change, and the file still opens normally.",
            },
            {
                q: "Will the form definitely accept my file?",
                a: "We can't promise that. The tool gets the pixels, KB and format right, but exam bodies also check that the face or signature is clear, and they can change their rules. Always read the latest notice.",
            },
        ],
    },

    "photo-signature-joiner": {
        processing: "browser",
        intro: [
            "Some application forms have only one upload box and want your photo and signature together in a single image. This tool joins them for you, with the signature below the photo or beside it, and saves one JPG inside the KB limit you set.",
            "You position each picture separately, so you don't need to line them up in Paint or a photo editor first. If your form has two upload boxes, use the Exam Photo & Signature Resizer instead.",
        ],
        howToTitle: "How to join a photo and signature in one image",
        steps: [
            "Choose whether the signature goes below the photo or beside it.",
            "Type the width, height and KB limits from your form. If it doesn't give any, keep ours.",
            "Add your photo, then drag and zoom until your face fills the frame.",
            "Add your signature, and turn on Make the paper white if the paper looks grey.",
            "Use Signature space to give the signature more or less room, then download the JPG.",
        ],
        tips: [
            "The width and height are for the whole joined image, not for each part.",
            "Below is the more common layout. Use Beside only if your form shows it that way.",
            "Joining two pictures leaves fewer KB for each one. If your face looks blurred at a low limit, reduce the pixels a little.",
            "Upload the joined image only where the form asks for one. A form with separate boxes may reject it.",
        ],
        faqs: [
            {
                q: "What size should the joined image be?",
                a: "Use the size in your form's instructions. There's no single standard. We start at 350 x 570 pixels, which leaves room for a passport-shaped photo with a signature below it.",
            },
            {
                q: "Can I add my name and the date under the photo?",
                a: "Not with this tool yet. If your form needs them, write your name and the date on the same paper as your signature, if the instructions allow it.",
            },
            {
                q: "Can I get a PDF instead of a JPG?",
                a: "Download the JPG here, then open it in the JPG to PDF tool.",
            },
            {
                q: "Are my photo and signature uploaded?",
                a: "No. Both are joined in your browser and stay on your device.",
            },
        ],
    },

    "background-remover": {
        processing: "browser",
        intro: [
            "Background Remover finds the main subject of a photo and cuts it out. Download it as a transparent PNG, or put white or any other colour behind it for product listings, ID photos and profile pictures.",
            "The AI model runs inside your browser, so your photo is never uploaded. The first time you use it, your browser downloads the model. After that it is normally kept on your device, so later photos start faster.",
        ],
        howToTitle: "How to remove the background from a photo",
        steps: [
            "Add a PNG, JPG or WebP photo.",
            "Choose Standard for people or when you're on a phone, or Detailed for products and objects on a computer.",
            "Select Remove background and wait. It usually takes several seconds on a computer and longer on a phone.",
            "Keep the transparent background, pick one of the ready-made colours, or choose your own.",
            "Download the PNG or JPG.",
        ],
        tips: [
            "Photos with one clear subject, good light and a plain background give the cleanest edges.",
            "If part of the subject is missing or some background is left, try the other mode or crop closer first.",
            "Loose hair, fur, glass and thin straps are the hardest parts. Zoom in on the edges before you use the result.",
            "The first download is about 60 MB for Standard and 115 MB for Detailed, so use Wi-Fi if your data is limited.",
        ],
        faqs: [
            {
                q: "Is my photo uploaded?",
                a: "No. Your browser downloads the AI model, then does all the work on your device.",
            },
            {
                q: "Why does it say it couldn't find a subject?",
                a: "Busy or dark photos with several people or objects can confuse the model. Try the other mode, or crop the photo so the subject fills most of it.",
            },
            {
                q: "Why does Detailed fail on my phone?",
                a: "Detailed needs around 2 GB of free memory, which most phone browsers don't allow. Use Standard on phones.",
            },
            {
                q: "Does it make the photo smaller?",
                a: "No, the cut-out has the same width and height as your photo. Only photos above about 16 megapixels are scaled down, because some browsers can't handle larger ones.",
            },
        ],
    },

    "png-to-jpg": {
        processing: "browser",
        intro: [
            "PNG to JPG converts PNG images to JPG, which is usually much smaller for photos and is accepted almost everywhere. That matters when a website or form rejects PNG, or when a PNG screenshot is several megabytes.",
            "JPG doesn't support transparency, so transparent areas are filled with a background colour you choose (white by default).",
        ],
        howToTitle: "How to convert PNG to JPG",
        steps: [
            "Add your PNG image.",
            "Choose the background colour for transparent areas.",
            "Set the quality. 90% is a good default.",
            "Convert and download the JPG.",
        ],
        tips: [
            "For logos and graphics with sharp edges or few colours, PNG often looks cleaner. JPG suits photos best.",
            "Lowering quality to 75–85% usually cuts the size a lot with little visible change.",
        ],
        faqs: [
            {
                q: "What happens to the transparent background?",
                a: "JPG can't store transparency, so those areas are filled with the background colour you pick.",
            },
            {
                q: "Will my image be uploaded?",
                a: "No. The conversion runs in your browser.",
            },
        ],
    },

    "jpg-to-png": {
        processing: "browser",
        intro: [
            "JPG to PNG converts JPG or JPEG images to PNG. PNG is lossless, so repeated edits and saves won't add new compression artefacts, and some design tools and websites require it.",
            "Converting doesn't make an existing JPG sharper or add transparency. It stores the image exactly as it is, without further loss.",
        ],
        howToTitle: "How to convert JPG to PNG",
        steps: [
            "Add your JPG or JPEG image.",
            "Convert it.",
            "Download the PNG.",
        ],
        tips: [
            "PNG files of photos are often 2–5× larger than the JPG. That's normal for lossless images.",
            "For a transparent background, you need to remove the background in an image editor. Changing the format alone won't do it.",
        ],
        faqs: [
            {
                q: "Does converting JPG to PNG improve quality?",
                a: "No. It keeps the current quality and prevents further loss, but it can't restore detail that JPG compression already removed.",
            },
            {
                q: "Why is the PNG bigger than my JPG?",
                a: "PNG is lossless, so it stores every pixel exactly, while JPG throws away detail to save space.",
            },
        ],
    },

    "webp-to-jpg": {
        processing: "browser",
        intro: [
            "WEBP to JPG converts WebP images, the format many websites now serve, into JPG, which opens in every app, editor and upload form. It's useful when an image saved from the web won't open, or a portal rejects .webp.",
        ],
        howToTitle: "How to convert WebP to JPG",
        steps: [
            "Add your WebP image.",
            "Choose the JPG quality and, if the image has transparency, a background colour.",
            "Convert and download the JPG.",
        ],
        tips: [
            "Animated WebP files are converted using their first frame.",
            "Respect copyright when you save images from websites.",
        ],
        faqs: [
            {
                q: "Why can't I open WebP files?",
                a: "Some older apps and many upload forms don't support WebP yet. Converting to JPG fixes that.",
            },
            {
                q: "Is my image uploaded?",
                a: "No. The conversion runs in your browser.",
            },
        ],
    },

    "webp-to-png": {
        processing: "browser",
        intro: [
            "WEBP to PNG converts WebP images to lossless PNG and keeps any transparency. Choose this over JPG when the image is a logo, icon, sticker or screenshot, or when you need a transparent background.",
        ],
        howToTitle: "How to convert WebP to PNG",
        steps: [
            "Add your WebP image.",
            "Convert it.",
            "Download the PNG.",
        ],
        tips: [
            "Transparent areas stay transparent in the PNG.",
            "For photos where file size matters, WebP to JPG gives a smaller file.",
        ],
        faqs: [
            {
                q: "Does WebP to PNG keep transparency?",
                a: "Yes. PNG supports transparency, so transparent pixels are preserved.",
            },
            {
                q: "Is my image uploaded?",
                a: "No. The conversion runs in your browser.",
            },
        ],
    },

    "heic-to-jpg": {
        processing: "browser",
        intro: [
            "HEIC to JPG converts iPhone and iPad photos (HEIC or HEIF) into standard JPG files that open on Windows, Android and every website. iPhones save photos as HEIC by default, and many forms and older PCs can't read them.",
            "You can convert many photos at once and download them together as a ZIP.",
        ],
        howToTitle: "How to convert HEIC to JPG",
        steps: [
            "Upload or drag in one or more .heic or .heif photos.",
            "Set the JPG quality. The default of 90% looks identical to the original for most photos.",
            "Convert, then download each JPG or all of them as a ZIP.",
        ],
        tips: [
            "To stop your iPhone saving HEIC in the first place, go to Settings → Camera → Formats → Most Compatible.",
            "Live Photos and burst shots are converted as a single still image.",
            "Converting HEIC can be slow on older phones. A laptop is faster for big batches.",
        ],
        faqs: [
            {
                q: "Can I convert several HEIC photos at once?",
                a: "Yes. Select multiple files and download the results individually or together as a ZIP.",
            },
            {
                q: "Are my photos uploaded?",
                a: "No. Photos are decoded and converted in your browser, which keeps personal pictures private.",
            },
            {
                q: "Will the JPG be lower quality?",
                a: "At 90% quality the difference isn't visible in normal viewing. Use 100% if you plan to edit the photo heavily.",
            },
        ],
    },

    "svg-to-png": {
        processing: "browser",
        intro: [
            "SVG to PNG turns vector graphics, such as logos, icons and illustrations, into PNG images at the size you choose. Use it when an app, document or social platform doesn't accept SVG.",
            "Because SVG is a vector format, you can export at up to 400% of its original size without blurry edges.",
        ],
        howToTitle: "How to convert SVG to PNG",
        steps: [
            "Add your .svg file.",
            "Set the scale (25% to 400%) to get the pixel size you need.",
            "Convert and download the PNG. Transparent backgrounds stay transparent.",
        ],
        tips: [
            "For app icons or high-DPI screens, export at 200% or more.",
            "SVGs that load external fonts or images may render with fallbacks. Convert text to outlines in your design tool first for an exact match.",
        ],
        faqs: [
            {
                q: "Does SVG to PNG keep the transparent background?",
                a: "Yes. Transparent areas in the SVG stay transparent in the PNG.",
            },
            {
                q: "How do I get a high-resolution PNG?",
                a: "Increase the scale before converting. Vectors stay sharp at any size.",
            },
        ],
    },

    "image-watermark": {
        processing: "browser",
        intro: [
            "Image Watermark adds a text watermark, such as your name, shop name or website, to a photo, with a live preview. Photographers, sellers and creators use it to discourage reposting without credit.",
            "You set the text, position (any corner or centre), colour, size and opacity.",
        ],
        howToTitle: "How to watermark an image",
        steps: [
            "Drop in a PNG, JPG or WebP image.",
            "Type your watermark text.",
            "Choose the position, colour, size and opacity, and check the live preview.",
            "Click Download image.",
        ],
        tips: [
            "A corner watermark is less intrusive. A centred one is harder to crop out.",
            "White text at about 60–70% opacity works on most photos. Switch to dark text for bright, white-background product shots.",
        ],
        faqs: [
            {
                q: "Can I add a logo instead of text?",
                a: "This tool adds text watermarks. For a logo, place it with an image editor or use Edit PDF for documents.",
            },
            {
                q: "Is my image uploaded?",
                a: "No. The watermark is drawn in your browser.",
            },
        ],
    },

    "image-upscaler-ai": {
        processing: "browser",
        intro: [
            "Image Upscaler enlarges an image 2× or 4× using high-quality resampling, with optional edge sharpening. It's useful for small logos, product photos and old pictures that look tiny on modern screens.",
            "Upscaling makes the image bigger and crisper at the edges, but it can't invent detail that wasn't captured. Very blurry or heavily compressed photos will still look soft.",
        ],
        howToTitle: "How to upscale an image",
        steps: [
            "Add a PNG or JPG image up to 2000 px on its longest side.",
            "Choose the scale: 2× or 4×.",
            "Leave edge sharpening on for crisper results, or turn it off for a softer look.",
            "Check the result and click Download image.",
        ],
        tips: [
            "2× gives the most natural result. 4× is best for small graphics and icons.",
            "Clean up the image first (crop, then convert to PNG) so the sharpening doesn't exaggerate compression artefacts.",
        ],
        faqs: [
            {
                q: "What's the largest image I can upscale?",
                a: "Images up to 2000 px on the longest side, so a 4× result can be up to 8000 px wide.",
            },
            {
                q: "Is my image uploaded?",
                a: "No. Upscaling runs in your browser.",
            },
        ],
    },

    "image-metadata-viewer": {
        processing: "browser",
        intro: [
            "Image Metadata Viewer shows the hidden information stored inside a photo: EXIF camera data (phone model, lens, exposure, date taken), GPS location, and IPTC or XMP fields added by editing apps.",
            "It's a good check before you post a photo publicly. Many phone photos contain the exact location where they were taken.",
        ],
        howToTitle: "How to view image metadata",
        steps: [
            "Upload a JPG, PNG, WebP or HEIC image.",
            "See the file type, size and dimensions, plus every metadata field found.",
            "If the photo has GPS coordinates, open them in Google Maps from the link.",
            "Use Copy JSON to save the full metadata.",
        ],
        tips: [
            "WhatsApp, Instagram and most social apps strip metadata when you upload, but email attachments and cloud links usually keep it.",
            "To remove metadata, re-save the photo: resizing, cropping or converting it in Filego creates a new file without EXIF.",
        ],
        faqs: [
            {
                q: "Can someone find my location from a photo?",
                a: "If location services were on when it was taken, the GPS coordinates are often stored in the file. This tool shows you whether they are.",
            },
            {
                q: "Why does it say no metadata was found?",
                a: "Screenshots, downloaded images and photos sent through messaging apps usually have their metadata removed.",
            },
            {
                q: "Is my photo uploaded?",
                a: "No. Metadata is read in your browser.",
            },
        ],
    },
}
