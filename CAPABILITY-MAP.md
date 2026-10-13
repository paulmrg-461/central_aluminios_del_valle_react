# Capability Map: Enterprise Refactor — Central de Aluminios del Valle

> Fase 0 (Scope Check) de `spec-driven-development`. Requiere aprobación humana antes de escribir specs por módulo.

## Módulos

| Module id | Responsabilidad | Depends on |
|---|---|---|
| `core` | App shell, config/env tipada, DI container, puertos transversales: HTTP (retry/backoff), caché SWR (localStorage), storage seguro, logger/telemetría, ErrorBoundary base, tipos de resultado (`Result<T,E>`) | — |
| `design-system` | Tokens (color/typo/espaciado 8pt), tema dark/light con persistencia, primitivas: Button, Input, Select, Card, Badge, Skeleton, EmptyState, ErrorState, Spinner, Toast. 4 estados de UI reutilizables | `core` |
| `notifications` | Sistema de toasts centralizado (éxito/error/warning/info), API `toast.push()`, portal + aria-live | `design-system` |
| `inventory` | Módulo hexagonal de inventario: Domain (entidad `InventoryItem`, reglas de stock), Application (use cases + hooks), Infrastructure (adaptador Google Sheets + caché + mock), Presentation (página con búsqueda, filtro, paginación/infinite scroll, 4 estados) | `core`, `design-system`, `notifications` |
| `chatbot` | Módulo hexagonal del chat: Domain (mensajes, intención), Application (use cases), Infrastructure (adaptador `ChatBackendPort` con estrategia `proxy` / `demo` — **nunca claves del proveedor en cliente**), Presentation (widget accesible, responsive, 4 estados) | `core`, `design-system`, `notifications`, `inventory` (solo lectura de contexto) |
| `contact` | Formulario de contacto validado con puerto `ContactSubmissionPort` (adapter HTTP con fallback demo), estados de envío | `core`, `design-system`, `notifications` |
| `catalog` | Contenido de productos / portafolio / blog: Domain (contenido tipado), Application (búsqueda + filtrado dinámico + paginación), Presentation (listas con 4 estados) | `core`, `design-system` |
| `site-shell` | Layout raíz (Header/Footer/router lazy + 404), orquestación de páginas marketing (Home, About), ErrorBoundary por ruta | todos los anteriores |

## Orden de construcción

```
core
 └─> design-system
      └─> notifications
           ├─> inventory ─┐
           ├─> contact    ├─> chatbot (usa inventario en modo sólo lectura)
           ├─> catalog    │
           └──────────────┴─> site-shell (router + layout + páginas marketing)
                                └─> hardening (security + simplificación + docs)
```

## Reglas de dependencia

- Flechas en un solo sentido: `presentation → application → domain`; `infrastructure` implementa puertos de `application`.
- `domain` no importa React, Axios, Tailwind ni ningún framework.
- Ningún módulo importa internals de otro módulo: sólo contratos publicados en su `index.ts`.
- Las claves de terceros viven sólo en backend/proxy; el cliente sólo conoce URLs públicas y modos demo.

## Fuera de alcance de esta iniciativa

- Upgrade a React 19 / Tailwind v4 / Vite 6.
- Backend real (se define el contrato, no se implementa).
- i18n multi-idioma (la UI permanece en español).
