import { PDFDocument } from "@cantoo/pdf-lib"

/** Browsers sometimes give PDFs an empty or generic MIME type, so check the extension too. */
export function isPdfFile(file: File) {
    return file.type === "application/pdf" || /\.pdf$/i.test(file.name)
}

export class FriendlyPdfError extends Error {}

const PROTECTED_MESSAGE =
    "This PDF is password-protected. Open it with the Unlock PDF tool first, then try again."

/**
 * Loads a PDF for page-level editing (merge, split, rotate, watermark...).
 *
 * Many PDFs (bank statements, e-books, invoices) are encrypted with only an
 * "owner" password: anyone can open them, but pdf-lib refuses to edit them.
 * Those decrypt with an empty user password, so we retry that way before
 * asking the user to unlock the file.
 */
export async function loadPdfForEditing(input: ArrayBuffer | Uint8Array) {
    let doc: PDFDocument
    try {
        doc = await PDFDocument.load(input, { ignoreEncryption: true })
    } catch (err) {
        throw new FriendlyPdfError(friendlyPdfError(err, "This file doesn't look like a valid PDF."))
    }

    if (!doc.isEncrypted) return doc

    try {
        return await PDFDocument.load(input, { password: "" })
    } catch {
        throw new FriendlyPdfError(PROTECTED_MESSAGE)
    }
}

/** Turns library errors (pdf-lib, pdf.js) into a message a user can act on. */
export function friendlyPdfError(err: unknown, fallback: string, options?: { keepUnknown?: boolean }): string {
    if (err instanceof FriendlyPdfError) return err.message
    if (err) console.error(err)
    const raw = err instanceof Error ? `${err.name} ${err.message}` : String(err ?? "")

    if (/encrypt|password/i.test(raw)) return PROTECTED_MESSAGE
    if (/No PDF header|Failed to parse|Invalid PDF|InvalidPDFException|Expected instance of PDF/i.test(raw)) {
        return "This file doesn't look like a valid PDF, or it is damaged. Try re-saving or re-downloading it."
    }
    if (/out of memory|allocation failed|Array buffer allocation/i.test(raw)) {
        return "This PDF is too large for your browser to handle. Try a smaller file or close other tabs."
    }
    // Our own code throws readable messages; library internals don't.
    if (options?.keepUnknown && err instanceof Error && err.message) return err.message
    return fallback
}
