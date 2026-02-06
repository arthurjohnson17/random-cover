"use client"

import Image from "next/image"

export function Gallery({ covers }) {
    if (!covers.length) return null

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            {covers.map((c, i) => (
                <Image
                    key={i}
                    src={c.url}
                    alt="Cover"
                    width={200}
                    height={300}
                    className="rounded shadow fade-in"
                />
            ))}
        </div>
    )
}