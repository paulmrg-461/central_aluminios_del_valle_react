# Spec: Enterprise Refactor — Central de Aluminios del Valle (React)

> Fase 1 (Specify) de `spec-driven-development`. Índice maestro: el mapa de capacidades aprobado vive en `CAPABILITY-MAP.md`. Cada módulo tendrá su `SPEC-<module-id>.md` tras aprobar el mapa.

## Objective

Transformar la SPA actual (website estática + chatbot demo + inventario acoplado) en una solución **enterprise**: arquitectura hexagonal por módulos, TypeScript estricto sin `any`, design system con los 4 estados de UI, WCAG 2.1 AA, dark mode, y capacidades de valor (búsqueda/paginación, toasts, caché offline con reintentos, telemetría) — sin regresiones funcionales y sin secretos en el cliente.

### User stories / criterios de aceptación por capacidad

| # | Capacidad | Aceptación |
|---|---|---|
| AC1 | Arquitectura modular | Todo el código vive bajo `src/core`, `src/design-system`, `src/notifications`, `src/modules/<id>`; ningún import cruza módulos fuera de su `index.ts`; `domain` no importa React ni libs externas |
| AC2 | TypeScript estricto | `npx tsc -b` en 0 errores; `grep -r ": any\|as any\|@ts-ignore" src/` sin resultados |
| AC3 | Diseño / 4 estados | Cada pantalla que consume datos muestra Loading (skeleton), Success, Empty (con CTA) y Error (con reintento); tokens de color/tipografía/spacing 8pt centralizados |
| AC4 | Dark/Light mode | Toggle en Header, persistido en `localStorage`, respeta `prefers-color-scheme` al primer render (sin flash), `darkMode: 'class'` en Tailwind |
| AC5 | Búsqueda/filtrado/paginación | Inventario y catálogo: búsqueda con debounce (300ms), filtros combinables, paginación por "cargar más" (IntersectionObserver) con estado vacío resultante |
| AC6 | Toasts | Toda acción asíncrona con resultado emite un toast vía `toast.push()`; portal con `aria-live="polite"` |
| AC7 | Resiliencia / offline | HTTP client con retry exponencial (max 3, backoff 250ms→1s) + caché SWR en `localStorage` (TTL 5min); en red caída se sirve caché stale y se marca visualmente |
| AC8 | Telemetría | Logger estructurado (`level`, `event`, `ctx`, `ts`) con adapter consola + Firebase Analytics opcional (sólo si hay env); ErrorBoundary global por ruta que reporta y muestra fallback recuperable |
| AC9 | Seguridad | Cero claves de DeepSeek/Google service-account en el bundle; el chat usa `ChatBackendPort` con estrategia `proxy` o `demo`; API key de Sheets restringida por referrer + sólo lectura; `.gitignore` deja de ignorar `*.json` (bloqueaba `firebase.json`) |
| AC10 | Sin regresiones | Rutas `/`, `/products`, `/inventory`, `/about`, `/portfolio`, `/blog`, `/contact` funcionan + nueva `/404`; contenido visible preservado |

## Tech Stack

- React 18.3 + TypeScript 5.5 (`strict: true`), Vite 7, TailwindCSS 4 (`darkMode: 'class'` vía `@config`)
- React Router 7 (lazy por ruta), lucide-react, Firebase (adapter opcional de analytics)
- **Sin dependencias runtime nuevas.** Estado: Context + hooks propios. Caché/reintentos: implementación propia en `core`.

## Commands

```bash
npm install          # dependencias
npm run dev          # Vite dev server
npm run build        # vite build  → se extiende a: tsc -b && vite build
npm run lint         # eslint .
npx tsc -b           # typecheck estricto
npm run preview      # previsualizar dist
```

## Project Structure

