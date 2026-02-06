"use client"

import {
    Select, SelectTrigger, SelectValue,
    SelectContent, SelectItem
} from "@/components/ui/select"

export function ArtistSelect({ artists, selected, onChange }) {
    if (!artists.length) return null

    return (
        <div className="flex flex-col gap-2">
            <h2 className="font-semibold">Filter by Artist</h2>

            <Select value={selected} onValueChange={onChange}>
                <SelectTrigger>
                    <SelectValue placeholder="All artists" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Artists</SelectItem>
                    {artists.map(a => (
                        <SelectItem key={a} value={a}>
                            {a}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}