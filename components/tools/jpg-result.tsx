import { Check, Download, ImageOff } from "lucide-react"

import type { ImageLimits } from "@/components/tools/image-limit-fields"
import { Button } from "@/components/ui/button"
import { downloadBlob } from "@/lib/image-tool-utils"
import { formatBytes } from "@/lib/image-utils"

type JpgResultProps = {
    result: { blob: Blob; url: string } | null
    limits: ImageLimits
    /** What the file is, in lower case, e.g. "signature". */
    label: string
    filename: string
    emptyText: string
    /** The picture had to be stretched to reach the size. */
    enlarged?: boolean
}

/** The finished file with its size checks and download button. */
export function JpgResult({ result, limits, label, filename, emptyText, enlarged = false }: JpgResultProps) {
    const { width, height, minKb, maxKb } = limits

    return (
        <div className="min-w-0 space-y-3">
            <p className="text-sm font-medium">Result</p>
            <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border border-border/60 bg-muted/30 p-6">
                {result ? (
                    <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={result.url}
                            alt={`Resized ${label}`}
                            className="max-h-72 max-w-full border border-border/60 object-contain"
                        />
                        <ul className="space-y-1 text-xs">
                            {[
                                `${width} x ${height} px`,
                                `${formatBytes(result.blob.size)} (allowed: ${minKb} to ${maxKb} KB)`,
                                "JPG format",
                            ].map((line) => (
                                <li key={line} className="flex items-center gap-2">
                                    <Check className="size-3.5 shrink-0 text-primary" />
                                    {line}
                                </li>
                            ))}
                        </ul>
                        {enlarged && (
                            <p className="text-center text-xs text-muted-foreground">
                                Your picture is smaller than the size needed, so it may look soft. Zoom out or use a larger
                                picture.
                            </p>
                        )}
                        <Button
                            type="button"
                            className="w-full rounded-full"
                            onClick={() => downloadBlob(result.blob, filename)}
                        >
                            <Download />
                            Download {label}
                        </Button>
                    </>
                ) : (
                    <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                        <ImageOff className="h-8 w-8" />
                        <p className="text-xs">{emptyText}</p>
                    </div>
                )}
            </div>
        </div>
    )
}
