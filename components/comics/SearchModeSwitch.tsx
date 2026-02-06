"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type SearchMode = "series" | "artist" | "character"

export function SearchModeSwitch({
                                     mode,
                                     onChange,
                                 }: {
    mode: SearchMode
    onChange: (m: SearchMode) => void
}) {
    return (
        <div className="flex flex-col gap-2">
            <h2 className="font-semibold">Search Mode</h2>

            <ToggleGroup
                type="single"
                value={mode}
                onValueChange={(v) => v && onChange(v as SearchMode)}
                className="flex gap-2"
            >
                <ToggleGroupItem value="series">Series</ToggleGroupItem>
                <ToggleGroupItem value="artist">Artist</ToggleGroupItem>
                <ToggleGroupItem value="character">Character</ToggleGroupItem>
            </ToggleGroup>
        </div>
    )
}