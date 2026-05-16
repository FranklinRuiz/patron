import { ResultsSection } from './ResultsSection'
import type { Pattern } from '../../types'

interface ResultsListProps {
  groupedResults: Map<string, Pattern[]>
  query: string
}

export function ResultsList({ groupedResults, query }: ResultsListProps) {
  const entries = [...groupedResults.entries()].sort(([a], [b]) => {
    const pinned = '20'
    const aNum = a.split('·')[0].trim()
    const bNum = b.split('·')[0].trim()
    if (aNum === pinned) return -1
    if (bNum === pinned) return 1
    return parseInt(aNum) - parseInt(bNum)
  })

  return (
    <div className="flex flex-col gap-8">
      {entries.map(([category, patterns]) => (
        <ResultsSection
          key={category}
          category={category}
          patterns={patterns}
          query={query}
        />
      ))}
    </div>
  )
}
