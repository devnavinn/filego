import type { ExamToolSetup } from "@/lib/exam-photo"
import type { ToolContent } from "@/lib/tool-content/types"

export type ExamPhotoPage = {
    slug: string
    /** Short name for cards and the breadcrumb. */
    name: string
    heading: string
    /** One or two sentences under the heading that answer the search directly. */
    lead: string
    cardDescription: string
    seoTitle: string
    seoDescription: string
    setup: ExamToolSetup
    content: ToolContent
    /** Official documents the numbers were read from. */
    sources: { label: string; url: string }[]
    guide?: { label: string; href: string }
}

export const EXAM_RESIZER_PATH = "/tools/image-tools/exam-photo-signature-resizer"

const SSC_NOTICE = {
    label: "SSC CGL 2026 notice (PDF)",
    url: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf",
}
const PSB_GUIDELINES = {
    label: "Punjab & Sind Bank apprentice scanning guidelines, 2024 (PDF)",
    url: "https://punjabandsind.bank.in/system/uploads/document/2150_2024101518104187881.pdf",
}
const IPPB_GUIDELINES = {
    label: "India Post Payments Bank application guidelines, 2025 (PDF)",
    url: "https://ippbonline.bank.in/documents/20133/133019/1762777396948.pdf",
}

/**
 * Landing pages for one specific need each. Add a page only when its numbers come
 * from an official document and it has something of its own to say: pages that
 * differ only in a number get treated as spam.
 */
