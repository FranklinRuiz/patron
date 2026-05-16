import { CATEGORY_COLORS } from '../../data/patterns'
import { PatternCard } from './PatternCard'
import { cn } from '../../lib/utils'
import type { Pattern } from '../../types'

interface ResultsSectionProps {
  category: string
  patterns: Pattern[]
  query: string
}

export function ResultsSection({ category, patterns, query }: ResultsSectionProps) {
  const sectionNum = parseInt(category.split('·')[0].trim())
  const colors = CATEGORY_COLORS[sectionNum] ?? CATEGORY_COLORS[1]
  const label = category.split('·')[1]?.trim() ?? category

  return (
    <section className="animate-slide-up">
      <div className="flex items-center gap-3 mb-3">
        <span className={cn('font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded', colors.bg, colors.text)}>
          {String(sectionNum).padStart(2, '0')}
        </span>
        <h2 className="text-sm font-semibold text-ink-700">{label}</h2>
        <span className="text-[11px] text-ink-400 font-mono">({patterns.length})</span>
        <div className="flex-1 h-px bg-paper-300" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {patterns.map((p) => (
          <PatternCard key={p.id} pattern={p} query={query} />
        ))}
      </div>
    </section>
  )
}
