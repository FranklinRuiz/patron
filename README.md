# PatronFinder

Buscador de patrones de software. Describe el problema que tienes y encuentra el patrón de diseño, arquitectónico o de infraestructura que lo resuelve.

## ¿Qué hace?

Indexa más de 300 patrones organizados en 20 categorías y los hace buscables en lenguaje natural. En lugar de recordar el nombre exacto del patrón, escribes el problema:

> *"tengo demasiados parámetros en el constructor"* → **Builder**  
> *"el servicio que llamo se cae y bloquea todo"* → **Circuit Breaker**  
> *"quiero separar lectura y escritura"* → **CQRS**

## Categorías incluidas

| # | Categoría |
|---|-----------|
| 01 | Patrones de Diseño (Creacionales, Estructurales, Comportamiento) |
| 02 | Patrones Arquitectónicos (Monolítica, Distribuida, Empresarial, Frontend) |
| 03 | Integración Empresarial — EIP |
| 04 | Microservicios (Resiliencia, Datos, Comunicación, Deployment) |
| 05 | Concurrencia |
| 06 | Cloud Computing (Cloud Native, Kubernetes, DevOps) |
| 07 | Seguridad |
| 08 | Persistencia |
| 09 | Testing |
| 10 | UI/UX |
| 11 | Patrones Funcionales |
| 12 | Patrones Reactivos |
| 13 | Inteligencia Artificial y LLM |
| 14 | DevOps y CI/CD |
| 15 | Observabilidad |
| 16 | APIs (REST, GraphQL, gRPC) |
| 17 | Big Data |
| 18 | Domain-Driven Design (DDD) |
| 19 | Anti-Patrones |
| 20 | Más usados en la industria |

## Funcionalidades

- **Búsqueda fuzzy** sobre la descripción del problema, no solo el nombre del patrón
- **Filtro por categoría** mediante chips — la sección *Más usados en la industria* está activa por defecto
- **Resaltado de coincidencias** en los resultados
- **Botón volver arriba** al hacer scroll
- Diseño claro tipo libro, sin fatigar la vista

## Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) como bundler
- [Tailwind CSS v3](https://tailwindcss.com/) para estilos
- [Fuse.js](https://www.fusejs.io/) para búsqueda fuzzy
- [Lucide React](https://lucide.dev/) para iconos

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

La aplicación queda disponible en `http://localhost:5173`.

## Estructura del proyecto

```
src/
├── data/
│   └── patterns.ts          # Todos los patrones como array tipado
├── hooks/
│   └── useSearch.ts         # Lógica de búsqueda y filtrado
├── types/
│   └── index.ts             # Interfaces TypeScript
├── lib/
│   └── utils.ts             # Helpers (cn, highlight)
└── components/
    ├── layout/              # Header
    ├── search/              # SearchBar, CategoryFilters
    ├── results/             # ResultsList, ResultsSection, PatternCard
    └── ui/                  # Badge, EmptyState, Kbd, BackToTop
```
