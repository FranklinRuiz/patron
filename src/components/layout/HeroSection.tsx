const EXAMPLE_QUERIES = [
  'tengo demasiados parámetros en el constructor',
  'quiero desacoplar mis servicios usando eventos',
  'necesito protegerme cuando el servicio externo falla',
  'quiero separar lectura y escritura',
  'necesito autenticación sin estado',
  'el LLM necesita contexto externo',
]

interface HeroSectionProps {
  onExampleClick: (query: string) => void
}

export function HeroSection({ onExampleClick }: HeroSectionProps) {
  return (
    <div className="text-center py-8 space-y-4">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Describe tu problema,
          <span className="bg-gradient-to-r from-accent-400 to-violet-400 bg-clip-text text-transparent">
            {' '}encuentra el patrón
          </span>
        </h1>
        <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
          Base de conocimiento con 300+ patrones de software organizados en 21 categorías.
          Escribe el problema que tienes y te diremos qué patrón aplicar.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 pt-2">
        <span className="text-xs text-slate-600 self-center">Prueba:</span>
        {EXAMPLE_QUERIES.map((q) => (
          <button
            key={q}
            onClick={() => onExampleClick(q)}
            className="rounded-full border border-slate-700 bg-surface-800/50 px-3 py-1 text-xs text-slate-400 hover:border-accent-500/50 hover:text-accent-300 hover:bg-surface-800 transition-all duration-150"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
