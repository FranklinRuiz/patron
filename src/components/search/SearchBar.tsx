import { useRef, useEffect } from 'react'
import { Search, X, Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Kbd } from '../ui/Kbd'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  isSearching: boolean
  resultCount: number
}

export function SearchBar({ value, onChange, isSearching, resultCount }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur()
        onChange('')
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onChange])

  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-xl border px-4 py-3',
        'bg-white transition-all duration-150',
        value
          ? 'border-accent-500 shadow-search'
          : 'border-paper-300 shadow-card focus-within:border-accent-500 focus-within:shadow-search',
      )}
    >
      <Search
        className={cn(
          'h-4 w-4 flex-shrink-0 transition-colors duration-150',
          value ? 'text-accent-600' : 'text-ink-400 focus-within:text-accent-600',
        )}
      />

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe tu problema… ej: 'tengo demasiados parámetros en el constructor'"
        className="flex-1 bg-transparent text-ink-700 placeholder:text-ink-300 text-sm leading-none outline-none"
        autoFocus
        spellCheck={false}
        autoComplete="off"
      />

      <div className="flex items-center gap-2 flex-shrink-0">
        {isSearching && <Loader2 className="h-3.5 w-3.5 text-accent-500 animate-spin" />}
        {value && !isSearching && resultCount > 0 && (
          <span className="text-[11px] text-ink-400 font-mono tabular-nums">
            {resultCount} resultado{resultCount !== 1 ? 's' : ''}
          </span>
        )}
        {value ? (
          <button
            onClick={() => onChange('')}
            className="rounded-md p-1 text-ink-400 hover:text-ink-700 hover:bg-paper-200 transition-colors"
            aria-label="Limpiar búsqueda"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <div className="hidden sm:flex items-center gap-1">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </div>
        )}
      </div>
    </div>
  )
}
