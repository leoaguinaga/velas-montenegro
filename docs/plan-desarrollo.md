# Plan de Desarrollo — Landing Velas Montenegro

Basado en `docs/prd.md` y `docs/Lineamientos-Visuales-Velas-Montenegro.md`. Stack confirmado: **Astro 7 + React (islands) + Tailwind v4 + shadcn/ui**.

---

## 0. Estado actual del scaffold

Ya instalado / configurado:
- Astro + `@astrojs/react` + Tailwind v4 (vía plugin Vite) — `astro.config.mjs` ok
- shadcn inicializado (`components.json`, estilo `radix-nova`, base color `neutral`) con `button.tsx` como único componente generado
- Fuentes: `@fontsource-variable/geist` (body) ✅ y `@fontsource/passion-one` instalado
- `src/lib/utils.ts` (helper `cn`), alias `@/*` en `tsconfig.json`

Pendiente / por defecto sin tocar:
- `src/styles/global.css`: tema shadcn sigue en escala de grises (oklch neutros), sin paleta de marca
- `src/layouts/Layout.astro`: `lang="en"`, `<title>Astro Basics</title>`, sin meta SEO — es el scaffold por defecto
- `src/pages/index.astro`: solo renderiza el componente `Welcome` de ejemplo
- No existen `/productos`, `/nosotros`, Navbar, Footer, WhatsAppButton, ni formulario

Esto confirma que estamos en fase de **construcción desde cero sobre un scaffold limpio**, no hay deuda que migrar.

---

## 1. Decisiones de diseño y alcance

### Resueltas (2026-07-01)
| Decisión | Resolución | Implicación |
|---|---|---|
| **Tipografía display** | **Passion One** (ya instalada), no Anton | No se instala fuente nueva. Logo, H1/H2 usan Passion One. Falta validar legibilidad en mayúsculas/tracking al construir el Logo. |
| **Hex exacto del morado** | Placeholder premium hasta tener el tono real del empaque | Se define un morado oscuro desaturado de marca en Fase 1 para desbloquear el Design System. Queda documentado como placeholder y se ajusta cuando llegue el hex/foto real del empaque. |
| ~~Mecanismo del formulario~~ | ~~Solo WhatsApp, sin backend~~ | **Superada el 2026-07-01** — ver decisión actualizada abajo. |
| **Mecanismo del formulario (actualizado, 2026-07-01)** | Google Apps Script: guarda el lead en una Google Sheet + envía correo de notificación | El `ContactForm` hace `POST` a un Web App de Apps Script (`siteConfig.leadsEndpoint`, ver `docs/apps-script/`). WhatsApp pasa a ser un canal **secundario** siempre visible ("¿Prefieres WhatsApp? Escríbenos directo"), incluyendo como respaldo automático si el envío falla — coherente con el footer del PRD §5, que ya contemplaba esa opción de apoyo. |

### Aún pendientes — datos de contenido del cliente (PRD §9), usar placeholders hasta confirmación
- Número de WhatsApp oficial (hoy hay un número de **prueba** del equipo, `+51 960606442`, para validar el flujo)
- Años de experiencia / año de fundación
- Horario de atención
- Redes sociales activas
- Precios/condiciones de mayoreo
- Fotografía real de producto (cuántas y cuáles están disponibles)

### Pendiente — despliegue de Google Apps Script
`siteConfig.leadsEndpoint` está vacío. El `ContactForm` ya está listo para usarlo (`src/lib/leads.ts`),
pero mientras no se despliegue, cada envío cae en el estado de error con el aviso de reintentar o
usar WhatsApp. Pasos y código en [`docs/apps-script/README.md`](../docs/apps-script/README.md).

**Resuelto (2026-07-01):** dirección física confirmada — `Mza. H Lote 4, Urb. Chosica del Norte, La Victoria - Chiclayo, Lambayeque`. Se agregó `siteConfig.contact.coordinates` (geocodificado vía OpenStreetMap/Nominatim, precisión a nivel de urbanización — no el lote exacto) y un mapa Leaflet (`LocationMap.astro`) en el Footer, debajo de los links Inicio/Productos/Nosotros.

> Acción recomendada: centralizar estos datos en un único archivo de configuración (`src/lib/site-config.ts`) desde el día 1, para que reemplazar placeholders por datos reales al final sea un cambio de una sola fuente, no una búsqueda en todo el código.

---

## 2. Fase 1 — Fundación: Design System

**Objetivo:** que exista una paleta y tipografía de marca antes de construir cualquier página, para no rehacer estilos después.

