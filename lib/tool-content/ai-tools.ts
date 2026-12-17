import { YOUTUBE_MINUTE_LIMITS } from "@/lib/youtube"
import { SUBTITLE_MINUTE_LIMITS } from "@/lib/subtitles"
import { STUDY_LIMITS } from "@/lib/study-set"
import { PHOTO_EDIT_COST, PRO_PHOTO_BONUS } from "@/lib/photo-credits"

import type { ToolContent } from "./types"

export const aiToolsContent: Record<string, ToolContent> = {
    "ai-photo-editor": {
        processing: "ai",
        intro: [
            "AI Photo Editor changes a photo from a plain-English instruction. Remove a person or object, change or clean up the background, turn a casual selfie into a professional headshot, make a product shot look studio-lit, or enhance a dull photo.",
            "For precise edits, brush over the exact area you want to change and describe what should happen there, for example \"replace with a potted plant\".",
        ],
        howToTitle: "How to edit a photo with AI",
        steps: [
            "Upload a JPG, PNG, WebP or iPhone HEIC photo.",
            "Pick a quick edit, or type what you want, for example \"remove the man on the left\" or \"change the background to a beach\".",
            "Optionally brush over the area to change so the AI focuses on it.",
            "Choose Standard or HD, run the edit, then use Compare to check before and after.",
            "Keep editing the result, Undo, or download.",
        ],
        tips: [
            "One change per instruction works better than several at once.",
            "Be specific about what to keep: \"change the background to a plain white wall, keep the person exactly the same\".",
            "AI edits can change small details such as text, hands or jewellery. Zoom in before you use the result anywhere official.",
            "Don't use it to create misleading images of real people or to alter documents and IDs.",
        ],
        faqs: [
            {
                q: "How much does an edit cost?",
                a: `Photo edits use credits: a Standard edit costs ${PHOTO_EDIT_COST.standard} credit and an HD edit costs ${PHOTO_EDIT_COST.hd}. Credit packs are on the Pricing page, and Pro includes ${PRO_PHOTO_BONUS} bonus edits every 30 days.`,
            },
            {
                q: "What's the difference between Standard and HD?",
                a: "HD uses a more capable image model and returns a higher-resolution result. Use it for photos you'll print or post large.",
            },
            {
                q: "Can I remove a person from a photo?",
                a: "Yes. Brush over the person and say \"remove this person\". The AI fills the space with matching background.",
            },
        ],
        privacyNote:
            "Your photo is sent securely to Filego's server and to Google Gemini's image model to make the edit, and Filego doesn't keep it afterwards. Photo edits need an account and use photo credits instead of the daily AI quota.",
    },

    "ocr-image-to-text": {
        processing: "ai",
        intro: [
            "OCR Image to Text reads the text in a picture (a screenshot, a photo of a notice board or sign, a scanned page, a product label) and gives it back as editable text you can copy, search or translate.",
            "It uses an AI vision model, so it handles photos taken at an angle, mixed fonts and Indian languages better than traditional OCR.",
        ],
        howToTitle: "How to extract text from an image",
        steps: [
            "Upload a PNG, JPG, WebP or HEIC image up to 12 MB.",
            "Wait a few seconds while the text is read.",
            "Copy the text, or download it as .txt, as a PDF, or as an image.",
        ],
        tips: [
            "Crop to just the text you need for the most accurate result.",
            "For handwritten notes, Handwriting to Text is tuned for that. For multi-page scans, use PDF OCR.",
        ],
        faqs: [
            {
                q: "Does it work with Hindi and other Indian languages?",
                a: "Yes. The AI model reads Hindi, Tamil, Bengali and many other scripts, as well as English.",
            },
            {
                q: "Can I extract text from a screenshot?",
                a: "Yes. Screenshots are usually the most accurate case because the text is sharp.",
            },
        ],
    },

    "pdf-ocr": {
        processing: "ai",
        intro: [
            "PDF OCR reads the text in a scanned PDF, where each page is just a picture, and returns it as text you can copy, edit or search. Use it for old certificates, scanned agreements, photocopied notes or any PDF where you can't select the text.",
        ],
        howToTitle: "How to OCR a scanned PDF",
        steps: [
            "Upload the scanned PDF.",
            "Wait while AI reads each page.",
            "Copy all the text, or download it as .txt, as a PDF, or as an image.",
        ],
        tips: [
            "If you can already select text in the PDF, it isn't scanned. Use PDF to Word instead.",
            "Straight, well-lit scans give the best accuracy. Rotate sideways pages first with Rotate PDF.",
        ],
        faqs: [
            {
                q: "How do I know if my PDF is scanned?",
                a: "Try selecting a word in your PDF reader. If you can't, the page is an image and needs OCR.",
            },
            {
                q: "Does it keep the layout?",
                a: "It extracts the text in reading order. Tables and columns come out as plain text, not a formatted page.",
            },
        ],
    },

    "handwriting-to-text": {
        processing: "ai",
        intro: [
            "Handwriting to Text turns a photo of handwritten notes, such as class notes, a letter, a recipe or a whiteboard, into typed text you can edit and share.",
            "It uses an AI vision model tuned for handwriting, which copes with joined-up writing and messy notes far better than traditional OCR.",
        ],
        howToTitle: "How to convert handwriting to text",
        steps: [
            "Photograph the page in good light, straight on.",
            "Upload the image (PNG, JPG, WebP or HEIC, up to 12 MB).",
            "Copy the transcript, or download it as .txt or PDF.",
        ],
        tips: [
            "Shoot one page per photo and fill the frame with it.",
            "Read the result before relying on it. Names, numbers and very untidy words are the most likely to be wrong.",
        ],
        faqs: [
            {
                q: "Can it read cursive handwriting?",
                a: "Yes, usually well, as long as the photo is sharp. Very faint pencil and heavy crossing-out reduce accuracy.",
            },
            {
                q: "Does it support Hindi handwriting?",
                a: "Yes. Devanagari handwriting is supported, though accuracy depends on how clear the writing is.",
            },
        ],
    },

    "speech-to-text": {
        processing: "ai",
        intro: [
            "Speech to Text transcribes an audio recording into text, such as a lecture, an interview, a meeting, a voice note or a podcast clip. It handles English, Hindi and many other languages, including mixed Hinglish speech.",
        ],
        howToTitle: "How to transcribe audio to text",
        steps: [
            "Upload an MP3, WAV, M4A, AAC, OGG or FLAC file up to 12 MB.",
            "Wait while it's transcribed.",
            "Copy the transcript, or download it as .txt or PDF.",
        ],
        tips: [
            "For longer recordings, compress the audio to 64 kbps with Audio Compressor to fit under 12 MB, which is about 25 minutes.",
            "For a video, extract the audio first, or use Subtitle Generator to get timed captions.",
        ],
        faqs: [
            {
                q: "Can it transcribe Hindi or Hinglish?",
                a: "Yes. The transcript is written in the language spoken.",
            },
            {
                q: "What if my file is larger than 12 MB?",
                a: "Lower the bitrate with Audio Compressor, or split it with MP3 Cutter and transcribe the parts.",
            },
        ],
    },

    "subtitle-generator": {
        processing: "ai",
        intro: [
            "Subtitle Generator creates timed captions for a video or audio file and exports them as SRT (for YouTube, Premiere and CapCut), WebVTT (for web players) or plain text. It can also translate the subtitles into another language.",
            "The audio is extracted on your device and sent in roughly 5-minute parts, so a failed part can be retried without starting over. Every line can be edited before you download.",
        ],
        howToTitle: "How to generate subtitles for a video",
        steps: [
            "Upload a video or audio file (MP4, MOV, WebM, MKV, MP3, WAV or M4A).",
            "Choose the caption style, YouTube (2 lines) or Reels / Shorts (short), and the subtitle language.",
            "Click Generate. Subtitles appear part by part.",
            "Fix any lines, shift the timing if it's out of sync, and download SRT, VTT or TXT.",
        ],
        tips: [
            `Free accounts can subtitle files up to ${SUBTITLE_MINUTE_LIMITS.free} minutes, and Pro up to ${SUBTITLE_MINUTE_LIMITS.pro} minutes.`,
            "Use the short Reels / Shorts style for vertical videos. Fewer words on screen are easier to read on a phone.",
            "Use \"Play from here\" on any line to check its timing against the video.",
        ],
        faqs: [
            {
                q: "How do I add the subtitles to YouTube?",
                a: "Download the SRT, then in YouTube Studio open the video, go to Subtitles, choose Upload file, and select \"With timing\".",
            },
            {
                q: "Can it translate subtitles?",
                a: "Yes. Pick a subtitle language different from the spoken one, or keep \"Same as spoken\" for no translation.",
            },
            {
                q: "Is my whole video uploaded?",
                a: "No. Only the extracted audio is sent for transcription. The video itself stays on your device.",
            },
        ],
    },

    "document-summarizer": {
        processing: "ai",
        intro: [
            "Document Summarizer reads a PDF, Word (.docx) or text file and gives you a short summary plus the key points. Use it to get through a long report, research paper, policy, chapter or contract before deciding what to read in full.",
        ],
        howToTitle: "How to summarize a document",
        steps: [
            "Upload or drag in a PDF, DOCX or TXT file.",
            "Wait while the text is read and summarised.",
            "Read the summary and key points, and copy them.",
        ],
        tips: [
            "A summary helps you skim, but it isn't a substitute for reading the parts that matter. Always check numbers and clauses in the original.",
            "To ask specific questions about the document, use AI File Chat.",
        ],
        faqs: [
            {
                q: "Can it summarize a scanned PDF?",
                a: "Scanned pages have no text layer. Run PDF OCR first, then summarise the extracted text.",
            },
            {
                q: "How long can the document be?",
                a: "Up to about 200,000 characters of text, which is roughly 80–100 pages of a typical report. Split longer documents and summarise them in parts.",
            },
        ],
    },

    "pdf-to-quiz-flashcards": {
        processing: "ai",
        intro: [
            "PDF to Quiz & Flashcards turns your study material (notes, a textbook chapter, lecture slides or an article) into a multiple-choice practice quiz and a set of flashcards. Choose the difficulty and the language, and limit it to a page range.",
            "Export the quiz with an answer key for printing, or the flashcards for Anki and Quizlet.",
        ],
        howToTitle: "How to make a quiz from a PDF",
        steps: [
            "Upload a PDF, DOCX or TXT file, or paste text.",
            "For long PDFs, choose the page range to cover.",
            "Choose Quiz + flashcards, Quiz only or Flashcards only, the difficulty (Mixed, Easy, Medium or Hard) and the language.",
            "Click Create and wait about 20–60 seconds.",
            "Practise on screen, or export: print the quiz with an answer key, or download flashcards for Anki/Quizlet, as CSV or as Markdown.",
        ],
        tips: [
            `Free accounts get up to ${STUDY_LIMITS.free.maxQuestions} questions and ${STUDY_LIMITS.free.maxCards} flashcards per set. Pro raises that to ${STUDY_LIMITS.pro.maxQuestions} questions and ${STUDY_LIMITS.pro.maxCards} cards, and covers longer documents.`,
            `Scanned PDFs work too: the AI reads the page images, ${STUDY_LIMITS.free.maxScannedPages} pages at a time on free accounts.`,
            "Smaller page ranges give more focused questions. Make one set per chapter.",
        ],
        faqs: [
            {
                q: "Can I import the flashcards into Anki?",
                a: "Yes. Choose \"Flashcards for Anki / Quizlet (.txt)\" and import it as a tab-separated file.",
            },
            {
                q: "Can it make questions in Hindi?",
                a: "Yes. Set the language to Hindi, or leave it as \"Same as the document\".",
            },
            {
                q: "Are the answers always correct?",
                a: "Questions are generated from your material and checked against it, but AI can still make mistakes. If an answer looks wrong, check the source.",
            },
        ],
    },

    "document-translator": {
        processing: "ai",
        intro: [
            "Document Translator translates PDF, Word (.docx) and text files into more than 35 languages, including Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi and Urdu, as well as major world languages. The source language is detected automatically.",
            "Download the translation as a Word document, a PDF or plain text.",
        ],
        howToTitle: "How to translate a document",
        steps: [
            "Upload a PDF, DOCX or TXT file.",
            "Leave the source as \"Detect automatically\" (or pick it), and choose the target language.",
            "Translate. Long documents can take up to a minute.",
            "Download as Word (.docx), save as PDF, or download .txt.",
        ],
        tips: [
            "The translation keeps paragraphs and headings but not the original page design.",
            "For legal, medical or official documents, have a fluent speaker review the translation. AI translations can contain mistakes.",
        ],
        faqs: [
            {
                q: "Which languages are supported?",
                a: "More than 35, including all major Indian languages and the most widely spoken world languages.",
            },
            {
                q: "Can it translate a scanned PDF?",
                a: "Run PDF OCR first to extract the text, then translate it.",
            },
        ],
    },

    "youtube-summarizer": {
        processing: "ai",
        intro: [
            "YouTube Summarizer watches a public YouTube video for you and returns a summary, the key points and timestamped chapters. It's great for lectures, podcasts, tutorials and news explainers where you want the substance without watching it all.",
            "Choose a Quick or Detailed summary, and the language to write it in. The summary can be in a different language from the video.",
        ],
        howToTitle: "How to summarize a YouTube video",
        steps: [
            "Paste the YouTube link.",
            "Choose the length (Quick or Detailed) and the summary language.",
            "Wait. Long videos can take 1–2 minutes.",
            "Read the summary, key points and chapters, then copy them or download a .md file.",
        ],
        tips: [
            `Free accounts can summarise videos up to ${YOUTUBE_MINUTE_LIMITS.free} minutes long, and Pro up to ${YOUTUBE_MINUTE_LIMITS.pro} minutes.`,
            "The video must be public or unlisted. Private and members-only videos can't be read.",
        ],
        faqs: [
            {
                q: "Does it need the video to have captions?",
                a: "No. The AI processes the video itself, so it works even without subtitles.",
            },
            {
                q: "Can I get a summary in Hindi of an English video?",
                a: "Yes. Choose Hindi as the summary language.",
            },
        ],
    },

    "resume-parser": {
        processing: "ai",
        intro: [
            "Resume Parser reads a resume (PDF, DOCX or TXT) and pulls out structured data: contact details, skills, work experience and education, as clean JSON. Recruiters can use it to fill an ATS or spreadsheet, and developers can use it to test a hiring workflow.",
        ],
        howToTitle: "How to parse a resume",
        steps: [
            "Upload a resume file.",
            "Review the extracted skills, experience and education.",
            "Click Copy JSON to use the data elsewhere.",
        ],
        tips: [
            "Two-column and graphic-heavy resumes parse less reliably, which is also how many real applicant tracking systems behave.",
            "Only process resumes you have permission to handle, and delete candidate data you no longer need.",
        ],
        faqs: [
            {
                q: "What format is the output?",
                a: "JSON with fields for contact details, skills, experience and education.",
            },
            {
                q: "Is this the same as the ATS Resume Checker?",
                a: "No. The parser extracts data. The ATS Resume Checker scores a resume against a job and suggests fixes.",
            },
        ],
    },

    "ats-resume-checker": {
        processing: "ai",
        intro: [
            "ATS Resume Checker scans your resume the way applicant tracking systems and recruiters do. It checks formatting and structure, finds keywords from the job description that are missing from your resume, gives you a match score, and lists what to fix.",
            "Paste a job description from Naukri, LinkedIn, Indeed or a company careers page for a job-specific score, or leave it empty for a general ATS check.",
        ],
        howToTitle: "How to check your resume's ATS score",
        steps: [
            "Upload your resume as PDF, DOCX or TXT.",
            "Paste the full job description, or skip it for a general check.",
            "Wait about 20 seconds for the scan.",
            "Work through the missing keywords, ATS checks and the list of fixes, then copy or download the report.",
        ],
        tips: [
            "Add missing keywords only where they're true. Recruiters read the resume after the ATS does.",
            "Use a simple single-column layout with standard headings (Experience, Education, Skills). Tables and text boxes often confuse ATS software.",
            "Pro unlocks the full fix list, bullet points rewritten with action verbs and results, and a profile summary written for the job.",
        ],
        faqs: [
            {
                q: "What is a good ATS score?",
                a: "Aim for 80 or above for a specific job. Below 65 usually means important keywords or sections are missing.",
            },
            {
                q: "Do I need a job description?",
                a: "No, but with one you get a match score and the keywords that job is looking for.",
            },
            {
                q: "Is my resume stored?",
                a: "No. It's processed to produce the report and not kept afterwards.",
            },
        ],
    },

    "ai-file-chat": {
        processing: "ai",
        intro: [
            "AI File Chat lets you ask questions about a PDF, Word or text document and get answers based on its content: \"What's the notice period in this contract?\", \"Summarise chapter 3\", \"Which dates are mentioned?\". It's faster than searching a long document by hand.",
        ],
        howToTitle: "How to chat with a PDF",
        steps: [
            "Upload a PDF, DOCX or TXT file.",
            "Type a question about the document.",
            "Read the answer and ask follow-up questions.",
        ],
        tips: [
            "Specific questions get better answers than broad ones.",
            "Check important answers against the document itself. AI can misread or over-generalise.",
        ],
        faqs: [
            {
                q: "Can it answer questions the document doesn't cover?",
                a: "It's designed to answer from the document. If the information isn't there, it should say so instead of guessing.",
            },
            {
                q: "Does it work with scanned PDFs?",
                a: "Scanned pages need OCR first. Use PDF OCR, then chat with the extracted text.",
            },
        ],
    },
}
