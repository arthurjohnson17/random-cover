"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { searchPeople } from "@/app/actions/comic.actions"

export function SearchArtists({ onResults }) {
    const [query, setQuery] = useState("")
    const [loading, setLoading] = useState(false)

    async function handleSearch() {
        if (!query.trim()) return
        setLoading(true)
        const results = await searchPeople(query)
        onResults(results || [])
        setLoading(false)
    }

    return (
        <div className="flex gap-2">
            <Input
                placeholder="Search for an artist"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <Button onClick={handleSearch} disabled={loading}>
                {loading ? "Searching..." : "Search"}
            </Button>
        </div>
    )
}