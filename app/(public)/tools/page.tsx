import type { Metadata } from "next"

import { ToolsPage } from "@/components/tools-page"

export const metadata: Metadata = {
    title: "All Free Online Tools – PDF, Image, Video & Audio",
    description:
        "Browse every Filego tool: edit and compress PDFs, convert images, trim video and audio, open archives, format code, and use AI for text and photos.",
    alternates: { canonical: "https://www.filego.in/tools" },
}

export default function ToolsListingPage() {
    return <ToolsPage />
}