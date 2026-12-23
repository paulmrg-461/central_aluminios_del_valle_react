# Tasks: Enterprise Refactor

> Fase 3 de `spec-driven-development`. Ordenado por dependencia. Template: Acceptance / Verify / Files.

## P0 — Config
- [x] T0.1 Tokens y tema en Tailwind
  - Acceptance: `darkMode: 'class'`, paleta/spacing/tipografía centralizados, fuentes Poppins/Open Sans mapeadas
  - Verify: `npm run build` compila
  - Files: `tailwind.config.js`, `src/styles/index.css`, `postcss.config.js`
- [x] T0.2 `env.ts` tipado y validado
  - Acceptance: `ImportMetaEnv` con interface, sin secretos de proveedor, defaults seguros
  - Verify: `npx tsc -b`
  - Files: `src/core/config/env.ts`, `src/vite-env.d.ts`
- [x] T0.3 Build con typecheck
  - Acceptance: `npm run build` ejecuta `tsc -b && vite build`
  - Verify: `npm run build`
  - Files: `package.json`

## P1 — core
- [x] T1.1 `Result<T,E>` + errores tipados
  - Acceptance: `ok/err/isOk/isErr`, sin `throw` entre capas
  - Verify: vitest
  - Files: `src/core/result/result.ts`, `src/core/result/errors.ts`, `tests/core/result.test.ts`
- [x] T1.2 `safeStorage` + `cache` con TTL
  - Acceptance: JSON seguro, TTL, versionado de clave, fallback en modo privado
  - Verify: vitest
  - Files: `src/core/storage/safeStorage.ts`, `src/core/cache/ttlCache.ts`, `tests/core/cache.test.ts`
- [x] T1.3 `telemetry` estructurado
  - Acceptance: logger `level/event/ctx/ts`, adapter consola, Firebase Analytics opcional (dynamic import si hay env)
  - Verify: vitest + build
  - Files: `src/core/telemetry/logger.ts`, `src/core/telemetry/firebaseAnalytics.ts`, `tests/core/telemetry.test.ts`
- [x] T1.4 `HttpClient` con retry + SWR
  - Acceptance: timeout 10s, 3 reintentos backoff 250ms→1s, sirve caché stale en fallo de red, errores tipados
  - Verify: vitest
  - Files: `src/core/http/httpClient.ts`, `src/core/http/types.ts`, `tests/core/http.test.ts`
- [x] T1.5 DI container
  - Acceptance: registro por token + factory, overrides en tests, sin dependencia de React
  - Verify: vitest
  - Files: `src/app/di/container.ts`, `tests/core/container.test.ts`

## P2 — design-system
- [x] T2.1 Atoms
  - Acceptance: Button (variants/sizes/loading), Input, Select, Textarea, Badge, Spinner, Skeleton — con `forwardRef` y a11y
  - Verify: `npx tsc -b`
  - Files: `src/design-system/atoms/*.tsx`, `src/design-system/index.ts`
- [x] T2.2 Theme (dark/light)
  - Acceptance: persistencia localStorage, `prefers-color-scheme` sin flash (script en `index.html`), toggle accesible
  - Verify: manual + `npx tsc -b`
  - Files: `src/design-system/theme/ThemeProvider.tsx`, `src/design-system/theme/useTheme.ts`, `index.html`
- [x] T2.3 Molecules
  - Acceptance: SearchField (debounce 300ms + clear), ThemeToggle, SkeletonList
  - Verify: vitest (debounce)
  - Files: `src/design-system/molecules/*.tsx`, `tests/design-system/searchField.test.ts`
- [x] T2.4 Organisms (4 estados)
  - Acceptance: EmptyState (ilustración + CTA), ErrorState (mensaje + retry), DataSection (orquina los 4 estados), Card
  - Verify: `npx tsc -b`
  - Files: `src/design-system/organisms/*.tsx`

## P3 — notifications
- [x] T3.1 Toast system
  - Acceptance: `useToast().push({variant,title,description})`, auto-dismiss 5s, portal `aria-live="polite"`, 4 variantes
  - Verify: vitest + `npx tsc -b`
  - Files: `src/notifications/ToastProvider.tsx`, `src/notifications/useToast.ts`, `tests/notifications/toast.test.ts`

