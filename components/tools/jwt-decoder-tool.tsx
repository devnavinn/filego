"use client"

import { useMemo, useState } from "react"

import { Textarea } from "@/components/ui/textarea"

type DecodedJwt = {
    header: Record<string, unknown>
    payload: Record<string, unknown>
    hasSignature: boolean
    /** Whether `exp` was in the past when the token was decoded; null without an `exp` claim. */
    isExpired: boolean | null
}

/** Decodes one base64url JWT segment as UTF-8 JSON. */
function decodeSegment(segment: string): Record<string, unknown> {
    const base64 = segment.replace(/-/g, "+").replace(/_/g, "/")
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4)
    const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0))
    const value: unknown = JSON.parse(new TextDecoder().decode(bytes))
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        throw new Error("Segment is not a JSON object")
    }
    return value as Record<string, unknown>
}

function decodeJwt(token: string): DecodedJwt | null {
    const parts = token.trim().replace(/^Bearer\s+/i, "").split(".")
    if (parts.length < 2) return null

    try {
        const payload = decodeSegment(parts[1])
        return {
            header: decodeSegment(parts[0]),
            payload,
            hasSignature: Boolean(parts[2]),
            isExpired: typeof payload.exp === "number" ? payload.exp * 1000 < Date.now() : null,
        }
    } catch {
        return null
    }
}

const TIME_CLAIMS = [
    { key: "iat", label: "Issued at" },
    { key: "nbf", label: "Not valid before" },
    { key: "exp", label: "Expires" },
] as const

export function JwtDecoderTool() {
    const [token, setToken] = useState("")

    const decoded = useMemo(() => decodeJwt(token), [token])

    const timeRows = decoded
        ? TIME_CLAIMS.flatMap(({ key, label }) => {
              const value = decoded.payload[key]
              return typeof value === "number" ? [{ key, label, date: new Date(value * 1000) }] : []
          })
        : []

    const isExpired = decoded?.isExpired

    return (
        <div className="rounded-3xl border border-border/60 bg-card p-6">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">JWT Decoder</h1>
            <p className="mt-2 text-muted-foreground">
                Paste a JWT to see its header, payload and expiry. Decoding happens in your browser; the signature is
                not verified.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Textarea
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Paste JWT token here (eyJhbGciOi...)"
                    className="min-h-56 rounded-2xl font-mono text-xs"
                    spellCheck={false}
                />

                <div className="space-y-4">
                    {!decoded ? (
                        <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-sm text-muted-foreground">
                            {token.trim()
                                ? "This doesn't look like a valid JWT. A JWT has three parts separated by dots."
                                : "The decoded header and payload will appear here."}
                        </div>
                    ) : (
                        <>
                            {timeRows.length > 0 && (
                                <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-sm">
                                    <dl className="space-y-1">
                                        {timeRows.map((row) => (
                                            <div key={row.key} className="flex flex-wrap justify-between gap-2">
                                                <dt className="text-muted-foreground">
                                                    {row.label} ({row.key})
                                                </dt>
                                                <dd className="font-medium">{row.date.toLocaleString()}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                    {isExpired !== null && isExpired !== undefined && (
                                        <p
                                            className={
                                                isExpired
                                                    ? "mt-2 font-medium text-destructive"
                                                    : "mt-2 font-medium text-emerald-600"
                                            }
                                        >
                                            {isExpired ? "This token has expired." : "This token has not expired yet."}
                                        </p>
                                    )}
                                </div>
                            )}

                            {(
                                [
                                    ["Header", decoded.header],
                                    ["Payload", decoded.payload],
                                ] as const
                            ).map(([label, value]) => (
                                <div key={label} className="rounded-2xl border border-border/60 bg-muted/30 p-4">
                                    <p className="mb-2 text-sm font-medium">{label}</p>
                                    <pre className="overflow-x-auto whitespace-pre-wrap text-xs text-muted-foreground">
                                        {JSON.stringify(value, null, 2)}
                                    </pre>
                                </div>
                            ))}

                            {!decoded.hasSignature && (
                                <p className="text-xs text-muted-foreground">
                                    This token has no signature part (alg: none or a truncated token).
                                </p>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
