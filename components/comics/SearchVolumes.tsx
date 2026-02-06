"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { searchVolumes } from "@/app/actions/comic.actions"

export function SearchVolumes({ onResults }) {
    const [query, setQuery] = useState("")
    const [loading, setLoading] = useState(false)

    async function handleSearch() {
        setLoading(true)
        const results = await searchVolumes(query)
        onResults(results || [])
        setLoading(false)
    }

    return (
        <div className="flex gap-2">
            <Input
                placeholder="Search for a comic series"
                value={query}
                onChange={e => setQuery(e.target.value)}
            />
            <Button onClick={handleSearch} disabled={loading}>
                {loading ? "Searching..." : "Search"}
            </Button>
        </div>
    )
}