## P4 — app shell
- [x] T4.1 Providers + ErrorBoundary
  - Acceptance: orden Theme→Telemetry→Toast→ErrorBoundary; boundary reporta evento y muestra fallback con reintento
  - Verify: `npx tsc -b`
  - Files: `src/app/providers/*.tsx`, `src/app/App.tsx`
- [x] T4.2 Router lazy + 404
  - Acceptance: `React.lazy` por ruta, suspense con skeleton, `*` → NotFound, scroll reset entre rutas
  - Verify: `npm run build` (chunks por ruta)
  - Files: `src/app/router/routes.tsx`, `src/app/router/ScrollToTop.tsx`

## P5 — inventory
- [x] T5.1 Domain
  - Acceptance: `InventoryItem`, `classifyStock` puro, filtros como funciones puras
  - Verify: vitest
  - Files: `src/modules/inventory/domain/*.ts`, `tests/modules/inventory/domain.test.ts`
- [x] T5.2 Application
  - Acceptance: `InventoryPort`, `getInventory` con Result + SWR, `useInventory` (loading/data/error/isStale + retry)
  - Verify: vitest
  - Files: `src/modules/inventory/application/*.ts`, `tests/modules/inventory/application.test.ts`
- [x] T5.3 Infrastructure
  - Acceptance: `GoogleSheetsAdapter` (API key restringida, rango A:B corregido), `MockInventoryAdapter`, factory por env
  - Verify: `npx tsc -b` + build
  - Files: `src/modules/inventory/infrastructure/*.ts`
- [x] T5.4 Presentation
  - Acceptance: página con 4 estados, búsqueda debounce, filtro por stock, paginación "cargar más" (IntersectionObserver), dark mode, a11y de tabla
  - Verify: manual + lint
  - Files: `src/modules/inventory/presentation/*.tsx`

## P6 — chatbot
- [x] T6.1 Domain + Application
  - Acceptance: tipos de mensaje/intención, `ChatBackendPort`, `useChat` con cola y estados (idle/typing/error)
  - Verify: vitest
  - Files: `src/modules/chatbot/domain/*.ts`, `src/modules/chatbot/application/*.ts`
- [x] T6.2 Infrastructure (demo/proxy)
  - Acceptance: estrategia `demo` por defecto, `proxy` si `VITE_CHAT_API_URL`; sin claves de proveedor; inyecta contexto de inventario sólo lectura
  - Verify: grep de claves + vitest
  - Files: `src/modules/chatbot/infrastructure/*.ts`
- [x] T6.3 Presentation
  - Acceptance: widget responsive (<384px ok), `aria-label`, `aria-live`, Escape cierra, foco gestionado, 4 estados, fecha con date-fns
  - Verify: manual + lint
  - Files: `src/modules/chatbot/presentation/*.tsx`

## P7 — contact + catalog
- [x] T7.1 Contact
  - Acceptance: validación por campo con mensajes, puerto `ContactSubmissionPort` (demo → toast éxito), estados idle/submitting/success/error
  - Verify: vitest (validación) + build
  - Files: `src/modules/contact/**`
- [x] T7.2 Catalog
  - Acceptance: contenido tipado (products/blog/portfolio), búsqueda + filtro dinámico + paginación, 4 estados
  - Verify: vitest (filtros) + build
  - Files: `src/modules/catalog/**`

## P8 — site-shell
- [x] T8.1 Header/Footer
  - Acceptance: nav con rutas, ThemeToggle, menú móvil accesible (aria-expanded), contacto preservado
  - Verify: `npx tsc -b`
  - Files: `src/modules/site-shell/presentation/{Header,Footer}.tsx`
- [x] T8.2 Páginas marketing
  - Acceptance: Home/About/Blog/Portfolio/Products con contenido original re-estilizado + `SiteLayout`
  - Verify: manual (AC10) + build
  - Files: `src/modules/site-shell/presentation/pages/*.tsx`

## P9 — Hardening
- [x] T9.1 Seguridad repo
  - Acceptance: `.gitignore` deja de ignorar `*.json`; `.env.example` y README con las variables reales; sin claves en cliente
  - Verify: `git check-ignore firebase.json` → sin salida
  - Files: `.gitignore`, `.env.example`, `README.md`
