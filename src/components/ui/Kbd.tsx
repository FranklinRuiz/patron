import { cn } from '../../lib/utils'

export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        'inline-flex items-center rounded border border-paper-400 bg-paper-100 px-1.5 py-0.5',
        'font-mono text-[10px] text-ink-400 leading-none shadow-sm',
        className,
      )}
    >
      {children}
    </kbd>
  )
}
