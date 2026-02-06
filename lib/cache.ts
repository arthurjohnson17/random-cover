// Simple in-memory cache (per server instance)
const cache = new Map<string, any>()

export function cacheGet<T>(key: string): T | null {
    return cache.get(key) ?? null
}

export function cacheSet(key: string, value: any) {
    cache.set(key, value)
}