- [x] T9.2 Dead code
  - Acceptance: eliminados `src/utils/googleAuth.ts`, `src/firebase.ts` (reemplazado por adapter), `src/services/*` viejos, `public/index.html` de plantilla Firebase
  - Verify: `npx tsc -b` + grep de imports rotos
  - Files: eliminaciones + `src/app/di/container.ts`

## P10 — Verificación final
- [x] T10.1 Gates + checklist
  - Acceptance: tsc 0, lint 0, tests verdes, build OK, AC1–AC10 verificados
  - Verify: `npx tsc -b && npm run lint && npm test -- --run && npm run build`
  - Files: ninguno (verificación)

## Registro de verificación final (P10)

Ejecutado el 2026-10-08 (segunda pasada de hardening):

| Gate | Resultado |
| --- | --- |
| `npx tsc -b` | 0 errores |
| `npm run lint` | **0 errores, 0 warnings** |
| `npm test -- --run` | 12 archivos, 74 pruebas en verde |
| `npm run build` | OK (chunks por ruta: Home/About/NotFound/… lazy) |
| `npm audit` | **0 vulnerabilidades** (producción y desarrollo) |
| Smoke `vite preview` | `/` (anti-flash + root), `/inventory` `/about` `/404` 200, CSS con `.dark` 200, `/og.png` 200 |
| Secretos | Sin `sk-*`/`AIza*`/private keys en `src/` ni `dist/` |
| AC2 (`any`/`@ts-ignore`) | 0 resultados en `src/` |
| AC1 (imports entre módulos) | Único cruce `chatbot → inventory` vía barrel `index.ts` |
| AC9 (`git check-ignore firebase.json`) | ya no se ignora; `.env.example` trackeable |

Hardening aplicado en la segunda pasada:
- **Toolchain**: Vite 5→7, Vitest 3→5, plugin-react 4→5 (corrige esbuild/tinypool críticos).
- **Tailwind 3→4** (`@tailwindcss/postcss` + `@config ../../tailwind.config.js`): elimina la
  cadena `chokidar/micromatch/braces` (CVE-2026-93687 sin parche upstream). Renombres v4:
  `flex-shrink-0→shrink-0`, `bg-gradient-to-*→bg-linear-to-*`, `rounded→rounded-sm`.
- **Overrides** mínimos: sólo `@grpc/grpc-js ^1.13.6` (cadena de firebase; 0 vulns).
- **react-refresh/only-export-components** resuelto dividiendo contextos/hooks:
  `theme/{themeContext,useTheme,ThemeProvider}`, `notifications/{toastContext,useToast,ToastProvider}`,
  `inventory/application/{context,useInventory,InventoryProvider}`.
- `autoprefixer` eliminado (Vite 4+ usa lightningcss).

Notas de desviación menores del plan:
- Orden real de providers: `ErrorBoundary → Theme → Telemetry → Toast → Inventory` (boundary externo para capturar errores de los propios providers).
- `date-fns` y `axios` eliminados: fechas con `Intl`/texto local y HTTP con `fetch` nativo (0 deps runtime nuevas).
- Router importa páginas de `site-shell` en ruta profunda (justificado: mantener el lazy-split; los módulos sólo se cruzan vía barrels).

## P11 — Ingesta de datos: INVENTARIO.xlsx → DB de productos

- [x] T11.1 Script de extracción `scripts/extract_inventory.py`
  - Acceptance: lee `docs/INVENTARIO.xlsx` (hoja `INVENTARIO`, col C = INV ACTUAL, filas 4+); omite encabezados de sección, filas no numéricas y duplicados (gana la primera aparición); recorta negativos a 0
  - Verify: `python3 scripts/extract_inventory.py` → imprime estadísticas
  - Files: `scripts/extract_inventory.py`
- [x] T11.2 Snapshot generado + adaptador fallback
  - Acceptance: `inventoryData.ts` con 242 productos (0 duplicados, 0 negativos, 0 vacíos); `createMockInventory` consume el snapshot (`updatedAt` = fecha del XLSX); banner UI dice "Snapshot local / datos reales" (no "demostración")
  - Verify: regenerar y ver gates en verde
  - Files: `src/modules/inventory/infrastructure/{inventoryData.ts,mockInventory.ts}`, `src/modules/inventory/presentation/InventoryPage.tsx`, `package.json` (script `data:inventory`)
