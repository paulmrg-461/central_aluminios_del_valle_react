# Plan de mercadeo — Central de Aluminios del Valle

**Actualizado:** 2026-12-23
**Alcance:** Cali, Valle del Cauca (bodega en Cra. 5 # 32-33, Barrio El Porvenir, cerca a la Galería) y despachos nacionales.
**Fuente de datos:** `docs/INVENTARIO 2025.xlsx` (ventas e inventario 2025). Al recibir el cierre 2026 se actualizan cifras, stock y snapshot del sitio (`npm run data:inventory`).

---

## 1. Diagnóstico del negocio (datos 2025)

| Indicador | Valor |
|---|---:|
| Facturación 2025 | ~$1.712 millones COP |
| Promedio mensual | ~$142,7 millones COP |
| Picos | Diciembre $258,9 M · Agosto $235,6 M · Marzo $183,3 M |
| Valles | Mayo $98,7 M · Septiembre $99,3 M |
| Facturas / clientes | 837 facturas · 106 clientes |
| Ticket mediano / promedio | $972.500 / $2,06 M COP |
| Facturas > $3 M | 148 de 837 |
| Concentración | Top 10 clientes = 57% de ingresos · Top 20 = 74% |
| Clientes activos por mes | 18–37 |
| Recompra | 21 clientes con 10+ facturas; el mayor con 146 |
| Inventario | 242 referencias · 18.575 unidades · 49 en stock bajo · 62 sin stock |
| Líneas con más facturación | Enganche, traslape, jamba, T215, T244, F06, sillar, horizontal, U78, cabezal, ALN315, nave, T103, ALN1101/1102, mosquitero |

**Lectura comercial:** es un negocio B2B de distribución de perfiles, accesorios y vidrio con recompra frecuente. La oportunidad inmediata es **retener y reactivar** a los clientes existentes; la adquisición nueva se apoya en inventario visible, WhatsApp y búsquedas locales.

**Posicionamiento:** *Importadores directos de perfiles de aluminio, accesorios y vidrio con stock local en Cali para talleres de aluminiería, constructoras y distribuidores.*

**Público objetivo:**
1. Talleres de aluminiería (compra recurrente por referencia).
2. Constructoras y obra (cotización por despiece y fechas).
3. Ferreterías y distribuidores (mayorista).
4. Arquitectos e instaladores (asesoría técnica).

---

## 2. Landing: qué se implementó y qué falta

### Implementado en el repo
- Reposicionamiento B2B en Hero, productos, aplicaciones, blog, nosotros, contacto y metadata.
- Inventario regenerado desde `INVENTARIO 2025.xlsx` (242 referencias), filtros por sistema/línea (5020, 744, 8025, 7038, 4215, tubulares, canales, ALN, mosquiteros), búsqueda, estado de stock y fecha de corte.
- Cotizador: agregar referencias desde el inventario, ajustar cantidades y enviar la lista por WhatsApp.
- WhatsApp como canal principal: botón flotante, header, hero, footer, contacto, productos, aplicaciones y artículos.
- Eliminación de contenido no verificable: testimonios, equipo, proyectos y certificaciones inventadas; blog reescrito con autor institucional; se quitó el newsletter que no persistía suscripciones.
- Dirección unificada a **Barrio El Porvenir** (footer, contacto, privacidad, JSON-LD, mapa, `AGENTS.md`).
- SEO local: title/description B2B, keywords locales, `areaServed` y dirección en JSON-LD, sitemap actualizado.
- Páginas locales `/perfiles-aluminio-cali` y `/aluminio-el-porvenir-cali`, sección de preguntas frecuentes con `FAQPage` JSON-LD y enlaces locales en el footer.
- Cotización persistida en `localStorage` para no perder la lista al navegar.
- `firebase.json` con rewrite SPA para publicar en Firebase Hosting; publicado en `https://central-aluminios-valle.web.app`.

### Pendiente para publicar
1. **Deploy:** desplegar `dist/` en Firebase Hosting con un usuario con permisos sobre el proyecto `centraldealuminiosdelvalle` y conectar el dominio `centralaluminiosdelvalle.com` (hoy no resuelve).
2. **Formulario real:** crear `VITE_WEB3FORMS_ACCESS_KEY` restringida al dominio (o backend proxy) para que los mensajes del formulario lleguen al correo. Mientras tanto, el botón de WhatsApp sí funciona.
3. **Inventario en vivo (opcional):** conectar Google Sheets (`VITE_GOOGLE_SHEETS_API_KEY` + `VITE_GOOGLE_SHEETS_ID`) o actualizar el snapshot con el cierre 2026.
4. **Analítica:** configurar GA4/Search Console/Clarity (o `VITE_FIREBASE_*`) para medir clics a WhatsApp, llamadas, búsquedas y cotizaciones.
5. **Fotos reales:** reemplazar imágenes de stock por fotos de bodega, stock, despachos y equipo; actualizar `og.png`.
6. **Google Business Profile:** reclamar/optimizar con dirección, horario, teléfono, categoría de materiales de construcción, fotos, productos, publicaciones y reseñas.
7. **Precios:** definir qué precios se publican y cuáles solo se cotizan por volumen.

---

## 3. Estrategia de mercadeo 90 días

### Fase 1 — Fundación (días 1–15)
- Publicar la landing y verificar formulario/WhatsApp con 5 pruebas reales.
- Unificar NAP en web, Google Maps, Google Business Profile y directorios.
- Cargar 15–20 fotos reales en Google Business Profile y pedir reseña a los 20 clientes con más facturas.
- Medir línea base: clientes activos, ticket, referencias sin stock más consultadas.

### Fase 2 — Retención y reactivación (días 16–45, mayor ROI)
- Segmentar los 106 clientes: activos, en riesgo (60–90 días sin compra), dormidos (+90 días), top 20.
- Campaña individual de WhatsApp a dormidos y en riesgo (ver plantillas abajo).
- Difusión semanal de stock y lista de precios actualizada a clientes activos.
- Visita presencial a los top 20.
- Cross-sell: perfiles → accesorios → vidrio; 5020 → 744/8025.
- Programa de referidos: cliente que trae un taller nuevo recibe descuento/credito en su próxima compra.
- Recordatorios de recompra según frecuencia histórica.

**Meta 45 días:** +15 clientes activos al mes, reactivar 15–20, subir ticket promedio 10–15%.

### Fase 3 — Adquisición (días 46–90)
| Canal | Acción | Presupuesto de prueba |
|---|---|---|
| Google Business Profile / Maps | Fotos, productos, publicaciones semanales, reseñas, "cómo llegar" | $0 |
| Google Search Ads | Búsquedas locales de intención alta: "perfiles de aluminio Cali", "venta de aluminio Cali", "vidrio templado Cali", "aluminio El Porvenir" | $800k–1,2M COP/mes |
| Meta/Instagram Click to WhatsApp | Segmentar Cali y Valle: carpinteros, alumineros, maestros de obra, constructoras | $500k–800k COP/mes |
| Aliados | Ferreterías y distribuidores en Palmira, Yumbo, Jamundí, Buga, Tuluá, Popayán | Comisión / precio mayorista |
| Offline | QR en bodega, cotizaciones y recibos; tarjetas; visitas a obra | Bajo |
| Contenido | 1 guía técnica/mes, 2–3 videos cortos/semana de stock y despachos | $0 |

**Regla:** no escalar pauta hasta tener tracking de clics a WhatsApp y cotizaciones; medir costo por lead calificado y apagar lo que no convierta.

---

## 4. Mensajes de WhatsApp (plantillas)

**Primer contacto / cotización**
> Hola [nombre], gracias por escribir a Central de Aluminios del Valle. Para cotizarte rápido envíame: 1) referencia(s), 2) cantidad(es) y 3) ciudad de entrega. También puedes revisar existencias en [link del sitio]/inventory.

