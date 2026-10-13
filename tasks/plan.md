# Plan: Enterprise Refactor — Central de Aluminios del Valle

> Fase 2 de `spec-driven-development` (ver `SPEC.md`, `CAPABILITY-MAP.md`).

## Orden de construcción y checkpoints

| # | Fase | Alcance | Checkpoint de verificación |
|---|---|---|---|
| P0 | Fundamentos de config | `tailwind.config.js` con tokens + `darkMode: 'class'`, `src/styles/index.css`, `src/core/config/env.ts` tipado/validado, `tsconfig` sin cambios, script `build: tsc -b && vite build` | `npx tsc -b` compila el esqueleto |
| P1 | `core` | `result`, `safeStorage`, `cache` (TTL/SWR), `telemetry` (logger + firebase opcional), `http` (retry+timeout+cache), `di/container` | tests unitarios de cache/retry/result en verde |
| P2 | `design-system` | tokens, atoms (Button/Input/Select/Badge/Spinner/Skeleton/Card), molecules (SearchField/ThemeToggle/Toast), organisms (EmptyState/ErrorState/DataSection), tema dark/light | tests de clasificación visual + build |
| P3 | `notifications` | `ToastProvider`, `useToast`, portal aria-live | test de api de toasts |
| P4 | `app` shell | providers orquestados, router lazy + `/404`, ErrorBoundary por ruta, DI container con adaptadores por defecto | `npm run build` genera chunks por ruta |
| P5 | `inventory` | domain (entidad + `classifyStock`), application (use cases + `useInventory` con SWR), infrastructure (SheetsAdapter/mock), presentation (tabla, búsqueda debounce, filtros, load-more, 4 estados) | tests de domain/application + AC3/AC5/AC7 |
| P6 | `chatbot` | domain (mensajes/intención), application (`useChat`), infrastructure (`ChatBackendPort`: `demo`/`proxy`), presentation (widget accesible, responsive, 4 estados) | cero claves en bundle; AC9 |
| P7 | `contact` + `catalog` | formulario validado con `ContactSubmissionPort`; contenido productos/blog/portafolio con búsqueda+paginación | AC5/AC6 en ambas vistas |
| P8 | `site-shell` | Header/Footer con ThemeToggle, páginas marketing migradas al design system (contenido preservado), lazy routes | AC10 manual |
| P9 | Hardening | `.gitignore` (fin de `*.json`), `firebase.json` versionable, dead code eliminado (`googleAuth.ts`, servicios viejos), README/.env.example reales, lint/tsc/build 0 errores | AC2/AC9/Success 1–6 |
| P10 | Verificación final | suite completa + checklist AC1–AC10 | todo en verde |

## Riesgos y mitigación

- **Regresión de contenido marketing** → migrar sin reescribir textos; revisar ruta por ruta (AC10).
- **Bundle creciente** → lazy por ruta desde P4; medir tamaño en cada build.
- **Credenciales en cliente** → `env.ts` sólo expone URLs públicas; grep de claves en P9.
- **Alcance amplio** → implementación incremental; cada fase deja `tsc+lint+build` en verde antes de la siguiente.

## Paralelismo

- Secuencial: P0→P4 (fundamentos) y P5→P8 (módulos dependen de design-system/notifications).
- Paralelizable tras P4: P5 (inventory), P7 (contact/catalog) y P8 (site-shell) pueden avanzar en paralelo si se respeta que sólo consumen contratos publicados.