- [x] T11.3 Tests de integridad del snapshot
  - Acceptance: >200 items, sin duplicados/negativos/nombres vacíos, `source: 'mock'`
  - Verify: `npm test -- --run` → 12 archivos / **75** pruebas
  - Files: `tests/modules/inventory/application.test.ts`

### Registro P11 (2026-10-09)

| Gate | Resultado |
| --- | --- |
| `npx tsc -b` | 0 errores |
| `npm run lint` | 0 errores, 0 warnings |
| `npm test -- --run` | 12 archivos, 75 pruebas en verde |
| `npm run build` | OK |
| Secretos / `any` | 0 resultados en `src/` ni `dist/` |

Datos extraídos: 242 productos, 18 575 unidades, 62 sin stock; 11 encabezados y 5 duplicados omitidos; 28 negativos recortados a 0. `docs/` sigue ignorado en git (contiene clientes/ventas).

## P12 — Pulido profesional de UI/UX

- [x] T12.1 Micro-animaciones premium
  - Acceptance: átomo `Reveal` (IntersectionObserver, visible sin IO ni con `prefers-reduced-motion`); secciones de Home y bloques de About con fade-up; hover-lift en `Card`; menú móvil con scroll-lock de `body`; `scroll-margin-top` para anclas bajo header sticky
  - Verify: tests `reveal.test.tsx` (3) + gates
  - Files: `design-system/atoms/Reveal.tsx`, `design-system/index.ts`, `styles/index.css`, `pages/{Home,About}.tsx`, `molecules/Card.tsx`, `layout/Header.tsx`
- [x] T12.2 Botón flotante de WhatsApp
  - Acceptance: `wa.me/573013318155` con mensaje precargado, 56px, aria-label, tooltip en desktop; sólo en rutas conocidas (no en 404)
  - Verify: bundle contiene `wa.me/573013318155`
  - Files: `layout/WhatsAppFloat.tsx` (nuevo), `layout/SiteLayout.tsx`
- [x] T12.3 Técnico/SEO
  - Acceptance: JSON-LD `HomeAndConstructionBusiness` (datos reales del footer), Twitter Card, `theme-color` dark, `preconnect` Pexels; **fix**: `site.webmanifest` apuntaba a `/src/assets/icons/*` (404 en prod) → iconos copiados a `public/icons/`
  - Verify: JSON válido (`json.loads`), `/icons/*` 200 en preview, grep en `dist/index.html`
  - Files: `index.html`, `public/site.webmanifest`, `public/icons/*`
- [x] T12.4 Detalles finos
  - Acceptance: cifras `es-CO` en inventario (18.575), copyright con año automático (estaba 2024)
  - Verify: gates
  - Files: `InventoryPage.tsx`, `Footer.tsx`

### Registro P12 (2026-10-09)

| Gate | Resultado |
| --- | --- |
| `npx tsc -b` | 0 errores |
| `npm run lint` | 0 errores, 0 warnings |
| `npm test -- --run` | **13 archivos, 78 pruebas** en verde |
| `npm run build` | OK |
| Secretos / `any` | 0 resultados |
| Smoke preview `:4175` | `/`, `/inventory` 200; `/icons/*`, `/site.webmanifest`, `/og.png` 200 |

Pendiente de contenido (no inventar): links sociales del footer son `href="#"` placeholder — reales URLs cuando el usuario las indique.

## P13 — Contexto Colombia + importadores directos (memoria §1.5)

- [x] T13.1 Memoria de negocio en `AGENTS.md` §1.5 (país Colombia, foco Bogotá/Cali, diferenciador importación directa de China, contacto real)
  - Acceptance: sección §1.5 existe y es mandatoria para copy/imágenes
  - Files: `AGENTS.md`
