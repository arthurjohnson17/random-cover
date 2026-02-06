// app/issue/[id]/page.tsx
import { getIssue, getVariantCovers } from "@/app/actions/comic.actions"
import Image from "next/image"

export default async function IssuePage({ params }: { params: { id: string } }) {
    const issueId = Number(params.id)
    const issue = await getIssue(issueId)
    const variants = await getVariantCovers(issueId)

    return (
        <main className="max-w-3xl mx-auto p-8 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">
                {issue.volume?.name} #{issue.issue_number}
            </h1>
            <p className="text-muted-foreground">
                {issue.cover_date}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {variants.map((v: any, i: number) => (
                    <Image
                        key={i}
                        src={v.url}
                        alt="Variant"
                        width={200}
                        height={300}
                        className="rounded shadow"
                    />
                ))}
            </div>
        </main>
    )
}