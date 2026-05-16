import { X } from 'lucide-react'
import { CATEGORIES, CATEGORY_COLORS } from '../../data/patterns'
import { cn } from '../../lib/utils'

interface CategoryFiltersProps {
  activeCategory: string | null
  onSelect: (category: string | null) => void
  counts: Map<string, number>
  isFiltering: boolean
}

export function CategoryFilters({ activeCategory, onSelect, counts, isFiltering }: CategoryFiltersProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {activeCategory && (
        <button
          onClick={() => onSelect(null)}
          className="inline-flex items-center gap-1 rounded-full border border-paper-400 bg-paper-200 px-2.5 py-1 text-[11px] font-medium text-ink-600 hover:bg-paper-300 transition-colors"
        >
          <X className="h-2.5 w-2.5" />
          Todas
        </button>
      )}

      {CATEGORIES.map((cat) => {
        const sectionNum = parseInt(cat.split('·')[0].trim())
        const colors = CATEGORY_COLORS[sectionNum] ?? CATEGORY_COLORS[1]
        const count = counts.get(cat) ?? 0
        const isActive = activeCategory === cat
        const dimmed = isFiltering && count === 0
        const label = cat.split('·')[1]?.trim() ?? cat

        return (
          <button
            key={cat}
            onClick={() => !dimmed && onSelect(isActive ? null : cat)}
            disabled={dimmed}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all duration-100',
              dimmed && 'opacity-30 cursor-not-allowed',
              isActive
                ? [colors.bg, colors.text, colors.border, 'shadow-sm']
                : !dimmed && [
                    'border-paper-300 bg-white text-ink-500',
                    'hover:border-paper-400 hover:bg-paper-100 hover:text-ink-700',
                  ],
            )}
          >
            {label}
            <span
              className={cn(
                'rounded-full px-1.5 py-px font-mono text-[10px] tabular-nums',
                isActive ? [colors.bg, colors.text, 'brightness-95'] : 'bg-paper-200 text-ink-400',
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