- [x] T13.2 Imágenes colombianas (Hero, About, WhyChooseUs, catálogo)
  - Acceptance: Hero = skyline Bogotá (39074318) + Cali (7251996) + contenedores/puerto (9211513, slide "Importadores Directos"); About = aérea Cali (11815842); WhyChooseUs = muro cortina (2040476); portafolio con fachada de Cali (38065651), aérea Cali (11815823) y Bogotá (13581758); posts con Bogotá/muro cortina. **Todas las URLs verificadas HTTP 200.** Fix: `1078538` estaba **404 desde antes** (perfiles) → `19825178`
  - Verify: curl de todas las URLs extraídas de `src/` → sin fallos
  - Files: `Hero.tsx`, `About.tsx`, `WhyChooseUs.tsx`, `FeaturedProducts.tsx`, `catalog/domain/data.ts`
- [x] T13.3 Copy "importadores directos desde China" + Colombia
  - Acceptance: Hero (slide 3 + subtítulo slide 1), WhyChooseUs (2 razones nuevas: Importadores Directos + Cobertura Cali y Bogotá, grilla lg:grid-cols-3), About (párrafo), FeaturedProducts, CallToAction, Footer, meta description/og/twitter/keywords
  - Verify: grep "Importadores directos" ≥ 6 archivos
  - Files: secciones site-shell, `Footer.tsx`, `index.html`
- [x] T13.4 Fix factual: `CallToAction` tenía `tel:+5722341234567` (inventado) → `tel:+573013318155`
  - Files: `CallToAction.tsx`

### Registro P13 (2026-10-09)

| Gate | Resultado |
| --- | --- |
| `npx tsc -b` | 0 errores |
| `npm run lint` | 0 errores, 0 warnings |
| `npm test -- --run` | 13 archivos, 78 pruebas en verde |
| `npm run build` | OK |
| Imágenes | Todas las URLs Pexels de `src/` → HTTP 200 (25 URLs únicas) |
| Secretos / `any` | 0 resultados |

Cambio de contenido aprobado por el dueño (AC10 flexible bajo petición explícita). Proyecto 6 del portafolio movido de Palmira → Bogotá, D.C.

## P14 — Commits atómicos + ronda de calidad (SEO, privacidad, formulario, Lighthouse)

- [x] T14.1 Commits atómicos del árbol preexistente (7 commits, convencionales, secretos escaneados por staging):
  `39c5e30` chore toolchain · `f716407` core · `de6db93` design-system · `5c7b9f7` notifications · `b0868ca` modules · `385f95f` app shell · `b21dc6b` docs
- [x] T14.2 SEO técnico: `public/robots.txt` + `public/sitemap.xml` (8 rutas, lastmod 2026-10-13) + `<link rel="canonical">` + canonical dinámico por ruta en `PageViewTracker` (sin canonical en 404)
- [x] T14.3 Aviso de privacidad `/privacy` (Ley 1581 de 2012, Decreto 1377 de 2013): derechos ARCO, finalidades, cookies, SIDC; enlaces en footer y bajo el formulario
- [x] T14.4 Formulario real: estrategia `createWeb3FormsContactSubmission` (`VITE_WEB3FORMS_ACCESS_KEY` pública por diseño) con prioridad Web3Forms > proxy > demo + banner visible en modo demo; `.env.example` documentado
- [x] T14.5 Datos inventados corregidos en contacto: `+57 (2) 123-4568`, `ventas@…` y horario de sábado → solo datos reales (AGENTS §1.5); mapa placeholder → iframe Google Maps keyless
- [x] T14.6 Auditoría Lighthouse (8 rutas, headless Chrome): jerarquía de encabezados (Testimonials h4→h3, Footer h4/h5→h2/h3), contraste `gray-400`→`gray-500` en inventario, `width/height` en los 11 `<img>`, hero `background-image`→`<img>` con `fetchpriority`, fuentes Google asíncronas (media=print+noscript), preload del hero
- [x] T14.7 Auto-hospedaje de las 25 imágenes Pexels → `public/images/` (2 MB, todas 200/image-jpeg): sin cookies de terceros ni hotlink; preconnect pexels eliminado
- [x] T14.8 Fix de ignores: `*.tsbuildignore`→`*.tsbuildinfo`; el ignore global (`core.excludesFile` = `~/.templates/.claudeignore`) excluía `*.png/*.jpg` → negaciones en `.gitignore` para `public/og.png`, `public/icons/*.png`, `public/images/*.jpg` (los iconos de la ronda P12 no habían entrado al repo)
- [x] T14.9 Fechas de blog 2023/2024 → 2025/2026 (título "Tendencias … 2026")

