"use client"

import {
    Select, SelectTrigger, SelectValue,
    SelectContent, SelectItem
} from "@/components/ui/select"

export function VolumeSelect({ volumes, onSelect }) {
    if (!volumes.length) return null

    return (
        <div className="flex flex-col gap-2">
            <h2 className="font-semibold">Select a Volume</h2>

            <Select onValueChange={onSelect}>
                <SelectTrigger>
                    <SelectValue placeholder="Choose a series" />
                </SelectTrigger>
                <SelectContent>
                    {volumes.map(v => (
                        <SelectItem key={v.id} value={String(v.id)}>
                            {v.name} ({v.start_year})
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}