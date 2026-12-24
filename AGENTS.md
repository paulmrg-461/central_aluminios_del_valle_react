# 🛡️ AGENTS.md — Memoria del Proyecto y Reglas del Sistema

> **Estado de sesión** (última actualización: 2026-10-13). Leer obligatoriamente antes de modificar código o proponer cambios.
> **Specs aprobados:** `SPEC.md` · `CAPABILITY-MAP.md` · Plan: `tasks/plan.md` · Tareas: `tasks/todo.md` (29/29 + P11–P14 + registros).

---

## 1. OBJETIVO DEL SISTEMA
Refactor enterprise integral del sitio web de aluminios (React 18 + Vite + TS estricto):
- **Arquitectura Hexagonal Modular** por capas y módulos independientes.
- **Design System** coherente con soporte explícito para los 4 estados visuales (`Loading`, `Success`, `Empty`, `Error`).
- **Accesibilidad y Calidad:** Cumplimiento WCAG 2.1 AA, modo oscuro/claro con script anti-flash, sistema de toasts, caché SWR/reintentos HTTP, telemetría centralizada y cero secretos en el cliente.
- **Contenido preserved:** Preservación total del contenido de marketing y valor comercial existente (excepto cuando el dueño pida mejoras explícitas de copy/imagenes).

---

## 1.5 CONTEXTO DE NEGOCIO (mandatorio para copy, imágenes y SEO)

> Regla de contenido dada por el dueño (2026-10-09): **aplicar a toda imagen, texto y metadata del sitio.**

- **País:** Colombia — la estética debe reflejar **arquitectura colombiana**, con foco en **Bogotá y Cali (Valle del Cauca)**. Nada de arquitectura/ciudades extranjeras genéricas en imágenes nuevas.
- **Diferenciador clave:** **Importadores directos de vidrios y aluminios desde China** (sin intermediarios) — destacarlo en Hero, beneficios ("por qué elegirnos"), About y donde aporte conversión.
- **Locale:** español de Colombia, `es-CO` en números/fechas, moneda COP.
- **Datos de contacto reales:** Cra. 5 # 32-33, Barrio El Porvenir (cerca a la Galería), Cali, Valle del Cauca · +57 301 3318155 · Lun-Vie 8:00-18:00.
- **Imágenes:** fotos colombianas (Bogotá/Cali) verificadas HTTP 200 y **auto-hospedadas en `public/images/` como WebP** (`-strip -quality 72`; héroes con variantes w960/w1280/w1920 para `srcSet`; sin hotlink a Pexels; ignor global `*.jpg/*.png` anulado con negaciones `public/og.png`, `public/icons/*.png`, `public/images/*.jpg|webp` en `.gitignore`). Si el dueño provee fotos propias de proyectos, preferirlas sobre stock. Toda imagen nueva debe seguir el criterio Colombia + verificación 200 + conversión a WebP.

---

## 2. ESTADO ACTUAL — TODO VERDE

| Gate / Verificación | Comprobación / Comando | Resultado Esperado |
| :--- | :--- | :--- |
| **Typecheck** | `npx tsc -b` | 0 errores |
| **Linter** | `npm run lint` | 0 errores, 0 warnings |
| **Pruebas Unitarias** | `npm test -- --run` | 13 archivos / 78 pruebas en verde |
| **E2E (Playwright)** | `npm run test:e2e` | 13 pruebas smoke en verde (Chrome del sistema, preview `:4177`) |
| **Compilación (Build)** | `npm run build` | OK (`tsc -b && vite build`, chunks lazy por ruta) |
| **Seguridad de Auditoría** | `npm audit` | 0 vulnerabilidades (prod y dev) |
| **Smoke Preview** | Servidor local en `:4174` | `/`, `/inventory`, `/about`, `404` $\rightarrow$ 200 OK; CSS dark OK |
| **Lighthouse** (10 rutas) | `npx lighthouse <url> --only-categories=performance,accessibility,seo,best-practices` | **a11y 100 · best-practices 100 · SEO 100 en todas**; performance 90–95 (home 95, LCP 2.8 s tras WebP + hero con `srcSet` y slides diferidos) |