- [x] Definir tokens de color en `global.css` (`@theme`), reemplazando los oklch neutros de shadcn:
  - `--brand-purple` (+ `-dark` / `-light`) → morado de marca (PLACEHOLDER, marcado en el CSS para ajustar con el hex real)
  - Acentos por línea expuestos como utilidades Tailwind: `bg-mediana` (rojo/rosa), `bg-grande` (azul), `bg-especial` (lila) — nota: `4f` no es válido como nombre de clase, se usa `especial`
  - `--background` → crema cálido; `--foreground` → gris oscuro cálido; `bg-whatsapp` para el verde
- [x] Mapear manualmente los tokens semánticos de shadcn a la paleta de marca (en vez de re-generar con otro `baseColor`)
- [x] Importar Passion One (400/700/900) como `--font-display` y aplicarla por defecto a H1/H2 vía `@layer base`
- [x] Ajustar `--radius` a `0.75rem` (moderado); heredado por botones/cards/inputs — verificado en preview
- [x] Utilidad `skew-logo` (`@utility`) para la itálica simulada del logo
- [x] Textura papel/grano: `public/textures/grain.svg` + utilidad `texture-grain` (verificada cargando sobre `bg-brand`)
- [x] Componentes shadcn instalados: `card`, `input`, `textarea`, `label`, `radio-group`, `select`. **`form` se excluyó a propósito** (evita react-hook-form + zod; el form solo-WhatsApp usa validación ligera)
- [x] Wiring: `global.css` importado en `Layout.astro` (antes no se cargaba en ningún lado); `lang="es"` y `<title>` reales
- [x] Página temporal de guía de estilo en `/` (`src/pages/index.astro`) para validar el sistema — **se reemplaza por el Home real en Fase 3**. Retirado el scaffold `Welcome.astro` y assets de ejemplo

---

## 3. Fase 2 — Componentes compartidos

**Objetivo:** construir una vez, reutilizar en las 3 páginas.

- [x] `src/lib/site-config.ts`: fuente única de datos (marca, nav, contacto placeholder, mensajes de WhatsApp, líneas de producto) — evita hardcodear datos del cliente en cada componente
- [x] `src/lib/whatsapp.ts`: `buildWhatsAppLink(mensaje, telefono?)` — helper único reutilizado por todos los CTAs
- [x] **Logo** (`Logo.astro`): contenedor fondo morado, padding, fuente display, `skew-logo`, texto crema — sin depender de imagen. Prop `as` para renderizar como `<a>` o `<div>`
- [x] **Navbar** (`Navbar.astro`): logo + links + CTA WhatsApp; menú mobile con toggle en **vanilla JS** (sin isla React — no se justifica hidratar un toggle simple)
- [x] **WhatsAppCTA** (`WhatsAppCTA.astro`, inline) y **WhatsAppFloatingButton** (`WhatsAppFloatingButton.astro`, fijo bottom-right) — comparten `WhatsAppIcon.astro` (SVG del glifo, lucide no incluye marcas registradas)
- [x] **Footer** (`Footer.astro`): logo, descripción, links, datos de contacto (placeholders), textura sutil, `ContactForm` como isla React
- [x] **ContactForm** (`ContactForm.tsx`, `client:visible`): nombre, teléfono, radio tipo de interés, select producto, mensaje. Validación ligera (nombre + teléfono obligatorios) y al enviar arma el mensaje y abre `wa.me` — sin envío a servidor. Se resetea tras enviar
- [x] `Layout.astro`: `lang="es"`, props `title`/`description` (meta), integra Navbar + `<slot/>` + Footer + WhatsAppFloatingButton, `global.css` importado

---

## 4. Fase 3 — Páginas

### Home (`/`) — `src/pages/index.astro`
- [x] Hero: ilustración placeholder de las 3 líneas (`HeroCandles.astro` — reemplazar por foto real en Fase 4), headline + subheadline, CTAs "Cotizar por WhatsApp" / "Ver productos"
- [x] Preview de productos: 3 `ProductPreviewCard` enlazando a `/productos`
- [x] "Por qué elegirnos": 4 features con íconos lucide (renderizados estáticos, sin isla — sin JS de más)
- [x] Sección mayoristas: `bg-brand-dark` + `texture-grain`, CTA WhatsApp con mensaje `wholesale`
- [x] Testimonios: 3 tarjetas — contenido placeholder explícito (PRD ya los marca como placeholder; texto genérico sin nombres reales)
- [x] Banda CTA final antes del footer

