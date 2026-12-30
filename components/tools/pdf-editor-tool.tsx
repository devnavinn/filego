"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
    Bold,
    Circle,
    Download,
    Eraser,
    Highlighter,
    ImagePlus,
    Italic,
    Loader2,
    MinusSquare,
    MousePointer2,
    Pencil,
    PenLine,
    RectangleHorizontal,
    Redo2,
    Type,
    Underline,
    Undo2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { PdfDropzone } from "@/components/tools/pdf-dropzone"
import { PdfEditorPagesPanel } from "@/components/tools/pdf-editor-pages-panel"
import { PdfEditorCanvas } from "@/components/tools/pdf-editor-canvas"
import { usePdfJs } from "@/lib/use-pdfjs"
import { downloadBlob, pdfBytesToBlob, replaceExtension } from "@/lib/pdf-tool-utils"
import { exportEditedPdf } from "@/lib/pdf-editor-export"
import type { EditorElement, EditorPage, EditorTool, FontFamily, TextElement } from "@/lib/pdf-editor-types"
import { CSS_FONT_STACK, DEVANAGARI_FONT_FACE_CSS, TEXT_LINE_HEIGHT } from "@/lib/pdf-editor-types"
import { cn } from "@/lib/utils"
import { friendlyPdfError } from "@/lib/pdf-load"

type PendingImage = { dataUrl: string; mimeType: "image/png" | "image/jpeg"; width: number; height: number }

const TOOLS: { value: EditorTool; label: string; icon: typeof MousePointer2 }[] = [
    { value: "select", label: "Select", icon: MousePointer2 },
    { value: "text", label: "Text", icon: Type },
    { value: "edit-text", label: "Edit text", icon: PenLine },
    { value: "image", label: "Image", icon: ImagePlus },
    { value: "rect", label: "Rectangle", icon: RectangleHorizontal },
    { value: "ellipse", label: "Ellipse", icon: Circle },
    { value: "line", label: "Line", icon: MinusSquare },
    { value: "draw", label: "Draw / Sign", icon: Pencil },
    { value: "highlight", label: "Highlight", icon: Highlighter },
    { value: "whiteout", label: "Whiteout", icon: Eraser },
]

const FONT_FAMILIES: { value: FontFamily; label: string }[] = [
    { value: "sans", label: "Sans (Helvetica)" },
    { value: "serif", label: "Serif (Times)" },
    { value: "mono", label: "Mono (Courier)" },
]

let measureCtx: CanvasRenderingContext2D | null = null

/**
 * Grows a text box (never shrinks it) so its content fits without wrapping,
 * keeping the TOP edge fixed — so the first baseline stays exactly where it
 * was (important for replaced text lining up with the original line).
 */
function fitTextBox(el: TextElement): TextElement {
    if (typeof document === "undefined") return el
    measureCtx ??= document.createElement("canvas").getContext("2d")
    if (!measureCtx) return el

    const fs = el.fontSize
    measureCtx.font = `${el.italic ? "italic " : ""}${el.bold ? "700 " : "400 "}${fs}px ${CSS_FONT_STACK[el.fontFamily ?? "sans"]}`
    const lines = el.content.split("\n")
    const widest = Math.max(0, ...lines.map((line) => measureCtx!.measureText(line).width))

    const neededWidth = widest + fs * 0.5
    const neededHeight = (lines.length - 1) * fs * TEXT_LINE_HEIGHT + fs * 1.25
    const width = Math.max(el.width, neededWidth)
    const height = Math.max(el.height, neededHeight)
    if (width === el.width && height === el.height) return el
    return { ...el, width, height, y: el.y + el.height - height }
}

const HISTORY_LIMIT = 100

function readAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () => reject(new Error("Could not read this image."))
        reader.readAsDataURL(file)
    })
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = () => reject(new Error("Could not read this image."))
        img.src = src
    })
}

async function toPendingImage(file: File): Promise<PendingImage> {
    const dataUrl = await readAsDataUrl(file)
    const img = await loadImageElement(dataUrl)

    if (file.type === "image/png" || file.type === "image/jpeg") {
        return { dataUrl, mimeType: file.type, width: img.naturalWidth, height: img.naturalHeight }
    }

    const canvas = document.createElement("canvas")
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Canvas is not supported in this browser.")
    ctx.drawImage(img, 0, 0)

    return { dataUrl: canvas.toDataURL("image/png"), mimeType: "image/png", width: img.naturalWidth, height: img.naturalHeight }
}

