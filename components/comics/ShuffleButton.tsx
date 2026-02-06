"use client"

import { Button } from "@/components/ui/button"

export function ShuffleButton({ onClick, loading }) {
    return (
        <Button onClick={onClick} disabled={loading}>
            {loading ? "Loading..." : "Shuffle"}
        </Button>
    )
}