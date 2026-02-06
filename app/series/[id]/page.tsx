// app/series/[id]/page.tsx
import { getVolume } from "@/app/actions/comic.actions"
import Link from "next/link"

export default async function SeriesPage({ params }: { params: { id: string } }) {
    const volumeId = Number(params.id)
    const volume = await getVolume(volumeId)

    return (
        <main className="max-w-3xl mx-auto p-8 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">{volume.name}</h1>
            <p className="text-muted-foreground">
                {volume.publisher?.name} • {volume.start_year}
            </p>

            <h2 className="font-semibold mt-4">Issues</h2>
            <ul className="list-disc pl-5">
                {volume.issues?.map((issue: any) => (
                    <li key={issue.id}>
                        <Link href={`/issue/${issue.id}`}>
                            {issue.name || `Issue #${issue.issue_number}`}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    )
}