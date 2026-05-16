import { useMemo, useState, useTransition } from 'react'
import Fuse, { type FuseResult } from 'fuse.js'
import { ALL_PATTERNS } from '../data/patterns'
import type { Pattern } from '../types'

const fuse = new Fuse(ALL_PATTERNS, {
  keys: [
    { name: 'problem',     weight: 0.6 },
    { name: 'solution',    weight: 0.25 },
    { name: 'subcategory', weight: 0.1 },
    { name: 'category',    weight: 0.05 },
  ],
  threshold: 0.4,
  includeScore: true,
  includeMatches: true,
  minMatchCharLength: 2,
  ignoreLocation: true,
})

export function useSearch() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>('20 · Más usados en la industria')
  const [isPending, startTransition] = useTransition()

  const isFiltering = query.trim().length > 0

  const rawResults: FuseResult<Pattern>[] = useMemo(() => {
    if (!isFiltering) return []
    return fuse.search(query)
  }, [query, isFiltering])

  // When no query → show everything; when query → show ranked matches
  const baseResults: Pattern[] = useMemo(
    () => (isFiltering ? rawResults.map((r) => r.item) : ALL_PATTERNS),
    [isFiltering, rawResults],
  )

  const results: Pattern[] = useMemo(() => {
    if (!activeCategory) return baseResults
    return baseResults.filter((p) => p.category === activeCategory)
  }, [baseResults, activeCategory])

  const groupedResults = useMemo(() => {
    const map = new Map<string, Pattern[]>()
    for (const p of results) {
      const list = map.get(p.category) ?? []
      list.push(p)
      map.set(p.category, list)
    }
    return map
  }, [results])

  // Category counts always reflect the unfiltered base (so chips show totals)
  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of baseResults) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1)
    }
    return map
  }, [baseResults])

  const handleQuery = (value: string) => {
    startTransition(() => {
      setQuery(value)
      setActiveCategory(null)
    })
  }

  return {
    query,
    setQuery: handleQuery,
    results,
    groupedResults,
    categoryCounts,
    activeCategory,
    setActiveCategory,
    isSearching: isPending,
    isFiltering,
    totalMatches: isFiltering ? results.length : ALL_PATTERNS.length,
    isEmpty: isFiltering && results.length === 0,
  }
}