**Reactivación (+60 días sin compra)**
> Hola [nombre], te saludamos de Central de Aluminios del Valle. Hace un tiempo no nos compras y queremos ayudarte con tu taller: tenemos stock actualizado de [referencias que compraba] y precios por volumen. ¿Te envío la lista actualizada?

**Seguimiento post-cotización (24 h / 72 h)**
> Hola [nombre], ¿pudiste revisar la cotización de [referencia]? Si necesitas ajustar cantidades o combinar referencias, te la actualizo de inmediato.

**Post-venta / reseña**
> Hola [nombre], gracias por tu compra. Si te fue bien con nosotros, ¿nos ayudas con una reseña en Google? [link corto]. Y si necesitas reposición de [referencia], escríbeme directo.

---

## 5. SEO local

- **Título home:** "Central de Aluminios del Valle | Perfiles de aluminio y vidrio en Cali".
- **Palabras clave primarias:** perfiles de aluminio Cali · venta de aluminio y vidrio Cali · accesorios para aluminiería · sistema 5020 · sistema 744 · sistema 8025 · aluminio El Porvenir.
- **Contenido:** mantener guías por sistema (5020/744/8025), cálculo de materiales, vidrio templado vs laminado y publicar 1 artículo nuevo al mes con casos reales.
- **Google Business Profile:** categoría principal "Proveedor de materiales de construcción" (o "Tienda de aluminio y vidrio"), servicios, productos con fotos, horario, WhatsApp y publicaciones semanales con stock/despachos.
- **Reseñas:** pedir a 20 clientes fieles; responder todas; incluir palabras clave naturales en respuestas.
- **Enlaces locales:** ferreterías aliadas, cámaras/gremios de construcción, directorios locales.

---

## 6. KPIs semanales

- Leads (WhatsApp + formulario) por canal.
- Tiempo de primera respuesta (objetivo < 30 min en horario).
- Cotizaciones enviadas y tasa de cierre.
- Clientes activos en el mes (meta: crecer de 18–37 hacia 50+).
- Clientes reactivados y nuevos clientes.
- Ticket promedio y margen bruto.
- Referencias más consultadas sin stock (insumo para compras).
- Reseñas nuevas en Google.
- CPL / CPA por canal cuando haya pauta.

---

## 7. Datos a actualizar cuando llegue el cierre 2026

1. Colocar `INVENTARIO 2026.xlsx` en `docs/` (mismo formato: hoja `INVENTARIO`, columna C = INV ACTUAL).
2. Ejecutar `npm run data:inventory` y verificar el nuevo snapshot.
3. Actualizar cifras de "Nosotros/CTA" (referencias, unidades, clientes) y este documento.
4. Revisar referencias sin stock y ajustar la lista de compras/contenedores.
