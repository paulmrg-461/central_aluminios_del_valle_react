# Central de Aluminios del Valle — Sitio Web

Sitio corporativo de Central de Aluminios del Valle (Cali, Valle del Cauca): catálogo de
productos, portafolio, blog, inventario en línea, formulario de contacto y asistente virtual.

## Stack

- **React 18 + TypeScript (estricto) + Vite 7**
- **TailwindCSS 4** con design tokens (`brand`, `accent`, `surface`) y dark mode por clase
- **React Router 7** con lazy loading por ruta
- **Vitest 5 + Testing Library** para pruebas unitarias/de componente
- **Firebase Analytics** opcional (carga dinámica sólo si hay configuración)

## Arquitectura

Arquitectura hexagonal liviana por módulo, sin dependencias runtime innecesarias
(HTTP con `fetch` nativo, caché/reintentos propios):

```
src/
├── app/                 # composición: providers, router, DI (contenedor ligero)
├── core/                # resultado tipado, storage/caché SWR, http client,
│                        # telemetría, config de entorno (único lector de import.meta.env)
├── design-system/       # tema, átomos, moléculas, organismos (4 estados de UI)
├── notifications/       # toasts accesibles (aria-live)
└── modules/             # capacidades del negocio (domain/application/infrastructure/presentation)
    ├── inventory/       # inventario desde Google Sheets con fallback demo
    ├── chatbot/         # asistente: modo demo o proxy al backend propio
    ├── contact/         # formulario con validación de dominio
    ├── catalog/         # productos, blog, portafolio
    └── site-shell/      # header/footer, home, nosotros, 404
```

Reglas:

- **Nada de secretos en el cliente**: `src/core/config/env.ts` es el único punto de lectura
  de `import.meta.env`. Las claves de proveedores (IA, service accounts) viven en el backend.
- **Los adaptadores son opcionales**: sin env, los módulos caen a modo demo con datos locales.
- **Sin `any`**: los errores viajan como `Result<T, AppError>`.

## Variables de entorno

Copia `.env.example` a `.env` y ajusta. Todas son opcionales:

| Variable | Efecto |
| --- | --- |
| `VITE_CHAT_API_URL` | URL del proxy propio de chat ⇒ estrategia `proxy`; sin ella, modo `demo` |
| `VITE_GOOGLE_SHEETS_API_KEY` | Key pública de Sheets **restringida por referrer y de sólo lectura**; sin ella, inventario `mock` |
| `VITE_GOOGLE_SHEETS_ID` | ID de la hoja de cálculo |
| `VITE_FIREBASE_*` | Si faltan (`API_KEY`, `APP_ID`, `MEASUREMENT_ID`), la telemetría queda en consola |

## Scripts

```bash
npm install        # dependencias
npm run dev        # servidor de desarrollo
npm run build      # typecheck estricto + build de producción
npm run lint       # ESLint
npm test -- --run  # pruebas (Vitest)
npm run preview    # sirve dist/
```

## Modo demo

- **Chat**: sin `VITE_CHAT_API_URL` responde localmente (sin claves de proveedores en el bundle).
- **Inventario**: sin credenciales de Sheets usa datos mock; la UI avanza el origen de los datos.

## Seguridad y calidad

- `npm audit` → **0 vulnerabilidades** (producción y desarrollo).
- `.env*` y service accounts ignorados por `.gitignore`; nunca se versionan claves.
- Accesibilidad: WCAG 2.1 AA (foco visible, `aria-*`, contraste en ambos temas, skip-link).
- Errores de frontera con `ErrorBoundary` + telemetría (`page_view`, `unhandled_error`).
