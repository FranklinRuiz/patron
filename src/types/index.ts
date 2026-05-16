export interface Pattern {
  id: string
  problem: string
  solution: string
  category: string
  categorySlug: string
  subcategory: string
  sectionNumber: number
}

export interface SearchResult {
  pattern: Pattern
  score: number
  matches?: readonly FuseMatch[]
}

export interface FuseMatch {
  indices: readonly [number, number][]
  key?: string
  refIndex?: number
  value?: string
}

export type CategoryFilter = string | null

export interface SearchState {
  query: string
  results: Pattern[]
  isSearching: boolean
  totalMatches: number
}
