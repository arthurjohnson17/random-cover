"use client"

import {useCallback, useEffect, useMemo, useState} from "react"
import Link from "next/link"

import { ThemeToggle } from "@/components/theme/ThemeToggle"

import { SearchModeSwitch, SearchMode } from "@/components/comics/SearchModeSwitch"
import { SearchSeries } from "@/components/comics/SearchSeries"
import { SearchArtists } from "@/components/comics/SearchArtists"
import { SearchCharacters } from "@/components/comics/SearchCharacters"
import { YearRangeSelector } from "@/components/comics/YearRangeSelector"

import { CoverDisplay } from "@/components/comics/CoverDisplay"
import { ShuffleButton } from "@/components/comics/ShuffleButton"
import { Gallery } from "@/components/comics/Gallery"
import { VariantModal } from "@/components/comics/VariantModal"
import { ResultMultiSelect } from "@/components/comics/ResultMultiSelect"

import {
  filterIssuesByYearRange,
  getIssuesForSearchMode,
  getRandomCoverFromIssues,
  getVariantCovers,
} from "@/app/actions/comic.actions"

import { usePersistentList } from "@/hooks/usePersistentList"

export default function HomePage() {
  const [searchMode, setSearchMode] = useState<SearchMode>("series")

  const [results, setResults] = useState<any[]>([])
  const [selectedEntities, setSelectedEntities] = useState<number[]>([])

  const [issues, setIssues] = useState<any[]>([])
  const [startYear, setStartYear] = useState<number>(1980)
  const [endYear, setEndYear] = useState<number>(2025)

  const [currentCover, setCurrentCover] = useState<any | null>(null)
  const [loading, setLoading] = useState(false)

  const [history, setHistory] = usePersistentList<any>("cover-history", [])
  const [favorites, setFavorites] = usePersistentList<any>("cover-favorites", [])

  const [variantModalOpen, setVariantModalOpen] = useState(false)
  const [variantList, setVariantList] = useState<any[]>([])

  const isFavorite = useMemo(
      () => currentCover && favorites.some(f => f.url === currentCover.url),
      [currentCover, favorites]
  )

  function handleSearchResults(res: any[]) {
    setResults(res || [])
    setSelectedEntities([])
    setIssues([])
    setCurrentCover(null)
    setHistory([])
  }

  function handleYearChange(start: number, end: number) {
    setStartYear(start)
    setEndYear(end)
  }

  const loadIssuesForSelection = useCallback(async () => {
    if (selectedEntities.length === 0) return

    setLoading(true)

    let allIssues: any[] = []

    for (const id of selectedEntities) {
      const entityIssues = await getIssuesForSearchMode(searchMode, id)
      allIssues.push(...entityIssues)
    }

    const unique = Array.from(new Map(allIssues.map(i => [i.id, i])).values())
    setIssues(unique)

    const filtered = await filterIssuesByYearRange(unique, startYear, endYear)
    const issueIds = filtered.map(i => i.id)

    const random = await getRandomCoverFromIssues(issueIds)
    setCurrentCover(random || null)
    setHistory(random ? [random] : [])

    setLoading(false)
  }, [selectedEntities, searchMode, startYear, endYear])

  useEffect(() => {
    if (selectedEntities.length === 0) {
      setIssues([])
      setCurrentCover(null)
      return
    }

    loadIssuesForSelection()
  }, [selectedEntities, startYear, endYear, searchMode, loadIssuesForSelection])

  async function shuffle() {
    if (!issues.length) return
    setLoading(true)

    const filtered = filterIssuesByYearRange(issues, startYear, endYear)
    const issueIds = filtered.map(i => i.id)

    const cover = await getRandomCoverFromIssues(issueIds)
    setCurrentCover(cover || null)
    if (cover) setHistory(prev => [...prev, cover])

    setLoading(false)
  }

  async function viewVariants() {
    if (!currentCover?.issueId) return
    const variants = await getVariantCovers(currentCover.issueId)
    setVariantList(variants)
    setVariantModalOpen(true)
  }

  function toggleFavorite(cover: any) {
    setFavorites(prev => {
      const exists = prev.some(f => f.url === cover.url)
      if (exists) return prev.filter(f => f.url !== cover.url)
      return [...prev, cover]
    })
  }

  return (
      <main className="max-w-4xl mx-auto p-6 md:p-8 flex flex-col gap-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Comic Cover Explorer</h1>
            <p className="text-sm text-muted-foreground">
              Search by series, artist, or character. Multi‑select, filter by year, shuffle covers, explore variants, and save favorites.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <SearchModeSwitch mode={searchMode} onChange={setSearchMode} />

        {searchMode === "series" && (
            <SearchSeries onResults={handleSearchResults} />
        )}
        {searchMode === "artist" && (
            <SearchArtists onResults={handleSearchResults} />
        )}
        {searchMode === "character" && (
            <SearchCharacters onResults={handleSearchResults} />
        )}

        <YearRangeSelector
            startYear={startYear}
            endYear={endYear}
            onChange={handleYearChange}
        />

        <ResultMultiSelect
            results={results}
            mode={searchMode}
            selected={selectedEntities}
            onChange={setSelectedEntities}
        />

        <section className="flex flex-col items-center gap-4">
          <CoverDisplay cover={currentCover} loading={loading} />

          {currentCover && (
              <div className="flex flex-wrap gap-3 justify-center items-center">
                <ShuffleButton onClick={shuffle} loading={loading} />

                <button
                    className="underline text-sm"
                    onClick={viewVariants}
                >
                  View variants
                </button>

                <button
                    className="underline text-sm"
                    onClick={() => toggleFavorite(currentCover)}
                >
                  {isFavorite ? "Remove from favorites" : "Add to favorites"}
                </button>

                {searchMode === "series" && selectedEntities.length === 1 && (
                    <Link
                        href={`/series/${selectedEntities[0]}`}
                        className="underline text-sm text-muted-foreground"
                    >
                      View series overview
                    </Link>
                )}
              </div>
          )}
        </section>

        {history.length > 1 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold">Previously viewed</h2>
              <Gallery covers={history.slice(0, -1)} />
            </section>
        )}

        {favorites.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold">Favorites</h2>
              <Gallery covers={favorites} />
            </section>
        )}

        <VariantModal
            open={variantModalOpen}
            onClose={() => setVariantModalOpen(false)}
            variants={variantList}
        />
      </main>
  )
}