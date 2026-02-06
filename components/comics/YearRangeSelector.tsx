"use client"

import { Input } from "@/components/ui/input"

export function YearRangeSelector({ startYear, endYear, onChange }) {
    return (
        <div className="flex flex-col gap-2">
            <h2 className="font-semibold">Year Range</h2>

            <div className="flex items-center gap-2">
                <Input
                    type="number"
                    value={startYear}
                    onChange={(e) => onChange(Number(e.target.value), endYear)}
                    className="w-24"
                />
                <span>–</span>
                <Input
                    type="number"
                    value={endYear}
                    onChange={(e) => onChange(startYear, Number(e.target.value))}
                    className="w-24"
                />
            </div>

            <p className="text-xs text-muted-foreground">
                Shuffle will only pick covers from issues within this year range.
            </p>
        </div>
    )
}