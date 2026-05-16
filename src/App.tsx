import { Header } from './components/layout/Header'
import { SearchBar } from './components/search/SearchBar'
import { CategoryFilters } from './components/search/CategoryFilters'
import { ResultsList } from './components/results/ResultsList'
import { EmptyState } from './components/ui/EmptyState'
import { BackToTop } from './components/ui/BackToTop'
import { useSearch } from './hooks/useSearch'
import { ALL_PATTERNS, CATEGORIES } from './data/patterns'

function StatsBar({ isFiltering, matches }: { isFiltering: boolean; matches: number }) {
  return (
    <div className="flex items-center gap-2 text-[11px] text-ink-400 font-mono">
      <span>{ALL_PATTERNS.length} patrones · {CATEGORIES.length} categorías</span>
      {isFiltering && (
        <>
          <span>·</span>
          <span className={matches > 0 ? 'text-accent-600' : 'text-red-600'}>
            {matches} coincidencia{matches !== 1 ? 's' : ''}
          </span>
        </>
      )}
    </div>
  )
}

export default function App() {
  const {
    query,
    setQuery,
    groupedResults,
    categoryCounts,
    activeCategory,
    setActiveCategory,
    isSearching,
    isFiltering,
    totalMatches,
    isEmpty,
  } = useSearch()

  return (
    <div className="min-h-screen bg-paper-100 text-ink-700">
      <BackToTop />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-20">
        <Header />

        <main className="mt-4 space-y-5">
          {/* Título */}
          <div className="pt-4 pb-2 border-b border-paper-300">
            <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 tracking-tight">
              Describe tu problema,{' '}
              <span className="text-accent-600">encuentra el patrón</span>
            </h1>
            <p className="text-ink-500 text-sm mt-1.5">
              Escribe en el buscador y filtra entre {ALL_PATTERNS.length} patrones de software organizados en {CATEGORIES.length} categorías.
            </p>
          </div>

          {/* Buscador */}
          <div className="space-y-2">
            <SearchBar
              value={query}
              onChange={setQuery}
              isSearching={isSearching}
              resultCount={totalMatches}
            />
            <StatsBar isFiltering={isFiltering} matches={totalMatches} />
          </div>

          {/* Chips de categoría */}
          <CategoryFilters
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
            counts={categoryCounts}
            isFiltering={isFiltering}
          />

          {/* Resultados */}
          {!isEmpty && (
            <ResultsList
              groupedResults={groupedResults}
              query={query}
            />
          )}

          {isEmpty && <EmptyState query={query} />}
        </main>
      </div>
    </div>
  )
}
