"use client"

import { useState } from "react"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

export function ResultSelect({
                                 results,
                                 mode,
                                 onSelect,
                             }: {
    results: any[]
    mode: "series" | "artist" | "character"
    onSelect: (id: string) => void
}) {
    if (!results.length) return null

    const label =
        mode === "series"
            ? "Select a series"
            : mode === "artist"
                ? "Select an artist"
                : "Select a character"

    return (
        <div className="flex flex-col gap-2">
            <h2 className="font-semibold">{label}</h2>

            <Select onValueChange={onSelect}>
                <SelectTrigger>
                    <SelectValue placeholder={label} />
                </SelectTrigger>

                <SelectContent>
                    {results.map((r) => (
                        <SelectItem key={r.id} value={String(r.id)}>
                            {mode === "series" && `${r.name} (${r.start_year})`}
                            {mode === "artist" && r.name}
                            {mode === "character" && r.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}