```
src/
├── app/                    # shell: providers, DI container, router
│   ├── App.tsx
│   ├── providers/          # Theme, Toast, ErrorBoundary, Telemetry
│   ├── router/routes.tsx   # lazy loading + 404
│   └── di/container.ts     # registro e inyección de adaptadores
├── core/
│   ├── config/env.ts       # import.meta.env tipado y validado
│   ├── http/               # HttpClient (retry + timeout + SWR cache)
│   ├── cache/              # localStorage con TTL + versionado
│   ├── storage/            # safeStorage (JSON, falla silenciosa)
│   ├── telemetry/          # logger estructurado + adapters
│   └── result/             # Result<T,E>, errores tipados
├── design-system/
│   ├── tokens.ts / tailwind.config.js (colores, tipografía, spacing)
│   ├── atoms/              # Button, Input, Badge, Spinner, Skeleton…
│   ├── molecules/          # SearchField, Toast, ThemeToggle…
│   └── organisms/          # EmptyState, ErrorState, DataSection…
├── notifications/          # ToastProvider + useToast
├── modules/
│   ├── inventory/{domain,application,infrastructure,presentation}/
│   ├── chatbot/{domain,application,infrastructure,presentation}/
│   ├── contact/{domain,application,infrastructure,presentation}/
│   ├── catalog/{domain,application,infrastructure,presentation}/
│   └── site-shell/{…}      # Header, Footer, páginas marketing
└── styles/index.css
SPEC.md · CAPABILITY-MAP.md · SPEC-<module-id>.md · README.md
```

## Code Style

```ts
// domain puro — sin React, sin axios, sin env
export type StockLevel = 'out' | 'low' | 'healthy';

export function classifyStock(quantity: number): StockLevel {
  if (quantity <= 0) return 'out';
  if (quantity <= 20) return 'low';
  return 'healthy';
}

// application — casos de uso con Result, jamás any
export async function getInventory(repo: InventoryPort): Promise<Result<Inventory, InventoryError>> {
  const result = await repo.fetch();
  if (result.ok) return ok(result.value);
  return result.error.code === 'network' ? err(staleFallback(result.error)) : result;
}
```

Convenciones: kebab-case para archivos (`SearchField.tsx` → export PascalCase), funciones puras en `domain`, errores tipados con `Result<T,E>` (nunca `throw` cruzando capas), comentarios sólo de intención no obvia, JSX sin lógica de negocio.

## Testing Strategy

- Sin framework de test en el repo actual. **Decisión pendiente (Open Question Q3):** agregar `vitest` + `@testing-library/react` como devDependencies para unit tests de `domain` y `application`.
- Mientras no se resuelva, la verificación obligatoria es: `npx tsc -b` (0 errores) + `npm run lint` (0 errores) + `npm run build` (exit 0) + checklist manual de AC1–AC10.

## Boundaries

- **Always:** typecheck + lint + build en verde antes de dar por terminada una fase; validar inputs en los bordes (`env`, respuestas HTTP, formularios); mantener los 4 estados de UI en toda vista con datos; documentar cambios de contrato en el spec.
- **Ask first:** añadir dependencias runtime; cambiar la estrategia de autenticación con Google; tocar variables de entorno de producción; eliminar contenido/functionalidad existente.
- **Never:** commitear secretos o `.env` reales; introducir `any`/`@ts-ignore`; poner claves de proveedores (DeepSeek, service accounts) en el bundle del cliente; borrar tests fallando (o pruebas existentes) sin aprobación.

## Success Criteria

1. `npx tsc -b`, `npm run lint`, `npm run build` → 0 errores (hoy: 26, 19 y build sin typecheck).
2. Bundle inicial < 200 KB gzip (hoy 100 KB gzip en un único chunk sin lazy loading) — logrado con code-splitting por ruta.
3. `grep -R "VITE_DEEPSEEK_API_KEY\|PRIVATE_KEY" src/` sin coincidencias fuera de `env.ts` documentado como prohibido.
4. `firebase.json` versionado (deja de ser bloqueado por `*.json` en `.gitignore`).
5. AC1–AC10 verificados.
6. `README.md` y `.env.example` reflejan el contrato real de variables (~12 en uso, hoy se documentan 2).

## Resolución de Open Questions (aprobadas por el humano)

- **Q1 — Backend proxy → *Demo + proxy opcional*.** `ChatBackendPort` con estrategia `demo` por defecto y `proxy` cuando exista `VITE_CHAT_API_URL`; API key de Google Sheets restringida por referrer y de sólo lectura. Cero secretos de proveedor en el cliente.
- **Q2 — Firebase → *Adapter opcional de analytics*.** Se inicializa con dynamic import sólo si hay env vars completas; si no, la telemetría va al logger de consola.
- **Q3 — Tests → *Sí, vitest* + `@testing-library/react` como devDependencies (aprobadas).**
- **Q4 — Alcance visual → *Migrar contenido marketing al design system*.** Todo el contenido actual se conserva, re-estilizado con tokens y los 4 estados.
