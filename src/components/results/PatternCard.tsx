import { ArrowRight } from 'lucide-react'
import { CATEGORY_COLORS } from '../../data/patterns'
import { cn } from '../../lib/utils'
import type { Pattern } from '../../types'

interface PatternCardProps {
  pattern: Pattern
  query: string
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>

  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const regex = new RegExp(`(${escaped})`, 'gi')
  const parts = text.split(regex)

  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-amber-100 text-amber-900 rounded-sm px-0.5 not-italic font-medium">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  )
}

export function PatternCard({ pattern, query }: PatternCardProps) {
  const colors = CATEGORY_COLORS[pattern.sectionNumber] ?? CATEGORY_COLORS[1]

  return (
    <div
      className={cn(
        'rounded-lg border bg-white p-4 transition-all duration-150 cursor-default',
        'border-paper-300 shadow-card',
        'hover:border-paper-400 hover:shadow-card-hover',
        'animate-slide-up',
      )}
    >
      {/* Subcategoría */}
      <div className="mb-3">
        <span
          className={cn(
            'inline-block rounded-full px-2 py-0.5 text-[10px] font-medium border',
            colors.bg, colors.text, colors.border,
          )}
        >
          {pattern.subcategory}
        </span>
      </div>

      {/* Problema */}
      <p className="text-sm text-ink-600 leading-snug mb-3">
        <HighlightedText text={pattern.problem} query={query} />
      </p>

      {/* Solución */}
      <div className="flex items-center gap-1.5 pt-2.5 border-t border-paper-200">
        <ArrowRight className="h-3 w-3 text-ink-300 flex-shrink-0" />
        <span className={cn('font-mono font-semibold text-sm tracking-tight', colors.text)}>
          {pattern.solution}
        </span>
      </div>
    </div>
  )
}
