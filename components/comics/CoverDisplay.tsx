"use client"

import Image from "next/image"
import { Skeleton } from "@/components/ui/skeleton"

export function CoverDisplay({ cover, loading }) {
    if (loading) {
        return (
            <div className="flex flex-col items-center gap-4">
                <Skeleton className="w-[400px] h-[600px] rounded" />
                <Skeleton className="w-40 h-6" />
            </div>
        )
    }

    if (!cover) return null

    return (
        <div className="flex flex-col items-center gap-4 fade-in">
            <Image
                src={cover.url}
                alt="Comic Cover"
                width={400}
                height={600}
                className="rounded shadow-lg"
            />
            <p className="text-muted-foreground">
                {cover.artist ? `Cover by ${cover.artist}` : "Artist unknown"}
            </p>
        </div>
    )
}