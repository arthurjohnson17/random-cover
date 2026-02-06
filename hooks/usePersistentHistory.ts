import { useEffect, useState } from "react"

export function usePersistentHistory(key = "cover-history") {
    const [history, setHistory] = useState<any[]>([])

    useEffect(() => {
        const saved = localStorage.getItem(key)
        if (saved) setHistory(JSON.parse(saved))
    }, [key])

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(history))
    }, [key, history])

    return [history, setHistory] as const
}