"use server"

//
// ---------------------------------------------------------
// Comic Vine API Client Wrapper
// ---------------------------------------------------------
//

const API_KEY = process.env.COMICVINE_API_KEY
const BASE_URL = "https://comicvine.gamespot.com/api"

async function comicVine(endpoint: string, params: Record<string, any> = {}) {
    const url = new URL(`${BASE_URL}${endpoint}`)

    url.searchParams.set("api_key", API_KEY!)
    url.searchParams.set("format", "json")

    for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(key, String(value))
    }

    const res = await fetch(url.toString(), {
        headers: { "User-Agent": "ComicApp/1.0" },
        next: { revalidate: 60 * 60 }, // 1 hour cache
    })

    if (!res.ok) {
        throw new Error(`Comic Vine API error: ${res.status}`)
    }

    const data = await res.json()
    return data.results
}

//
// ---------------------------------------------------------
// Simple In-Memory Cache
// ---------------------------------------------------------
//

const cache = new Map<string, any>()

function cacheGet<T>(key: string): T | null {
    return cache.get(key) ?? null
}

function cacheSet(key: string, value: any) {
    cache.set(key, value)
}

//
// ---------------------------------------------------------
// SEARCH ACTIONS
// ---------------------------------------------------------
//

// Search by series (volumes)
export async function searchSeries(query: string) {
    return comicVine("/search/", {
        query,
        resources: "volume",
    })
}

// Search by artist (people)
export async function searchPeople(query: string) {
    return comicVine("/search/", {
        query,
        resources: "person",
    })
}

// Search by character
export async function searchCharacters(query: string) {
    return comicVine("/search/", {
        query,
        resources: "character",
    })
}

//
// ---------------------------------------------------------
// ISSUE FETCHING
// ---------------------------------------------------------
//

// Issues for a volume
export async function getIssuesForVolume(volumeId: number) {
    const cacheKey = `issues:volume:${volumeId}`
    const cached = cacheGet(cacheKey)
    if (cached) return cached

    const volume = await comicVine(`/volume/4050-${volumeId}/`)
    const issues = volume.issues || []

    cacheSet(cacheKey, issues)
    return issues
}

// Issues for an artist
export async function getIssuesByPerson(personId: number) {
    const cacheKey = `issues:person:${personId}`
    const cached = cacheGet(cacheKey)
    if (cached) return cached

    const person = await comicVine(`/person/4040-${personId}/`)
    const issues = person.issues || []

    cacheSet(cacheKey, issues)
    return issues
}

// Issues for a character
export async function getIssuesByCharacter(characterId: number) {
    const cacheKey = `issues:character:${characterId}`
    const cached = cacheGet(cacheKey)
    if (cached) return cached

    const character = await comicVine(`/character/4005-${characterId}/`)
    const issues = character.issues || []

    cacheSet(cacheKey, issues)
    return issues
}

//
// ---------------------------------------------------------
// YEAR RANGE FILTERING
// ---------------------------------------------------------
//

export async function filterIssuesByYearRange(
    issues: any[],
    startYear: number,
    endYear: number
) {
    return issues.filter(issue => {
        if (!issue.cover_date) return false
        const year = Number(issue.cover_date.split("-")[0])
        return year >= startYear && year <= endYear
    })
}

//
// ---------------------------------------------------------
// COVER + VARIANT FETCHING
// ---------------------------------------------------------
//

// Get issue details (includes variants)
export async function getIssue(issueId: number) {
    return comicVine(`/issue/4000-${issueId}/`)
}

// Extract variant covers for an issue
export async function getVariantCovers(issueId: number) {
    const cacheKey = `variants:${issueId}`
    const cached = cacheGet(cacheKey)
    if (cached) return cached

    const issue = await getIssue(issueId)

    const mainCover = issue.image
        ? {
            type: "main",
            url: issue.image.super_url,
            artist: issue.person_credits?.find(p => p.role === "Cover Artist")?.name,
            issueId,
        }
        : null

    const variantCovers =
        issue.variant_issues?.map(v => ({
            type: "variant",
            url: v.image?.super_url,
            artist: v.person_credits?.find(p => p.role === "Cover Artist")?.name,
            issueId,
        })) ?? []

    const all = [mainCover, ...variantCovers].filter(Boolean)

    cacheSet(cacheKey, all)
    return all
}

// Get covers for a list of issues
export async function getCoversForIssues(issueIds: number[]) {
    const covers = []

    for (const id of issueIds) {
        const variants = await getVariantCovers(id)
        covers.push(...variants)
    }

    return covers
}

//
// ---------------------------------------------------------
// RANDOM COVER SELECTION
// ---------------------------------------------------------
//

// Random cover from issues
export async function getRandomCoverFromIssues(issueIds: number[]) {
    const covers = await getCoversForIssues(issueIds)
    if (!covers.length) return null
    return covers[Math.floor(Math.random() * covers.length)]
}

// Random cover from a volume (legacy support)
export async function getRandomCoverFromVolume(volumeId: number) {
    const issues = await getIssuesForVolume(volumeId)
    const issueIds = issues.map(i => i.id)
    return getRandomCoverFromIssues(issueIds)
}

//
// ---------------------------------------------------------
// UNIFIED ENTRY POINT FOR ANY SEARCH MODE
// ---------------------------------------------------------
//

export async function getIssuesForSearchMode(
    mode: "series" | "artist" | "character",
    id: number
) {
    if (mode === "series") return getIssuesForVolume(id)
    if (mode === "artist") return getIssuesByPerson(id)
    if (mode === "character") return getIssuesByCharacter(id)
    return []
}