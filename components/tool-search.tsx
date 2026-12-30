"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronDown, Search, Sparkles, X } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { searchTools } from "@/lib/tool-search"
import { categoryIconMap, findToolBySlug, getAllTools, type SearchableTool } from "@/lib/tools-data"

const MAX_RESULTS = 8

const TOTAL_TOOL_COUNT = getAllTools().length

/** Offered when nothing matches. */
const SUGGESTED_TOOLS = ["pdf-compress", "pdf-merge", "image-compressor", "background-remover"]
    .map(findToolBySlug)
    .filter((tool): tool is SearchableTool => tool !== null)

const toolHref = (tool: SearchableTool) => `/tools/${tool.categorySlug}/${tool.slug}`

type ToolSearchProps = {
    variant?: "nav" | "hero"
    className?: string
    placeholder?: string
}

export function ToolSearch({ variant = "nav", className, placeholder }: ToolSearchProps) {
    const [query, setQuery] = useState("")
    const [open, setOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    const [showAll, setShowAll] = useState(false)
    const [activeIndex, setActiveIndex] = useState(0)
    const router = useRouter()
    const listId = useId()

    const matches = useMemo(() => searchTools(query), [query])
    const results = showAll ? matches : matches.slice(0, MAX_RESULTS)
    const options = results.length > 0 ? results : SUGGESTED_TOOLS

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setOpen(false)
            }
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") setOpen(false)
        }

        document.addEventListener("mousedown", handleClickOutside)
        document.addEventListener("keydown", handleEscape)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
            document.removeEventListener("keydown", handleEscape)
        }
    }, [])

    const showPanel = open && query.trim().length > 0

    function updateQuery(value: string) {
        setQuery(value)
        setOpen(true)
        setShowAll(false)
        setActiveIndex(0)
    }

    function moveTo(next: number) {
        setActiveIndex(next)
        document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: "nearest" })
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        // Enter and arrows belong to the keyboard while it is composing (Hindi, Japanese…)
        if (!showPanel || results.length === 0 || event.nativeEvent.isComposing) return

        if (event.key === "ArrowDown") {
            event.preventDefault()
            moveTo((activeIndex + 1) % options.length)
        } else if (event.key === "ArrowUp") {
            event.preventDefault()
            moveTo((activeIndex - 1 + options.length) % options.length)
        } else if (event.key === "Enter") {
            event.preventDefault()
            setOpen(false)
            router.push(toolHref(options[activeIndex]))
        }
    }

    return (
        <div ref={containerRef} className={cn("relative w-full", className)}>
            <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={query}
                    onChange={(e) => updateQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setOpen(true)}
                    placeholder={placeholder ?? `Search ${TOTAL_TOOL_COUNT}+ tools…`}
                    className={cn(
                        "rounded-full pl-9",
                        variant === "hero" ? "h-12 text-base pr-9" : "h-9 pr-9"
                    )}
                    aria-label="Search tools"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={showPanel}
                    aria-controls={showPanel ? listId : undefined}
                    aria-activedescendant={showPanel && results.length > 0 ? `${listId}-${activeIndex}` : undefined}
                    autoComplete="off"
                />
                {query ? (
                    <button
                        type="button"
                        onClick={() => {
                            setQuery("")
                            setOpen(false)
                        }}
                        className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                        aria-label="Clear search"
                    >
                        <X className="h-4 w-4" />
                    </button>
                ) : null}
            </div>

            {showPanel ? (
                <div className="absolute top-full left-0 z-50 mt-2 w-full min-w-[320px] overflow-hidden rounded-2xl border border-border/60 bg-card text-left shadow-xl">
                    {results.length === 0 ? (
                        <p className="px-4 pt-3 pb-1 text-xs text-muted-foreground" role="status">
                            No tools found for &ldquo;{query.trim()}&rdquo;. Try one of these, or{" "}
                            <Link href="/tools" onClick={() => setOpen(false)} className="font-medium text-foreground underline">
                                browse all tools
                            </Link>
                            .
                        </p>
                    ) : null}

                    <div id={listId} role="listbox" aria-label="Tools" className="max-h-[60vh] overflow-y-auto p-1.5">
                        {options.map((tool, i) => {
                            const Icon = categoryIconMap[tool.categorySlug] ?? Sparkles
                            const active = results.length > 0 && i === activeIndex

                            return (
                                <Link
                                    key={`${tool.categorySlug}-${tool.slug}`}
                                    id={`${listId}-${i}`}
                                    role="option"
                                    aria-selected={active}
                                    href={toolHref(tool)}
                                    onClick={() => setOpen(false)}
                                    onMouseMove={() => setActiveIndex(i)}
                                    className={cn(
                                        "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-muted",
                                        active && "bg-muted"
                                    )}
                                >
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted">
                                        <Icon className="h-3.5 w-3.5 text-foreground" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-xs font-medium text-foreground">
                                            {tool.name}
                                        </span>
                                        <span className="block truncate text-[11px] text-muted-foreground">
                                            {tool.shortDescription}
                                        </span>
                                    </span>
                                    <Badge
                                        variant="secondary"
                                        className="hidden shrink-0 rounded-full text-[10px] sm:inline-flex"
                                    >
                                        {tool.categoryTitle}
                                    </Badge>
                                </Link>
                            )
                        })}
                    </div>

                    {matches.length > results.length ? (
                        <button
                            type="button"
                            onClick={() => setShowAll(true)}
                            className="flex w-full items-center justify-between border-t border-border/60 bg-muted/30 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                        >
                            Show all {matches.length} results
                            <ChevronDown className="h-3.5 w-3.5" />
                        </button>
                    ) : null}
                </div>
            ) : null}
        </div>
    )
}