export function PdfEditorTool() {
    const { pdfjsLib, error: engineError } = usePdfJs()
    const [file, setFile] = useState<File | null>(null)
    const [pages, setPages] = useState<EditorPage[]>([])
    const [elements, setElements] = useState<EditorElement[]>([])
    const [activePageId, setActivePageId] = useState<string | null>(null)
    const [tool, setTool] = useState<EditorTool>("edit-text")
    const [selectedElementId, setSelectedElementId] = useState<string | null>(null)
    const [pendingImage, setPendingImage] = useState<PendingImage | null>(null)
    const [isLoadingFile, setIsLoadingFile] = useState(false)
    const [isExporting, setIsExporting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [notice, setNotice] = useState<string | null>(null)
    const imageInputRef = useRef<HTMLInputElement | null>(null)

    // Undo/redo: snapshots of the element list. Rapid updates to the same element
    // (dragging, typing) are coalesced into one step until there's a short pause.
    const elementsRef = useRef<EditorElement[]>([])
    const historyRef = useRef<{ past: EditorElement[][]; future: EditorElement[][] }>({ past: [], future: [] })
    const lastChangeRef = useRef<{ key: string; at: number } | null>(null)
    const [historySize, setHistorySize] = useState({ past: 0, future: 0 })

    useEffect(() => {
        elementsRef.current = elements
    }, [elements])

    const syncHistorySize = useCallback(() => {
        const { past, future } = historyRef.current
        setHistorySize({ past: past.length, future: future.length })
    }, [])

    const recordHistory = useCallback(
        (coalesceKey?: string) => {
            const now = Date.now()
            const last = lastChangeRef.current
            lastChangeRef.current = coalesceKey ? { key: coalesceKey, at: now } : null
            if (coalesceKey && last?.key === coalesceKey && now - last.at < 800) return

            const history = historyRef.current
            history.past.push(elementsRef.current)
            if (history.past.length > HISTORY_LIMIT) history.past.shift()
            history.future = []
            syncHistorySize()
        },
        [syncHistorySize]
    )

    const undo = useCallback(() => {
        const history = historyRef.current
        const previous = history.past.pop()
        if (!previous) return
        history.future.push(elementsRef.current)
        lastChangeRef.current = null
        elementsRef.current = previous
        setElements(previous)
        setSelectedElementId(null)
        syncHistorySize()
    }, [syncHistorySize])

    const redo = useCallback(() => {
        const history = historyRef.current
        const next = history.future.pop()
        if (!next) return
        history.past.push(elementsRef.current)
        lastChangeRef.current = null
        elementsRef.current = next
        setElements(next)
        setSelectedElementId(null)
        syncHistorySize()
    }, [syncHistorySize])

    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            const key = e.key.toLowerCase()
            if (!(e.metaKey || e.ctrlKey) || (key !== "z" && key !== "y")) return
            const active = document.activeElement
            // Inside a text box, let the browser's own text undo work.
            if (active && (active.tagName === "TEXTAREA" || active.tagName === "INPUT")) return
            e.preventDefault()
            if (e.key.toLowerCase() === "y" || e.shiftKey) redo()
            else undo()
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [undo, redo])

    function resetHistory() {
        historyRef.current = { past: [], future: [] }
        lastChangeRef.current = null
        syncHistorySize()
    }

    const activePage = pages.find((p) => p.id === activePageId) ?? null
    const pageElements = elements.filter((el) => el.pageId === activePageId)
    const selectedElement = elements.find((el) => el.id === selectedElementId) ?? null

    async function handleFileSelect(next: File) {
        if (!pdfjsLib) {
            setError("The PDF engine is still loading. Try again in a moment.")
            return
        }

        setIsLoadingFile(true)
        setError(null)

        try {
            const buffer = await next.arrayBuffer()
            const doc = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise
            const nextPages: EditorPage[] = []

            for (let i = 1; i <= doc.numPages; i++) {
                const pdfPage = await doc.getPage(i)
                const viewport = pdfPage.getViewport({ scale: 1, rotation: 0 })
                nextPages.push({
                    id: crypto.randomUUID(),
                    originalIndex: i - 1,
                    width: viewport.width,
                    height: viewport.height,
                    rotationDelta: 0,
                })
            }

            setFile(next)
            setPages(nextPages)
            setElements([])
            resetHistory()
            setNotice(null)
            setActivePageId(nextPages[0]?.id ?? null)
            setSelectedElementId(null)
            setTool("edit-text")
        } catch (err) {
            setError(friendlyPdfError(err, "Could not read this PDF.", { keepUnknown: true }))
        } finally {
            setIsLoadingFile(false)
        }
    }

    function handleClear() {
        setFile(null)
        setPages([])
        setElements([])
        resetHistory()
        setNotice(null)
        setActivePageId(null)
        setSelectedElementId(null)
        setPendingImage(null)
        setTool("select")
        setError(null)
    }

    function handleToolSelect(next: EditorTool) {
        setSelectedElementId(null)
        if (next === "image") {
            imageInputRef.current?.click()
            return
        }
        setPendingImage(null)
        setTool(next)
    }

    async function handleImageFileChosen(imageFile: File) {
        try {
            const pending = await toPendingImage(imageFile)
            setPendingImage(pending)
            setTool("image")
        } catch (err) {
            setError(friendlyPdfError(err, "Could not read this image.", { keepUnknown: true }))
        }
    }

    function updateElement(id: string, patch: Partial<EditorElement>) {
        recordHistory(`update:${id}`)
        setElements((prev) =>
            prev.map((el) => {
                if (el.id !== id) return el
                const next = { ...el, ...patch } as EditorElement
                const affectsLayout =
                    "content" in patch || "fontSize" in patch || "bold" in patch || "italic" in patch || "fontFamily" in patch
                return next.type === "text" && affectsLayout ? fitTextBox(next) : next
            })
        )
    }

    function createElement(element: EditorElement) {
        // Edit-text creates a cover + text pair back to back; keep them one undo step.
        recordHistory(element.type === "text" && element.coverId ? `create:${element.coverId}` : `create:${element.id}`)
        setElements((prev) => [...prev, element.type === "text" ? fitTextBox(element) : element])
    }

    /** Removing replacement text also removes its cover, restoring the original text. */
    function deleteElement(id: string) {
        recordHistory()
        setElements((prev) => {
            const target = prev.find((el) => el.id === id)
            const coverId = target?.type === "text" ? target.coverId : undefined
            return prev.filter((el) => el.id !== id && el.id !== coverId)
        })
        setSelectedElementId((current) => (current === id ? null : current))
    }

    function handleToolConsumed() {
        setTool("select")
        setPendingImage(null)
    }

    function handleRotatePage(pageId: string) {
        setPages((prev) =>
            prev.map((p) => (p.id === pageId ? { ...p, rotationDelta: (p.rotationDelta + 90) % 360 } : p))
        )
    }

    function handleDeletePage(pageId: string) {
        setPages((prev) => {
            const next = prev.filter((p) => p.id !== pageId)
            if (activePageId === pageId) setActivePageId(next[0]?.id ?? null)
            return next
        })
        recordHistory()
        setElements((prev) => prev.filter((el) => el.pageId !== pageId))
    }

    function handleMovePage(pageId: string, direction: -1 | 1) {
        setPages((prev) => {
            const index = prev.findIndex((p) => p.id === pageId)
            const target = index + direction
            if (target < 0 || target >= prev.length) return prev
            const next = [...prev]
                ;[next[index], next[target]] = [next[target], next[index]]
            return next
        })
    }

    async function handleExport() {
        if (!file) return
        setIsExporting(true)
        setError(null)
        setNotice(null)

        try {
            const buffer = await file.arrayBuffer()
            const report = { replacedCharacters: 0 }
            const bytes = await exportEditedPdf(buffer, pages, elements, report)
            downloadBlob(pdfBytesToBlob(bytes), replaceExtension(file.name, "edited.pdf"))
            if (report.replacedCharacters > 0) {
                setNotice(
                    `${report.replacedCharacters} character(s) aren't supported yet (e.g. emoji, or scripts other than English and Hindi) and were replaced with "?".`
                )
            }
        } catch (err) {
            setError(friendlyPdfError(err, "Could not export this PDF.", { keepUnknown: true }))
        } finally {
            setIsExporting(false)
        }
    }

    if (!file) {
        return (
            <div className="rounded-3xl border border-border/60 bg-card p-4 sm:p-6">
                <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Edit PDF Online</h1>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    Edit existing text, add new text, images, shapes, and drawings to any PDF, then manage pages
                    and export.
                </p>
                <div className="mt-6">
                    <PdfDropzone onFileSelect={handleFileSelect} />
                </div>
                {isLoadingFile && <p className="mt-3 text-sm text-muted-foreground">Reading PDF...</p>}
                {(error || engineError) && <p className="mt-3 text-sm text-destructive">{error || engineError}</p>}
            </div>
        )
    }

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-3 sm:p-4">
            <style>{DEVANAGARI_FONT_FACE_CSS}</style>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                <div className="flex flex-wrap items-center gap-1">
                    {TOOLS.map((t) => (
                        <Button
                            key={t.value}
                            type="button"
                            variant={tool === t.value ? "secondary" : "ghost"}
                            size="sm"
                            className="rounded-full"
                            onClick={() => handleToolSelect(t.value)}
                            title={t.label}
                        >
                            <t.icon />
                            <span className="hidden sm:inline">{t.label}</span>
                        </Button>
                    ))}
                    <input
                        ref={imageInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            const chosen = e.target.files?.[0]
                            if (chosen) handleImageFileChosen(chosen)
                            e.target.value = ""
                        }}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="rounded-full"
                        onClick={undo}
                        disabled={historySize.past === 0}
                        title="Undo (Ctrl/Cmd+Z)"
                    >
                        <Undo2 />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="rounded-full"
                        onClick={redo}
                        disabled={historySize.future === 0}
                        title="Redo (Ctrl/Cmd+Shift+Z)"
                    >
                        <Redo2 />
                    </Button>
                    <Button type="button" variant="ghost" size="sm" className="rounded-full" onClick={handleClear}>
                        Start over
                    </Button>
                    <Button type="button" size="sm" className="rounded-full" onClick={handleExport} disabled={isExporting}>
                        {isExporting ? <Loader2 className="animate-spin" /> : <Download />}
                        {isExporting ? "Exporting..." : "Download PDF"}
                    </Button>
                </div>
            </div>

            {selectedElement && (
                <div className="flex flex-wrap items-center gap-3 border-b border-border/60 py-2">
                    {selectedElement.type === "text" && (
                        <>
                            <input
                                type="color"
                                value={selectedElement.color}
                                onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                                className="h-7 w-9 cursor-pointer rounded border border-border/60 bg-transparent"
                            />
                            <div className="flex items-center gap-1">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon-sm"
                                    className="rounded-full"
                                    onClick={() =>
                                        updateElement(selectedElement.id, {
                                            fontSize: Math.max(8, selectedElement.fontSize - 2),
                                        })
                                    }
                                >
                                    -
                                </Button>
                                <span className="w-8 text-center text-xs">{selectedElement.fontSize}</span>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon-sm"
                                    className="rounded-full"
                                    onClick={() =>
                                        updateElement(selectedElement.id, {
                                            fontSize: Math.min(120, selectedElement.fontSize + 2),
                                        })
                                    }
                                >
                                    +
                                </Button>
                            </div>
                            <Button
                                type="button"
                                variant={selectedElement.bold ? "secondary" : "outline"}
                                size="icon-sm"
                                className="rounded-full"
                                title="Bold"
                                onClick={() => updateElement(selectedElement.id, { bold: !selectedElement.bold })}
                            >
                                <Bold />
                            </Button>
                            <Button
                                type="button"
                                variant={selectedElement.italic ? "secondary" : "outline"}
                                size="icon-sm"
                                className="rounded-full"
                                title="Italic"
                                onClick={() => updateElement(selectedElement.id, { italic: !selectedElement.italic })}
                            >
                                <Italic />
                            </Button>
                            <Button
                                type="button"
                                variant={selectedElement.underline ? "secondary" : "outline"}
                                size="icon-sm"
                                className="rounded-full"
                                title="Underline"
                                onClick={() => updateElement(selectedElement.id, { underline: !selectedElement.underline })}
                            >
                                <Underline />
                            </Button>
                            <select
                                value={selectedElement.fontFamily ?? "sans"}
                                onChange={(e) =>
                                    updateElement(selectedElement.id, { fontFamily: e.target.value as FontFamily })
                                }
                                className="h-7 rounded-full border border-border/60 bg-background px-2 text-xs"
                                title="Font"
                            >
                                {FONT_FAMILIES.map((f) => (
                                    <option key={f.value} value={f.value}>
                                        {f.label}
                                    </option>
                                ))}
                            </select>
                            {selectedElement.coverId && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="rounded-full"
                                    onClick={() => deleteElement(selectedElement.id)}
                                    title="Undo this edit and show the original text again"
                                >
                                    Restore original
                                </Button>
                            )}
                        </>
                    )}

                    {(selectedElement.type === "whiteout" || selectedElement.type === "highlight") && (
                        <label className="flex items-center gap-2 text-xs text-muted-foreground">
                            {selectedElement.type === "whiteout" ? "Cover colour" : "Highlight colour"}
                            <input
                                type="color"
                                value={selectedElement.color || "#ffffff"}
                                onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                                className="h-7 w-9 cursor-pointer rounded border border-border/60 bg-transparent"
                            />
                        </label>
                    )}

                    {(selectedElement.type === "rect" || selectedElement.type === "ellipse") && (
                        <>
                            <input
                                type="color"
                                value={selectedElement.color}
                                onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                                className="h-7 w-9 cursor-pointer rounded border border-border/60 bg-transparent"
                            />
                            <Button
                                type="button"
                                variant={selectedElement.filled ? "secondary" : "outline"}
                                size="sm"
                                className="rounded-full"
                                onClick={() => updateElement(selectedElement.id, { filled: !selectedElement.filled })}
                            >
                                Filled
                            </Button>
                        </>
                    )}

                    {(selectedElement.type === "line" || selectedElement.type === "draw") && (
                        <input
                            type="color"
                            value={selectedElement.color}
                            onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                            className="h-7 w-9 cursor-pointer rounded border border-border/60 bg-transparent"
                        />
                    )}

                    <span className="text-xs text-muted-foreground">Press Delete to remove</span>
                </div>
            )}

            <div className="mt-3 flex flex-col gap-3 lg:flex-row">
                {pdfjsLib && (
                    <PdfEditorPagesPanel
                        pdfjsLib={pdfjsLib}
                        file={file}
                        pages={pages}
                        activePageId={activePageId ?? ""}
                        onSelectPage={(id) => {
                            setActivePageId(id)
                            setSelectedElementId(null)
                        }}
                        onRotatePage={handleRotatePage}
                        onDeletePage={handleDeletePage}
                        onMovePage={handleMovePage}
                    />
                )}

                <div className={cn("min-w-0 flex-1 overflow-x-auto py-2")}>
                    {pdfjsLib && activePage ? (
                        <PdfEditorCanvas
                            pdfjsLib={pdfjsLib}
                            file={file}
                            page={activePage}
                            elements={pageElements}
                            tool={tool}
                            pendingImage={pendingImage}
                            selectedElementId={selectedElementId}
                            onSelectElement={setSelectedElementId}
                            onCreateElement={createElement}
                            onUpdateElement={updateElement}
                            onDeleteElement={deleteElement}
                            onToolConsumed={handleToolConsumed}
                        />
                    ) : (
                        <p className="p-6 text-sm text-muted-foreground">Loading editor...</p>
                    )}
                </div>
            </div>

            {(error || engineError) && <p className="mt-2 text-sm text-destructive">{error || engineError}</p>}
            {notice && <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">{notice}</p>}

            <p className="mt-2 text-xs text-muted-foreground">
                {tool === "select" &&
                    "Click an element to select, drag to move, corner handles to resize. Ctrl/Cmd+Z to undo."}
                {tool === "edit-text" &&
                    "Click any highlighted text to edit it in place — its font, weight, colour and background are kept. Clear the box to delete the text; \"Restore original\" brings it back."}
                {tool === "draw" && "Draw freehand — handy for signing. Switch to Select to move it."}
                {tool === "highlight" && "Click and drag over text to highlight it."}
                {tool === "whiteout" && "Click and drag to cover content — the cover matches the page colour behind it."}
                {!["select", "edit-text", "draw", "highlight", "whiteout"].includes(tool) &&
                    `Click${["rect", "ellipse", "line"].includes(tool) ? " and drag" : ""} on the page to place a ${tool}.`}
            </p>
        </div>
    )
}