export const EXAM_PHOTO_PAGES: ExamPhotoPage[] = [
    {
        slug: "signature-resize-10kb-to-20kb",
        name: "Signature to 10–20 KB",
        heading: "Resize a Signature to 10–20 KB",
        lead: "Add a photo of your signature and get a JPG between 10 and 20 KB. If it comes out too small, the tool raises it to the minimum for you.",
        cardDescription: "Fix a signature file that is too big or too small for the form.",
        seoTitle: "Resize Signature to 10KB–20KB Online Free",
        seoDescription: "Turn a photo of your signature into a JPG between 10 and 20 KB. Fixes files that are too big or too small. Free, and it stays on your device.",
        setup: { examId: "custom", kind: "signature", custom: { width: 280, height: 120, minKb: 10, maxKb: 20 } },
        sources: [SSC_NOTICE, PSB_GUIDELINES],
        content: {
            processing: "browser",
            intro: [
                "A 10 to 20 KB signature is one of the most common requests on Indian application forms. It's also an awkward one, because a phone photo is hundreds of times too big, while a neatly cropped signature often drops below 10 KB. Normal compressors only solve the first problem.",
                "This page starts with 10 to 20 KB already set, at 280 x 120 pixels. If your form names its own width and height, type them in. If it only gives a KB range, you can leave ours.",
            ],
            howToTitle: "How to get a signature between 10 and 20 KB",
            steps: [
                "Sign on plain white paper and photograph it from straight above.",
                "Add the photo, then zoom in until the signature fills most of the frame.",
                "Turn on Make the paper white to remove shadows and grey paper.",
                "Change the width and height if your form asks for a certain size.",
                "Check that the result shows a size between 10 and 20 KB, then download it.",
            ],
            tips: [
                "Over 20 KB usually means too many pixels. A signature doesn't need to be wider than about 500 pixels.",
                "Below 10 KB is normal for a clean signature, because white paper takes almost no space. The tool saves at top quality first, then adds blank data inside the JPG if it still needs to grow.",
                "Making a tiny file bigger by enlarging the picture only makes it blurred. Start again from the original photo instead.",
                "Many forms reject signatures in capital letters, so sign the way you normally do.",
            ],
            faqs: [
                {
                    q: "Which exams ask for a 10 to 20 KB signature?",
                    a: "The SSC CGL 2026 notice does, and so do the bank recruitment guidelines linked on this page. Other exams differ. RRB and UPSC guides, for example, list larger files, so check your own notice.",
                },
                {
                    q: "Why does the form say my signature is too small when it looks fine?",
                    a: "The form is checking the file size, not how it looks. A clear signature can be only 4 KB. This tool raises it above 10 KB without changing the picture.",
                },
                {
                    q: "Is 20 KB counted as 20,000 or 20,480 bytes?",
                    a: "Sites use both. The tool keeps the file under 20,000 bytes and above 10,240 bytes, so it passes either way.",
                },
            ],
        },
    },
    {
        slug: "photo-resize-20kb-to-50kb",
        name: "Photo to 20–50 KB",
        heading: "Resize a Photo to 20–50 KB",
        lead: "Crop your passport photo to 200 x 230 pixels and save it as a JPG between 20 and 50 KB. You can change the pixels if your form is different.",
        cardDescription: "Crop a passport photo to 200 x 230 pixels and 20 to 50 KB.",
        seoTitle: "Resize Photo to 20KB–50KB Online Free (200 x 230)",
        seoDescription: "Crop a passport photo to 200 x 230 pixels and save it as a JPG between 20 and 50 KB for online forms. Free, and your photo stays on your device.",
        setup: { examId: "custom", kind: "photo", custom: { width: 200, height: 230, minKb: 20, maxKb: 50 } },
        sources: [PSB_GUIDELINES, IPPB_GUIDELINES],
        content: {
            processing: "browser",
            intro: [
                "Bank recruitment forms commonly ask for a passport-style photo of 200 x 230 pixels, between 20 and 50 KB. That is a very small picture, so the crop matters more than the camera: a face that fills the frame stays recognisable, while a half-body shot turns into a blur.",
                "This page opens with those numbers already set. You choose what part of the photo to keep, and the tool finds the best quality that fits under 50 KB.",
            ],
            howToTitle: "How to resize a photo to 20–50 KB",
            steps: [
                "Add a recent colour photo taken against a white or light background.",
                "Drag and zoom until your head and the top of your shoulders fill the frame.",
                "Change the pixels or KB if your form asks for something else.",
                "Look at the result at its real size and check that your eyes are clear.",
                "Download the JPG.",
            ],
            tips: [
                "Face a window or stand in the shade. Bright sun causes squinting and hard shadows, which bank guidelines warn about.",
                "Caps, hats and dark glasses aren't accepted in the guidelines linked here. Religious headwear is allowed if it doesn't cover your face.",
                "If the wall behind you is busy, use the Background Remover first, choose white, then add that photo here.",
                "Don't use a photo saved from WhatsApp if you have the original. It has already been compressed once.",
            ],
            faqs: [
                {
                    q: "Why does my photo look soft at 200 x 230 pixels?",
                    a: "That size has very few pixels, so some softness is normal. Crop closer to your face and start from the original photo. Raising the KB can't add detail that the pixels don't have.",
                },
                {
                    q: "How do I make a 15 KB photo at least 20 KB?",
                    a: "Add it here and the tool raises the file to the minimum. If you still have the original from your camera, use that instead, because it will look sharper.",
                },
                {
                    q: "Is 200 x 230 the same as 3.5 x 4.5 cm?",
                    a: "Not exactly, but bank guidelines list both together. 3.5 x 4.5 cm describes the printed photo, and 200 x 230 is the preferred pixel size for the upload.",
                },
                {
                    q: "Can I use this for SSC?",
                    a: "You don't need to for SSC CGL 2026. Its form takes your photo live with the camera, so you only prepare a signature.",
                },
            ],
        },
    },
    {
        slug: "ssc-signature-resizer",
        name: "SSC signature",
        heading: "SSC Signature Resizer",
        lead: "Make a 6 x 2 cm JPG signature of 10 to 20 KB, as asked for in the SSC CGL 2026 notice. SSC takes your photo live, so the signature is the only image you prepare.",
        cardDescription: "A 6 x 2 cm signature of 10 to 20 KB, from the official CGL notice.",
        seoTitle: "SSC Signature Resizer – 6 x 2 cm, 10 to 20 KB",
        seoDescription: "Resize your signature for SSC forms: JPG, 10 to 20 KB, about 6 x 2 cm, from the official CGL 2026 notice. Free, and it stays on your device.",
        setup: { examId: "ssc", kind: "signature" },
        sources: [SSC_NOTICE],
        guide: {
            label: "SSC signature and photo rules explained",
            href: "/blog/ssc-cgl-signature-size-and-photo-rules",
        },
        content: {
            processing: "browser",
            intro: [
                "SSC wants a wide, short signature, three times as wide as it is high. A signature photographed on a full page has the wrong shape, so shrinking the whole photo leaves a tiny mark on a white strip. The CGL 2026 notice calls these miniature signatures and says they will be rejected.",
                "This page opens with the SSC frame ready. Fill the frame with your signature and the tool takes care of the size, format and KB.",
            ],
            howToTitle: "How to resize a signature for SSC",
            steps: [
                "Sign on white paper, a little wider than you normally would, and photograph it.",
                "Add the photo and rotate it if it's sideways.",
                "Zoom in until the signature nearly touches the left and right edges.",
                "Turn on Make the paper white if the paper looks grey or yellow.",
                "Download the JPG and upload it in the signature section of the form.",
            ],
            tips: [
                "One later page of the CGL 2026 notice says 4 x 2 cm instead of 6 x 2 cm. If your form shows that, choose Custom size and enter 315 x 157 pixels, 10 to 20 KB.",
                "The notice doesn't give pixels. We use 472 x 157, which is 6 x 2 cm at 200 dots per inch.",
                "Zoom in on the result. If the strokes look fuzzy, take the photo again instead of resizing it again.",
            ],
            faqs: [
                {
                    q: "Do I need to resize a photo for SSC?",
                    a: "Not for CGL 2026. The form takes your photo with a webcam or phone. The notice says an application will be rejected if you take a picture of an existing photo.",
                },
                {
                    q: "Does this work for CHSL, MTS and GD?",
                    a: "The tool will make the same file, but we have only checked the CGL 2026 notice. Compare the size with the notice for your exam first.",
                },
                {
                    q: "Will Aadhaar authentication save me if the signature is wrong?",
                    a: "The CGL 2026 notice says those applications won't be rejected on photo or signature grounds. It's still safer to upload a clear one.",
                },
            ],
        },
    },
    {
        slug: "bank-exam-photo-signature-resizer",
        name: "Bank exam documents",
        heading: "Bank Exam Photo, Signature, Thumb & Declaration Resizer",
        lead: "Prepare all four images that bank recruitment forms ask for: photo, signature, left thumb impression and handwritten declaration, each at its own size.",
        cardDescription: "All four images: photo, signature, thumb impression and declaration.",
        seoTitle: "Bank Exam Photo, Signature & Declaration Resizer",
        seoDescription: "Resize the photo, signature, left thumb impression and handwritten declaration for bank exam forms, each at the right pixels and KB. Free.",
        setup: { examId: "bank", kind: "photo" },
        sources: [PSB_GUIDELINES, IPPB_GUIDELINES],
        content: {
            processing: "browser",
            intro: [
                "Bank forms usually need four separate images, and each has its own limits. The photo is 200 x 230 pixels and 20 to 50 KB. The signature is 140 x 60 pixels and 10 to 20 KB. The left thumb impression is 240 x 240 pixels and 20 to 50 KB. The handwritten declaration is 800 x 400 pixels and 50 to 100 KB.",
                "Those numbers appear in both bank documents linked on this page. IBPS and SBI forms usually follow the same pattern, but we couldn't open their notices to confirm it, so compare them with yours.",
            ],
            howToTitle: "How to prepare the four images",
            steps: [
                "On white paper, sign with a black pen, put your left thumb impression in black or blue ink, and write the declaration in English with a black pen.",
                "Photograph each one separately from straight above in good light.",
                "Choose Photo, Signature, Thumb impression or Declaration above, then add the matching picture. Each one is kept while you switch.",
                "Crop each picture close to its edges.",
                "Download all four files. They're named by type, so you can upload each one in the right place.",
            ],
            tips: [
                "Copy the declaration text from your own notice, word for word. The wording can differ between banks.",
                "Don't write the signature or declaration in capital letters. Both documents say those won't be accepted.",
                "Everything must be your own. A signature that doesn't match the one you give later can disqualify you.",
                "Check each image after uploading. Swapping the photo and signature can stop you from sitting the exam.",
                "Some forms also take a live photo with your camera, in addition to the photo you upload. The India Post Payments Bank form is one example.",
            ],
            faqs: [
                {
                    q: "What size is the handwritten declaration?",
                    a: "Both linked documents ask for a JPG of 800 x 400 pixels at 200 DPI, which is 10 x 5 cm, between 50 and 100 KB.",
                },
                {
                    q: "Can I type or print the declaration?",
                    a: "No. The documents ask you to write it yourself, in English, on white paper with black ink.",
                },
                {
                    q: "Which thumb do I use?",
                    a: "The left thumb. Your notice should say what to do if you can't give a left thumb impression.",
                },
                {
                    q: "My declaration is hard to read at 800 x 400. What can I do?",
                    a: "Write it across four or five lines in a wide block, about twice as wide as it is high. It will then fill the frame, and the letters will stay large.",
                },
            ],
        },
    },
]