> ⚠️ **Estado del Control de Versiones (2026-10-13):** árbol **sucio** — cambios de la ronda **P15** (SEO on-page, detalle blog/portafolio, e2e, WebP/hero) + cambio de equipo en `/about` (Paul Realpe) **aún sin commitear**, pendiente de orden del usuario. Historial: rondas P0–P14 commiteadas en commits convencionales atómicos (`chore/feat/fix/docs`, ver `tasks/todo.md`). **Política:** no hacer `git commit` sin orden explícita del usuario.

---

## 3. COMANDOS CLAVE

```bash
npm run dev          # Iniciar servidor de desarrollo (Vite)
npm run build        # Ejecutar verificación de tipos + compilación de producción
npm run lint         # Ejecutar auditoría estática con ESLint
npm test -- --run    # Ejecutar suite de pruebas unitarias con Vitest
npm run test:e2e     # Suite E2E con Playwright (levanta vite preview en :4177; usa el Chrome del sistema)
npm run data:inventory  # Regenerar snapshot del XLSX (python3 + openpyxl)
./node_modules/.bin/vite preview --port 4174 --strictPort  # Servir build de dist/ (usar localhost en curl)
npx lighthouse http://localhost:4174/ --only-categories=performance,accessibility,seo,best-practices  # Auditoría (no usar `rtk npx` aquí)

```

---

## 4. ARQUITECTURA DEL SOFTWARE (HEXAGONAL LIVIANA, SIN `any`)

```
src/
├── app/            # App.tsx (ErrorBoundary -> Theme -> Telemetry -> Toast -> Inventory)
│                   # Router lazy + ScrollToTop + seguimiento page_view
├── core/           # result/, storage/, cache/ (SWR TTL 5min), http/ (retry 3 × 250->1000ms),
│                   # telemetry/, config/env.ts (ÚNICO lector autorizado de import.meta.env), di/
├── design-system/  # theme/ (themeContext, useTheme, ThemeProvider), atoms, molecules,
│                   # organisms (Manejo explícito de 4 estados)
├── notifications/  # toastContext, useToast, ToastProvider, index.ts
└── modules/        # Módulos independientes: inventory | chatbot | contact | catalog | site-shell
                    # Cruces de código permitidos ÚNICAMENTE vía barrels (index.ts)

```

### Reglas de Dominio y Datos:

