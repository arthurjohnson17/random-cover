"use client"

import { Checkbox } from "@/components/ui/checkbox"

export function ResultMultiSelect({ results, mode, selected, onChange }) {
    if (!results.length) return null

    const label =
        mode === "series"
            ? "Select series"
            : mode === "artist"
                ? "Select artists"
                : "Select characters"

    function toggle(id: number) {
        if (selected.includes(id)) {
            onChange(selected.filter((x) => x !== id))
        } else {
            onChange([...selected, id])
        }
    }

    return (
        <div className="flex flex-col gap-3">
            <h2 className="font-semibold">{label}</h2>

            <div className="flex flex-col gap-2 border rounded p-3 max-h-64 overflow-y-auto">
                {results.map((r) => (
                    <label key={r.id} className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                            checked={selected.includes(r.id)}
                            onCheckedChange={() => toggle(r.id)}
                        />
                        <span>
              {mode === "series" && `${r.name} (${r.start_year})`}
                            {mode !== "series" && r.name}
            </span>
                    </label>
                ))}
            </div>
        </div>
    )
}