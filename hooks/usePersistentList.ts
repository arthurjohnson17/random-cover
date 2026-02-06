// hooks/usePersistentList.ts
import { useEffect, useState } from "react"

export function usePersistentList<T = any>(key: string, initial: T[] = []) {
    const [list, setList] = useState<T[]>(initial)

    useEffect(() => {
        const saved = localStorage.getItem(key)
        if (saved) setList(JSON.parse(saved))
    }, [key])

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(list))
    }, [key, list])

    return [list, setList] as const
}