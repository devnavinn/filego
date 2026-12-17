import { aiToolsContent } from "./ai-tools"
import {
    archiveToolsContent,
    developerToolsContent,
    securityToolsContent,
} from "./developer-security-archive-tools"
import { documentOfficeToolsContent } from "./document-office-tools"
import { imageToolsContent } from "./image-tools"
import { audioToolsContent, videoToolsContent } from "./media-tools"
import { pdfToolsContent } from "./pdf-tools"
import type { ToolContent } from "./types"

export type { ToolContent } from "./types"

const toolContent: Record<string, ToolContent> = {
    ...pdfToolsContent,
    ...imageToolsContent,
    ...documentOfficeToolsContent,
    ...videoToolsContent,
    ...audioToolsContent,
    ...developerToolsContent,
    ...securityToolsContent,
    ...archiveToolsContent,
    ...aiToolsContent,
}

export function getToolContent(toolSlug: string): ToolContent | undefined {
    return toolContent[toolSlug]
}