### Productos (`/productos`)
- [x] Header de página (título + intro)
- [x] Detalle de cada línea con layout alternado (imagen/texto), `CandleIllustration.astro` como placeholder visual, CTA WhatsApp con mensaje específico por producto (`siteConfig.whatsapp.messages.product(name)`)
- [x] Tabla comparativa (Línea / Uso sugerido / Color de etiqueta) — se incluyó, no se dejó fuera
- [x] Sección mayoristas: copy de "precios preferenciales" sin inventar cifras (precios reales pendientes, PRD §9), CTA WhatsApp
- [x] Banda CTA final

### Nosotros (`/nosotros`)
- [x] Hero con `HeroCandles.astro`
- [x] Historia: copy genérico + `siteConfig.brand.historyPlaceholder` visible hasta confirmar fundación/años (PRD §9)
- [x] Misión y valores: 4 bloques con íconos lucide (Tradición familiar, Calidad artesanal, Cerca del cliente, Duran más)
- [x] Proceso de elaboración: 4 pasos genéricos numerados (selección de insumos → elaboración → control de calidad → empaque)
- [x] Bloque "por qué duran más": diferencial de producto
- [x] Banda CTA final

**Nuevo en `site-config.ts`:** cada `ProductLine` ahora incluye `description` y `labelColor`; se agregó `brand.historyPlaceholder`. Sigue siendo la única fuente de datos pendientes del cliente.

**Componentización posterior:** cada sección se extrajo a `src/components/sections/{home,productos,nosotros}/`, con un componente por bloque (`Hero.astro`, `ProductsPreview.astro`, `Wholesale.astro`, `FinalCta.astro`, etc.). Los `src/pages/*.astro` ahora solo componen `<Layout>` + las secciones de su carpeta, sin markup propio. Secciones similares entre páginas (mayoristas, banda CTA final) se mantuvieron como archivos independientes por página en vez de una abstracción compartida, ya que cada una tiene copy distinto.

---

## 5. Fase 4 — Contenido y assets visuales

- [ ] Recopilar/recortar fotos reales de producto para Hero, cards de `/productos` y "por qué elegirnos" (priorizar calidad sobre cantidad)
- [ ] Set de íconos consistente (mismo grosor/estilo) para features, valores y proceso — usar `lucide-react`, ya instalado, respetando un único estilo (outline)
- [ ] Textura de fondo para los puntos definidos en Fase 1
- [ ] Redactar copy final de cada sección (actualmente placeholders del PRD)
- [ ] Optimización de imágenes vía `astro:assets`

---

## 6. Fase 5 — Formulario y conversión

- [ ] Implementar validación de campos obligatorios del `ContactForm` (feedback inline, sin submit a servidor)
- [ ] Helper único `buildWhatsAppLink(mensaje, telefono)` reutilizado por `ContactForm`, `WhatsAppButton`, CTAs de Hero, cards de producto y sección mayoristas — un solo lugar que arma el texto prellenado según el contexto (genérico, por producto, o con los datos capturados en el formulario)
- [ ] Confirmar número de WhatsApp real antes de lanzar (placeholder hasta entonces)

---

## 7. Fase 6 — QA y lanzamiento

- [ ] Revisión responsive mobile-first en los 3 breakpoints principales (el tráfico esperado es mayormente mobile vía WhatsApp/redes)
- [ ] Verificar botón WhatsApp accesible en ≤1 tap desde cualquier página/scroll
- [ ] Formulario: validar feedback de envío y manejo de errores
- [ ] Consistencia visual entre las 3 páginas (tipografía, radios, paleta)
- [ ] Performance: Lighthouse / tiempos de carga (Astro + imágenes optimizadas)
- [ ] Accesibilidad básica: contraste de color (especialmente texto sobre morado oscuro), estados focus visibles
- [ ] Checklist final contra criterios de éxito del PRD (§10)

---

## 8. Orden de ejecución sugerido

1. Fase 1 (Design System) — bloquea todo lo visual
2. Fase 2 (Componentes compartidos) — Layout, Navbar, Footer, WhatsAppButton, Logo
3. Fase 3 en paralelo por página, empezando por Home (mayor visibilidad)
4. Fase 4 y 5 se entrelazan con Fase 3 (cada sección necesita su contenido/CTA al construirse)
5. Fase 6 al final, pero con checks parciales de responsive tras cada página

**Siguiente paso inmediato:** con las 3 decisiones de la sección 1 ya resueltas, empezar la Fase 1 (Design System) — tokens de color placeholder, Passion One como fuente display, y componentes base de shadcn.
