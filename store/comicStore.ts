import { create } from "zustand"

export const useComicStore = create(set => ({
    volumes: [],
    covers: [],
    artists: [],
    history: [],
    currentCover: null,

    setVolumes: volumes => set({ volumes }),
    setCovers: covers => set({ covers }),
    setArtists: artists => set({ artists }),
    setHistory: history => set({ history }),
    setCurrentCover: currentCover => set({ currentCover }),
}))