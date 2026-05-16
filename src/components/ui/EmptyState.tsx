import { SearchX } from 'lucide-react'

interface EmptyStateProps {
  query: string
}

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="rounded-full bg-paper-200 border border-paper-300 p-4 mb-4">
        <SearchX className="h-7 w-7 text-ink-400" />
      </div>
      <p className="text-ink-700 text-base font-medium">Sin resultados para</p>
      <p className="text-accent-600 font-mono text-sm mt-1">&ldquo;{query}&rdquo;</p>
      <p className="text-ink-400 text-sm mt-3 max-w-sm leading-relaxed">
        Intenta con términos más generales o describe el problema de otra forma.
      </p>
    </div>
  )
}