### Registro P14 (2026-10-13)

| Gate | Resultado |
| --- | --- |
| `npx tsc -b` | 0 errores |
| `npm run lint` | 0 errores, 0 warnings |
| `npm test -- --run` | 13 archivos, 78 pruebas en verde |
| `npm run build` | OK (`dist/images` = 25 archivos) |
| Secretos / `any` | 0 / 0 |
| **Lighthouse (8 rutas)** | **a11y 100 y best-practices 100 en TODAS**; SEO 100 en todas; performance 91–99 (home 92, contact 99, inventory 92, products 98, about 97, portfolio 91, blog 98, privacy 99) |
| smoke `:4176` | `/`, `/robots.txt`, `/sitemap.xml` → 200 |

Commits de la ronda: `36a3e9b` seo · `0f6e5ca` contact · `607275b` privacy · `fcfb9c2` a11y-perf (+ docs).

## P15 — SEO on-page, detalle blog/portafolio, e2e Playwright, performance (WebP + hero)

- [x] T15.1 Meta por ruta: `src/core/config/site.ts` (SITE_URL/SITE_NAME) + `src/app/router/pageMeta.ts` (mapa de meta por ruta, `metaFor()`, `isDetailPath()`, default no-indexable para 404); `PageViewTracker` actualiza title/description/og/canonical en cada navegación (404 sin canonical); en `/blog/:id` y `/portfolio/:id` el título lo fija la propia página de detalle (evita pisado por el tracker)
- [x] T15.2 Rutas de detalle `blog/:postId` y `portfolio/:projectId` con páginas propias (`BlogPostPage`, `ProjectPage`), EmptyState `titleAs="h1"` si el id no existe; `EmptyState` acepta `titleAs` (h1 con estilo ampliado)
- [x] T15.3 Blog enriquecido: `BlogPost.content?: readonly string[]` con 3 párrafos por cada uno de los 3 posts; tarjetas enlazan a `/blog/:id`; tarjetas de portafolio enlazan a `/portfolio/:id`
- [x] T15.4 `ChatWidget` con `React.lazy` + `Suspense` (chunk propio); bundle principal ~10 KB menos
- [x] T15.5 E2E con Playwright: `@playwright/test` (devDep, `channel: 'chrome'` — usa el Chrome del sistema, sin descarga), `playwright.config.ts` (webServer `vite preview --port 4177`), `e2e/smoke.spec.ts` con 13 pruebas (h1+title por ruta, 404, detalle blog/portafolio, empty state, submit demo con toast), script `npm run test:e2e`
- [x] T15.6 Imágenes a WebP: las 25 fotos Pexels + retrato del equipo convertidas con ImageMagick (`-strip -quality 72`; variantes w960/w1280 de los 3 héroes) → `public/images/*.webp` (1.3 MB total, ~65% menos); referencias `.jpg`→`.webp` en 6 archivos + preload con `imagesrcset`/`imagesizes`; `.gitignore` con negación `!public/images/*.webp`; los `.jpg` originales eliminados
- [x] T15.7 Hero con `srcSet` (`sizes="100vw"`, 960/1280/1920) y carga diferida de slides: solo se materializa el `<img>` de los slides ya visitados (antes las 3 fotos del carrusel se descargaban a la vez ≈645 KiB); `width/height` corregidos a 1920×1079

### Registro P15 (2026-10-13)

| Gate | Resultado |
| --- | --- |
| `npx tsc -b` | 0 errores |
| `npm run lint` | 0 errores, 0 warnings |
| `npm test -- --run` | 13 archivos, 78 pruebas en verde |
| `npm run build` | OK (`dist/images` = webp) |
| `npm run test:e2e` | **13 pruebas Playwright en verde** (Chrome del sistema, preview `:4177`) |
| Secretos / `any` | 0 / 0 |
| **Lighthouse (10 rutas)** | **a11y 100, best-practices 100 y SEO 100 en TODAS**; performance: home 95 (LCP 6.5→2.8 s), portfolio 90, blog 90, contact 93, blog/1 79, portfolio/1 81 |

Pendiente de orden del dueño: commit de esta ronda P15 + cambio de equipo en `/about` (Paul Realpe, aún sin commitear).