* **Chatbot:** `ChatBackendPort` $\rightarrow$ Modo `demo` si no existe `VITE_CHAT_API_URL`; modo `proxy` si está presente (sin exponer claves de proveedores).
* **Contacto:** `ContactSubmissionPort` $\rightarrow$ prioridad Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`, access key pública por diseño) > proxy (`VITE_CHAT_API_URL`) > `demo`. En modo demo se muestra banner visible (no fingir envíos). `/privacy` (Aviso de Privacidad Ley 1581) enlazado en footer y formulario.
* **Inventario:** Google Sheets Integration si hay key disponible; si no, fallback local con **datos reales** (`source: 'mock'` = "sin conexión en vivo", no demo): snapshot de `docs/INVENTARIO.xlsx` (hoja `INVENTARIO`, col C = INV ACTUAL) generado por `scripts/extract_inventory.py` → `src/modules/inventory/infrastructure/inventoryData.ts`. **Regenerar:** `npm run data:inventory` (requiere `python3` + `openpyxl`). `docs/` está en `.gitignore` (datos sensibles: clientes/ventas); el snapshot generado en `src/` sí se commitea (sólo nombres + stock). Banner de origen visible en UI.
* **Manejo de Errores:** Todos los errores viajan como `Result<T, AppError>`. Queda estrictamente prohibido usar `throw` entre capas.

---

## 5. DECISIONES TÉCNICAS MANDATORIAS (NO RETROCEDER)

1. **Toolchain & Frameworks:**
* Vite 7, Vitest 5, `@vitejs/plugin-react` 5, Node.js $\ge 20.19$ (en `engines`).
* Tailwind CSS v4 (`@tailwindcss/postcss` + `@config "../../tailwind.config.js"` en `src/styles/index.css`).


2. **Renombres de Sintaxis Tailwind v4:**
* `flex-shrink-0` $\rightarrow$ `shrink-0`
* `bg-gradient-to-*` $\rightarrow$ `bg-linear-to-*`
* `rounded` $\rightarrow$ `rounded-sm`
* Tokens de marca (`brand`, `accent`, `surface`) vigentes en `tailwind.config.js` mediante `@config`.


3. **Overrides de Dependencias:** Únicamente `@grpc/grpc-js ^1.13.6`. No incluir `braces` ni `postcss-selector-parser`.
4. **Dependencias Runtime Estrictas:** `firebase`, `lucide-react`, `react`, `react-dom`, `react-router-dom`. Axios y date-fns han sido eliminados (HTTP usa `fetch` nativo; manejo de fechas vía `Intl`/texto).
5. **Testing E2E:** `@playwright/test` como devDependency con `channel: 'chrome'` (usa el Chrome del sistema; **no** instalar navegadores de Playwright). `playwright.config.ts` con `webServer` (`vite preview --port 4177`); specs en `e2e/*.spec.ts` (fuera del `include` de Vitest).
6. **Anti-Flash de Tema:** Script inline en `index.html` sincronizado con la clave `localStorage.theme` (`light` | `dark` | `system`).
7. **Políticas de Repositorio:**
* `.gitignore` sin `*.json` global. Reglas de secretos puntuales; `.env.example` debe mantenerse trackeable en Git.
* Importaciones de router traen páginas de `site-shell` en ruta profunda para favorecer el *code-splitting* (el resto inter-módulos sólo usa barrels).

---

## 6. CHECKLIST DE VERIFICACIÓN PRE-COMMIT (GATEKEEPER)

Antes de dar por finalizado o aprobado cualquier cambio de código, se deben cumplir rigurosamente los 4 puntos:

1. **Comprobación Cuádruple:**
```bash
npx tsc -b && npm run lint && npm test -- --run && npm run build

```

*Todos los procesos deben terminar en verde (cero errores/warnings).*
2. **Auditoría de Secretos:**
```bash
grep -rE "sk-[A-Za-z0-9]{10,}|AIza[A-Za-z0-9_-]{30,}" src/ dist/

```

*El resultado debe ser estrictamente vacío.*
3. **Auditoría de Tipado Estricto:**
```bash
grep -rE ": any|as any|@ts-ignore" src/

```

*El resultado debe ser estrictamente vacío.*
4. **Criterios de Aceptación:** Verificar cumplimiento de AC1–AC10 en `SPEC.md` y registro en `tasks/todo.md`.

---

## 7. PENDIENTES Y PASOS SIGUIENTES

* **Activaciones que requieren datos del dueño:** `VITE_WEB3FORMS_ACCESS_KEY` (formulario real), API key + SpreadsheetId de Google Sheets (inventario en vivo), `VITE_CHAT_API_URL` (proxy de chat/contacto), measurement ID de Firebase Analytics, URLs reales de redes sociales del footer (hoy `href="#"`).
* **Despliegue a Producción:** Configuración de Firebase Hosting (`firebase.json` — `.firebaserc` ya existe); incluir rewrite SPA (fallback a `index.html`) para rutas como `/products`.
* **QA Visual:** Verificación visual del Dark Mode en la totalidad de vistas y viewports móviles.
* **Contenido placeholder:** posts del blog y proyectos del portafolio son de muestra — sustituir cuando el dueño entregue casos reales. **(Actualizado 2026-12-23: blog reescrito como guías técnicas institucionales, portafolio convertido en "Aplicaciones", testimonios/equipo ficticios eliminados.)**
* **Offline Capabilities:** Configuración de Service Worker / PWA si se requiere soporte fuera de línea completo.

---

## 8. ACTUALIZACIÓN 2026-12-23 (sesión de mejora B2B)

- **Inventario:** `scripts/extract_inventory.py` ahora toma el `INVENTARIO <año>.xlsx` más reciente (`docs/INVENTARIO 2025.xlsx`). Snapshot regenerado: 242 referencias, corte 2025. Filtros por familia/sistema añadidos.
- **Cotizador:** `InventoryPage` permite agregar referencias, ajustar cantidades y enviar la lista por WhatsApp.
- **Landing B2B:** Hero, productos, aplicaciones, blog, nosotros, contacto, footer y metadata reescritos hacia talleres/constructoras/distribuidores. Se eliminó todo contenido no verificable (testimonios, equipo, proyectos y certificaciones ficticias; newsletter sin backend).
- **Dirección:** unificada a **Cra. 5 # 32-33, Barrio El Porvenir, Cali (cerca a la Galería)** en sitio, JSON-LD, mapa y privacidad.
- **WhatsApp:** canal principal en header, hero, footer, contacto, productos, aplicaciones, blog y flotante.
- **Despliegue:** añadido `firebase.json` con rewrite SPA. Pendiente: cuenta con permisos sobre el proyecto `centraldealuminiosdelvalle`, conexión del dominio y configurar `VITE_WEB3FORMS_ACCESS_KEY` / Google Sheets / analítica.
- **Dependencias:** `npm audit` en 0 vulnerabilidades (jsdom actualizado a 29).
- **Plan de mercadeo:** `MARKETING.md` (diagnóstico 2025, campañas, plantillas WhatsApp, KPIs).
- **Verificación:** `tsc -b`, `lint`, 82 pruebas Vitest, build y 13 pruebas E2E en verde.
- **Publicación (misma fecha):** proyecto Firebase `central-aluminios-valle` creado y desplegado en `https://central-aluminios-valle.web.app` (`.firebaserc` actualizado). El proyecto original `centraldealuminiosdelvalle` no era accesible con la cuenta actual. Dominio `centralaluminiosdelvalle.com` sigue sin DNS/conectar; por eso `SITE_URL`, canonicals, OG, JSON-LD, robots y sitemap apuntan temporalmente al hosting de Firebase. Al conectar el dominio, reemplazar la URL en esos archivos y redeployar.
- **Contacto sin backend:** si no hay `VITE_WEB3FORMS_ACCESS_KEY`, el formulario abre WhatsApp con el mensaje diligenciado (ya no simula envío). Eventos de analítica añadidos para WhatsApp/cotizador.
- **SEO local y conversión (segunda iteración):** añadidas páginas `/perfiles-aluminio-cali` y `/aluminio-el-porvenir-cali`, sección de preguntas frecuentes con `FAQPage` JSON-LD, cotización persistida en `localStorage`, enlaces locales en footer y limpieza de imágenes sin uso.
- **Analítica y SEO de detalle (tercera iteración):** soporte opcional de GA4 vía `VITE_GA4_MEASUREMENT_ID` (sink gtag con eventos de WhatsApp, llamadas, cotizador y formulario), meta description/OG en detalle de blog y aplicaciones, y aviso de privacidad actualizado para incluir WhatsApp.
- **UI/UX (cuarta iteración):** búsqueda de referencias desde el hero hacia `/inventory?q=`, flechas del carrusel ocultas en móvil, toggle de tema compacto en móvil, KPI de inventario en 2 columnas, listado móvil en tarjetas (sin tabla horizontal), filtros de sistema con scroll horizontal, padding superior corregido bajo header fijo, encabezados de producto sin fotos de stock inconsistentes y chat flotante oculto en móvil para priorizar WhatsApp.
- **UI/UX (quinta iteración):** formulario de contacto primero en móvil, botón flotante de WhatsApp oculto en `/contact`, enlace "Ver existencias" por producto hacia inventario filtrado, sincronización de búsqueda/filtros de inventario con la URL (`q`, `stock`, `family`) y pruebas E2E de sincronización.
- **UI/UX (sexta iteración):** contador de unidades de la cotización en el enlace Inventario del header (actualizado por evento desde el inventario), accesos directos por sistema/línea en la home hacia `/inventory?family=...` y persistencia de cotización centralizada en `core/storage/quoteStorage.ts`.

