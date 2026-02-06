"use client"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import Image from "next/image"

export function VariantModal({ open, onClose, variants }) {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Variants</DialogTitle>
                </DialogHeader>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {variants.map((v, i) => (
                        <Image
                            key={i}
                            src={v.url}
                            alt="Variant"
                            width={200}
                            height={300}
                            className="rounded shadow fade-in"
                        />
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    )
}