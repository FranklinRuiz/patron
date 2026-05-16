import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '../../lib/utils'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver al inicio"
      className={cn(
        'fixed bottom-6 right-6 z-50',
        'flex items-center gap-1.5 rounded-full border border-paper-300 bg-white px-3 py-2',
        'text-xs font-medium text-ink-500 shadow-card',
        'hover:border-paper-400 hover:text-ink-700 hover:shadow-card-hover',
        'transition-all duration-200',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none',
      )}
    >
      <ArrowUp className="h-3.5 w-3.5" />
      Inicio
    </button>
  )
}
