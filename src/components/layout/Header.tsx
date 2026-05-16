import { BookOpen } from 'lucide-react'
import { ALL_PATTERNS, CATEGORIES } from '../../data/patterns'

export function Header() {
  return (
    <header className="flex items-center justify-between py-4 border-b border-paper-300">
      <div className="flex items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent-100 border border-accent-200">
          <BookOpen className="h-3.5 w-3.5 text-accent-600" />
        </div>
        <div className="leading-tight">
          <span className="text-sm font-semibold text-ink-900">PatronFinder</span>
          <span className="block text-[10px] text-ink-400 font-mono leading-none">
            {ALL_PATTERNS.length} patrones · {CATEGORIES.length} categorías
          </span>
        </div>
      </div>

      <span className="hidden sm:block text-xs text-ink-400 font-mono">
        Árboles de decisión de software
      </span>
    </header>
  )
}
