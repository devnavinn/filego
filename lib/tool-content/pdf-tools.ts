import type { ToolContent } from "./types"

export const pdfToolsContent: Record<string, ToolContent> = {
    "edit-pdf": {
        processing: "browser",
        intro: [
            "Edit PDF lets you change a PDF without converting it to Word first. You can fix a typo in existing text, add new text, drop in a logo or photo, draw shapes, highlight lines, white out details you don't want to share, and sign by drawing with your mouse or finger.",
            "When you edit text that's already in the PDF, Filego tries to keep the original font size, weight and colour and paints over the old text with the page's background colour, so the change blends in. Hindi and other Devanagari text is supported.",
        ],
        howToTitle: "How to edit a PDF",
        steps: [
            "Open your PDF. Pages are rendered in your browser, so nothing is uploaded.",
            "Pick a tool from the toolbar: Edit text, Text, Image, Rectangle, Ellipse, Line, Draw / Sign, Highlight or Whiteout.",
            "Click on the page to place your change. Use the font menu (Sans, Serif or Mono) and the Bold, Italic and Underline buttons to style text.",
            "Undo with Ctrl/Cmd+Z, or use \"Restore original\" on an edited line to bring back the original text.",
            "Export to download the edited PDF.",
        ],
        tips: [
            "Whiteout only covers content visually. If you need to remove sensitive text completely, print the edited PDF to a new PDF or flatten it afterwards, because the original text can still be copied from underneath.",
            "Scanned PDFs are images, so there is no text to edit. Use the Whiteout and Text tools to cover and retype, or run PDF OCR first.",
            "For signatures, draw slowly with Draw / Sign. A thicker stroke looks more natural when printed.",
        ],
        faqs: [
            {
                q: "Can I edit the existing text in a PDF, not just add new text?",
                a: "Yes. Choose Edit text and click a line. Filego matches the original font size and colour as closely as it can. If the PDF uses an unusual embedded font, the edited line falls back to the closest of Sans, Serif or Mono.",
            },
            {
                q: "Is my PDF uploaded to a server?",
                a: "No. The editor runs entirely in your browser, so the PDF stays on your device from opening to download.",
            },
            {
                q: "Can I sign a PDF with this tool?",
                a: "You can add a drawn signature with Draw / Sign, or place an image of your signature with the Image tool. This is a visual signature, not a certificate-based digital signature.",
            },
            {
                q: "Does it work with Hindi PDFs?",
                a: "Yes. Editing and adding Devanagari text is supported, including conjuncts and matras.",
            },
        ],
    },

    "pdf-merge": {
        processing: "browser",
        intro: [
            "PDF Merge combines two or more PDF files into a single document, in the order you choose. It's useful for joining a scanned ID with an application form, putting chapters together, or sending one attachment instead of five.",
            "Pages are copied as they are, so text stays selectable and the quality doesn't drop.",
        ],
        howToTitle: "How to merge PDF files",
        steps: [
            "Click the upload area or drag your PDFs onto it. Add at least two files.",
            "Use the up and down arrows to put the files in the order you want, and remove any you added by mistake.",
            "Click Merge PDFs. The combined file downloads automatically when it's ready.",
        ],
        tips: [
            "Password-protected PDFs need to be unlocked first with PDF Unlock, because an encrypted file can't be read until it's opened with its password.",
            "If you only need some pages from a file, run Extract PDF Pages on it first, then merge the result.",
            "The merged file is roughly the size of all the inputs added together. Use PDF Compress afterwards if it's too big to email.",
        ],
        faqs: [
            {
                q: "Is there a limit on how many PDFs I can merge?",
                a: "The limit is the batch size for your plan (shown below). Merging runs on your device, so very large jobs depend on your device's memory.",
            },
            {
                q: "Will merging reduce the quality of my PDFs?",
                a: "No. Pages are copied without re-rendering, so text, images and vector graphics stay exactly as they were.",
            },
            {
                q: "Are my files uploaded?",
                a: "No. The PDFs are read and combined in your browser and never sent to Filego's servers.",
            },
            {
                q: "Can I merge PDFs on my phone?",
                a: "Yes. The tool works in mobile browsers on Android and iPhone. On iPhone, pick the files from the Files app.",
            },
        ],
    },

    "pdf-split": {
        processing: "browser",
        intro: [
            "PDF Split breaks one PDF into smaller files. You can split every page into its own PDF, or type page ranges such as 1-3, 4-6, 7 so that each group becomes a separate file.",
            "It's handy when a portal accepts only one document per upload, or when a scanned bundle holds several documents that need to go to different places.",
        ],
        howToTitle: "How to split a PDF",
        steps: [
            "Add your PDF.",
            "Choose Split every page, or type page ranges separated by commas, for example 1-3, 4-6, 7.",
            "Click Split. If more than one file is created, they download together as a ZIP.",
        ],
        tips: [
            "Each range becomes its own file, so \"1-2, 5\" gives you two PDFs: pages 1–2, and page 5.",
            "To keep some pages in a single new PDF instead of many files, use Extract PDF Pages.",
            "On a phone, unzip the download with the Files app (iPhone) or Files by Google (Android).",
        ],
        faqs: [
            {
                q: "Can I split a PDF into custom page ranges?",
                a: "Yes. Type ranges like 1-3, 4-6, 7. Each comma-separated group becomes its own PDF.",
            },
            {
                q: "Why did I get a ZIP file?",
                a: "When a split produces several PDFs, they're bundled into one ZIP so your browser doesn't block a burst of separate downloads.",
            },
            {
                q: "Is my document uploaded anywhere?",
                a: "No. Splitting happens in your browser and the file never leaves your device.",
            },
        ],
    },

    "pdf-compress": {
        processing: "browser",
        intro: [
            "PDF Compress makes a PDF smaller so it fits upload limits on job portals, exam and government forms, and email. You can aim for a target size, either a quick pick (50 KB, 100 KB, 200 KB, 500 KB, 1 MB) or any size you type in KB or MB, or you can pick a compression level.",
            "Filego offers three levels. Low only repacks the PDF's internal structure, so text stays selectable. Recommended and High re-render each page as an image, which shrinks scanned and photo-heavy PDFs a lot.",
        ],
        howToTitle: "How to compress a PDF",
        steps: [
            "Add the PDF you want to shrink.",
            "Choose a target size, or pick Low (safe), Recommended or High compression.",
            "Start compression and compare the new size with the original.",
            "Click Download compressed PDF.",
        ],
        tips: [
            "Recommended and High turn pages into images, so the text in the result can't be selected or searched. Use Low if you need to copy text from the file later.",
            "Text-only PDFs are already small and won't shrink much. Scanned documents and PDFs with photos see the biggest savings.",
            "If a form says \"under 100 KB\", choose the 100 KB target. Filego looks for the highest quality and resolution that still fits, and tells you if the file can't get that small.",
        ],
        faqs: [
            {
                q: "How do I compress a PDF to 100 KB or 200 KB?",
                a: "Choose the 100 KB or 200 KB target, or type an exact size. Filego tries progressively lower resolutions and quality until the file fits. Very long documents may not reach small targets, and you'll see a note if that happens. Splitting them first helps.",
            },
            {
                q: "Will the text still be selectable after compression?",
                a: "With Low (safe) compression, yes. Recommended and High rasterise pages to save more space, so the text becomes part of an image.",
            },
            {
                q: "Is it safe to compress confidential PDFs here?",
                a: "Yes. Compression runs in your browser, so the PDF is never uploaded.",
            },
            {
                q: "Why is my compressed PDF barely smaller?",
                a: "The PDF was probably mostly text, which is already efficient. Try Recommended compression if a smaller size matters more than selectable text.",
            },
        ],
    },

    "pdf-to-word": {
        processing: "browser",
        intro: [
            "PDF to Word extracts the text from a PDF and builds an editable .docx file you can open in Microsoft Word, Google Docs or LibreOffice. It suits reports, letters and notes where you need to rework the wording.",
            "The converter groups text into lines and paragraphs and detects likely headings. It doesn't copy images or reproduce complex layouts, so think of the result as an editable draft of the text, not a pixel-perfect copy.",
        ],
        howToTitle: "How to convert PDF to Word",
        steps: [
            "Select your PDF.",
            "Choose an extraction mode (Balanced or Text first) and the word spacing (Compact, Normal or Loose) that reads best in the preview.",
            "Click Extract and export, check the preview of the extracted text, then click Download Word.",
        ],
        tips: [
            "If words run together or split apart in the preview, change the word spacing setting and convert again.",
            "Scanned PDFs have no text layer. Run PDF OCR first, then use its text.",
            "Tables come out as plain lines of text. For tabular data, PDF to Excel usually works better.",
        ],
        faqs: [
            {
                q: "Does PDF to Word keep images and formatting?",
                a: "It keeps the text, paragraphs and headings, but not images, columns or exact fonts. It's designed for getting editable text out quickly.",
            },
            {
                q: "Can I convert a scanned PDF to Word?",
                a: "Not directly, because a scan is a picture of text. Use PDF OCR to read the text first.",
            },
            {
                q: "Is my PDF uploaded?",
                a: "No. Text extraction and the .docx file are created in your browser.",
            },
        ],
    },

    "word-to-pdf": {
        processing: "browser",
        intro: [
            "Word to PDF turns a .docx document into a PDF you can share or print. Before exporting you can preview the document, make small text edits, and adjust the page format, margins, line height and paragraph spacing.",
            "It's useful when you don't have Word installed, or when a form asks for a PDF and you have a .docx.",
        ],
        howToTitle: "How to convert Word to PDF",
        steps: [
            "Drop in a .docx file. It's parsed in your browser and shown as an editable preview.",
            "Fix anything you need in the preview, and choose the page format (A4 or Letter) and margins (Narrow, Normal or Wide).",
            "Click Download PDF.",
        ],
        tips: [
            "Pages are exported as images inside the PDF, so the result looks the same everywhere but the text isn't selectable. If you need selectable text, export from Word or Google Docs directly.",
            "Older .doc files aren't supported. Open them in Word or Google Docs and save as .docx first.",
            "Complex layouts with text boxes or floating images may shift. Check the preview before downloading.",
        ],
        faqs: [
            {
                q: "Does it support .doc files?",
                a: "Only .docx. Save older .doc files as .docx in Word, Google Docs or LibreOffice first.",
            },
            {
                q: "Can I edit the document before converting?",
                a: "Yes. The preview is editable, and you can change margins, line height, paragraph spacing and page size before exporting.",
            },
            {
                q: "Is the document uploaded?",
                a: "No. The .docx is read and converted in your browser.",
            },
        ],
    },

    "pdf-to-excel": {
        processing: "browser",
        intro: [
            "PDF to Excel pulls text out of a PDF and places it into rows and columns in an .xlsx workbook. Each PDF page becomes its own sheet, so bank statements, price lists and simple reports are easy to sort and total in Excel or Google Sheets.",
            "Columns are detected from the gaps between pieces of text on each line, so it works best on PDFs with clearly spaced tables.",
        ],
        howToTitle: "How to convert PDF to Excel",
        steps: [
            "Upload or drag in your PDF.",
            "Check the preview of page 1 to see how rows and columns were detected.",
            "Click Download Excel file. Each page is on its own sheet named Page 1, Page 2 and so on.",
        ],
        tips: [
            "Cells that span several columns, or tables without clear spacing, may land in the wrong column. Expect to tidy up a little in Excel.",
            "Numbers are kept as text in some cases. In Excel, use Data → Text to Columns or VALUE() to turn them into numbers.",
            "Scanned statements need OCR first, because there's no text to extract from an image.",
        ],
        faqs: [
            {
                q: "Can I convert a bank statement PDF to Excel?",
                a: "Yes, if the statement is a digital PDF (you can select its text). Each page goes on its own sheet, ready to filter and total.",
            },
            {
                q: "Why are some values in the wrong column?",
                a: "Columns are inferred from spacing. Merged cells or tightly packed columns can confuse that. Fix them in Excel after export.",
            },
            {
                q: "Is my statement uploaded?",
                a: "No. The PDF is processed in your browser, which matters for financial documents.",
            },
        ],
    },

    "excel-to-pdf": {
        processing: "browser",
        intro: [
            "Excel to PDF turns a sheet from an .xlsx workbook into a clean, paginated PDF table. It's a quick way to share a price list, attendance sheet or invoice register with someone who doesn't use Excel.",
            "Long tables continue across pages with the header row repeated, and you can switch to landscape for wide sheets.",
        ],
        howToTitle: "How to convert Excel to PDF",
        steps: [
            "Upload your .xlsx file.",
            "If the workbook has several sheets, choose which one to export.",
            "Pick Portrait or Landscape, check the preview, and download the PDF.",
        ],
        tips: [
            "Landscape fits more columns before text starts wrapping.",
            "Values are exported as Excel displays them. Charts, images and cell colours aren't included.",
            "Hide or delete helper columns in Excel first to keep the PDF focused.",
        ],
        faqs: [
            {
                q: "Can I export a specific sheet?",
                a: "Yes. After upload, choose the sheet from the Sheet menu.",
            },
            {
                q: "Are formulas included?",
                a: "The PDF shows each cell's value, not the formula behind it.",
            },
            {
                q: "Is my spreadsheet uploaded?",
                a: "No. It's read and converted in your browser.",
            },
        ],
    },

    "pdf-to-jpg": {
        processing: "browser",
        intro: [
            "PDF to JPG turns every page of a PDF into a JPG image. Use it to post a page on social media, put a certificate in a presentation, or upload to a portal that only accepts images.",
            "You choose the JPG quality and the render scale. A higher scale gives sharper, larger images, which helps with small text.",
        ],
        howToTitle: "How to convert PDF to JPG",
        steps: [
            "Select your PDF.",
            "Choose JPG quality (High, Medium or Low) and render scale (1x, 1.5x or 2x).",
            "Click Convert to JPG.",
            "Download single pages with Download JPG, or all pages at once with Download ZIP.",
        ],
        tips: [
            "Use 2x scale for documents with small print that people will zoom into.",
            "If a portal has an image size limit, use Medium quality at 1x, or shrink the JPG with the Image Compressor.",
            "Need PNG with a transparent background instead? Convert to JPG here, then use JPG to PNG. Note that JPGs never contain transparency.",
        ],
        faqs: [
            {
                q: "Can I convert just one page?",
                a: "Every page is converted, but each has its own download button, so you can save only the ones you need.",
            },
            {
                q: "What resolution are the images?",
                a: "At 1x a page renders at its normal on-screen size. 1.5x and 2x multiply both width and height for sharper results.",
            },
            {
                q: "Is my PDF uploaded?",
                a: "No. Pages are rendered to images in your browser.",
            },
        ],
    },

    "jpg-to-pdf": {
        processing: "browser",
        intro: [
            "JPG to PDF puts one or more images (JPG, PNG or WebP) into a single PDF, one image per page. It's the quickest way to turn phone photos of documents, receipts or handwritten notes into one file you can email or upload.",
            "You can reorder the images, choose the page size and orientation, and add margins.",
        ],
        howToTitle: "How to convert JPG to PDF",
        steps: [
            "Select your images. You can add more later with Add images.",
            "Use Move up and Move down to set the page order, and remove any you don't need.",
            "Choose the page size (Fit, A4 or Letter), orientation and margins.",
            "Click Download PDF.",
        ],
        tips: [
            "\"Fit\" makes each page exactly the size of its image, so nothing is scaled. A4 is best if the PDF will be printed or submitted to an office.",
            "Photos of documents look cleaner if you crop them first with the Image Cropper.",
            "If the PDF is too large for an upload limit, run it through PDF Compress.",
        ],
        faqs: [
            {
                q: "Can I combine several photos into one PDF?",
                a: "Yes. Add as many images as your plan's batch limit allows. Each becomes a page, in the order you set.",
            },
            {
                q: "Does it support PNG and WebP?",
                a: "Yes: JPG, PNG and WebP. For iPhone HEIC photos, convert them with HEIC to JPG first.",
            },
            {
                q: "Are my photos uploaded?",
                a: "No. The PDF is built in your browser.",
            },
        ],
    },

    "pdf-watermark": {
        processing: "browser",
        intro: [
            "PDF Watermark stamps text such as CONFIDENTIAL, DRAFT, SAMPLE or your name across every page of a PDF. Watermarks discourage reuse and make it clear when a document is a copy.",
            "You control the text, colour, font size, opacity and angle. The default is a light diagonal stamp that sits behind the reading flow.",
        ],
        howToTitle: "How to add a watermark to a PDF",
        steps: [
            "Upload the PDF.",
            "Type your watermark text and pick a colour.",
            "Adjust font size, opacity and rotation until it looks right.",
            "Apply and download the watermarked PDF.",
        ],
        tips: [
            "Around 20–35% opacity stays readable without hiding the content underneath.",
            "When you share ID copies, add the purpose and date (for example, \"For bank KYC only – 12/2026\") so the copy can't easily be reused elsewhere.",
            "A text watermark is drawn onto the page but can be removed with editing software. For stronger protection, add a password with PDF Password Protect as well.",
        ],
        faqs: [
            {
                q: "Can I add an image or logo watermark?",
                a: "This tool adds text watermarks. To place a logo, use Edit PDF and add it as an image.",
            },
            {
                q: "Is the watermark added to every page?",
                a: "Yes, every page gets the same stamp.",
            },
            {
                q: "Is my PDF uploaded?",
                a: "No. The watermark is added in your browser.",
            },
        ],
    },

    "pdf-password-protect": {
        processing: "browser",
        intro: [
            "PDF Password Protect encrypts a PDF with AES-256, so nobody can open it without the password. Use it before emailing salary slips, statements, medical reports or ID documents.",
            "You can also restrict printing, copying and editing for people who open the file.",
        ],
        howToTitle: "How to password-protect a PDF",
        steps: [
            "Upload the PDF.",
            "Choose a password of at least 4 characters. Longer is safer.",
            "Tick \"Also restrict printing, copying, and editing\" if you need it.",
            "Download the encrypted PDF and send the password separately, for example by SMS instead of in the same email.",
        ],
        tips: [
            "There is no way to recover a forgotten password. Not even Filego can open the file, so store the password safely.",
            "Restrictions on printing and copying are respected by mainstream PDF readers but aren't a hard guarantee. The password is what actually protects the content.",
            "Use a long passphrase. The Password Generator can create one.",
        ],
        faqs: [
            {
                q: "How strong is the encryption?",
                a: "Files are encrypted with AES-256, the standard used by modern PDF readers such as Adobe Acrobat.",
            },
            {
                q: "Can Filego recover my password?",
                a: "No. Encryption happens on your device and the password is never sent to us.",
            },
            {
                q: "Will the PDF open on phones?",
                a: "Yes. Any modern PDF viewer asks for the password and then opens it normally.",
            },
        ],
    },

    "pdf-unlock": {
        processing: "browser",
        intro: [
            "PDF Unlock removes the password from a PDF that you can already open. Bank statements and e-statements often arrive locked with your date of birth or customer ID. Unlocking saves you typing it every time, and lets you merge, compress or edit the file.",
            "You must know the current password. This tool doesn't crack or guess passwords.",
        ],
        howToTitle: "How to remove a password from a PDF",
        steps: [
            "Upload the locked PDF. Filego checks whether it's actually password-protected.",
            "Enter the current password.",
            "Download the unlocked copy.",
        ],
        tips: [
            "Keep the original locked file if you might need to show the bank or sender an untouched copy.",
            "Only unlock documents you own or have permission to change.",
        ],
        faqs: [
            {
                q: "Can it unlock a PDF if I forgot the password?",
                a: "No. You need the password. Filego doesn't attempt to crack PDFs.",
            },
            {
                q: "Is my password sent anywhere?",
                a: "No. Decryption runs in your browser. Neither the PDF nor the password is uploaded.",
            },
        ],
    },

    "pdf-page-numbering": {
        processing: "browser",
        intro: [
            "PDF Page Numbering adds page numbers to every page of a PDF. It's useful for project reports, theses, legal bundles and any document people will print or refer to by page.",
            "You choose the position (top or bottom; left, centre or right), the format (\"1\", \"Page 1\" or \"Page 1 of N\"), the starting number and the font size.",
        ],
        howToTitle: "How to add page numbers to a PDF",
        steps: [
            "Upload your PDF.",
            "Pick a position, such as Bottom center.",
            "Choose the format and font size, and set \"Start at\" if the numbering shouldn't begin at 1.",
            "Apply and download.",
        ],
        tips: [
            "If your document has a cover page you don't want numbered, split off the cover, number the rest starting at 2, then merge them back together.",
            "Bottom right is common for printed reports, and Bottom center for theses.",
        ],
        faqs: [
            {
                q: "Can I start numbering from a number other than 1?",
                a: "Yes. Set \"Start at\" to any number, which is handy when the PDF is a later part of a larger document.",
            },
            {
                q: "Is my document uploaded?",
                a: "No. Numbers are added in your browser.",
            },
        ],
    },

    "rotate-pdf": {
        processing: "browser",
        intro: [
            "Rotate PDF fixes pages that are sideways or upside down, which is common with scans and phone captures. You can rotate single pages by clicking them, or turn the whole document 90° at once.",
            "The rotation is saved in the file, so the pages open the right way up for everyone.",
        ],
        howToTitle: "How to rotate PDF pages",
        steps: [
            "Upload the PDF. Page thumbnails appear.",
            "Click a page to rotate it 90° clockwise. Click again to keep turning it.",
            "Or use \"Rotate all 90°\" to turn every page.",
            "Download the corrected PDF.",
        ],
        tips: [
            "Rotation changes the page's orientation flag, not its pixels, so there is no loss in quality.",
            "Rotate before merging, so every source file is already the right way up.",
        ],
        faqs: [
            {
                q: "Can I rotate only some pages?",
                a: "Yes. Click just the pages you want to rotate. The others stay as they are.",
            },
            {
                q: "Does rotating reduce quality?",
                a: "No. Rotation only changes page orientation and doesn't re-render content.",
            },
        ],
    },

    "delete-pdf-pages": {
        processing: "browser",
        intro: [
            "Delete PDF Pages removes pages you don't need, such as blank scans, duplicate pages, ads in e-statements, or pages with information you don't want to share.",
            "You pick the pages from thumbnails, so you can see exactly what you're removing.",
        ],
        howToTitle: "How to delete pages from a PDF",
        steps: [
            "Upload the PDF.",
            "Click the pages you want to remove.",
            "Download the updated PDF without those pages.",
        ],
        tips: [
            "If you want to keep only a few pages from a long PDF, Extract PDF Pages is faster.",
            "Deleted pages are gone from the new file completely. Keep the original if you might need them later.",
        ],
        faqs: [
            {
                q: "Can I undo a deletion?",
                a: "The original file isn't changed. Just load it again and pick different pages.",
            },
            {
                q: "Is my PDF uploaded?",
                a: "No. Pages are removed in your browser.",
            },
        ],
    },

    "extract-pdf-pages": {
        processing: "browser",
        intro: [
            "Extract PDF Pages saves the pages you choose into a new PDF and leaves the original untouched. Use it to pull a single certificate out of a combined scan, or to send someone only the pages they need.",
        ],
        howToTitle: "How to extract pages from a PDF",
        steps: [
            "Upload the PDF.",
            "Click each page you want to keep.",
            "Export them as a new PDF.",
        ],
        tips: [
            "Pages are kept in their original order. To change the order, extract them separately and merge them in the order you want.",
            "To produce several separate files at once, use PDF Split with page ranges instead.",
        ],
        faqs: [
            {
                q: "What's the difference between Extract and Split?",
                a: "Extract makes one new PDF from the pages you pick. Split makes several PDFs, one per page or range.",
            },
            {
                q: "Is my PDF uploaded?",
                a: "No. Extraction happens in your browser.",
            },
        ],
    },
}
