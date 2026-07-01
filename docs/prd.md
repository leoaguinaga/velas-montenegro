# PRD — Landing Web Velas Montenegro

## 1. Resumen del proyecto

**Cliente:** Velas Montenegro
**Rubro:** Fabricación y venta de velas artesanales
**Ubicación:** Chiclayo, Lambayeque, Perú
**Eslogan:** "Duran más que las demás"

Velas Montenegro es una empresa peruana de velas artesanales que actualmente no cuenta con presencia web. El proyecto consiste en desarrollar una landing page comercial que sirva como canal de captación de clientes finales y mayoristas (bodegas, mercados, negocios), con dos vías de conversión principales: formulario de contacto y WhatsApp.

---

## 2. Objetivos

### Objetivo general
Desarrollar un sitio web (Astro) que presente la marca, sus 3 líneas de producto, y genere leads calificados a través de formulario y WhatsApp.

### Objetivos específicos
- Comunicar la identidad de marca (tradición, durabilidad, origen Chiclayo).
- Presentar las 3 líneas de producto de forma clara y diferenciada.
- Facilitar el contacto directo por WhatsApp en cualquier punto del sitio.
- Captar leads de dos segmentos distintos: consumidor final y mayorista/negocio.
- Ser responsive y funcionar correctamente en mobile (canal principal de tráfico esperado: WhatsApp/redes).

---

## 3. Alcance

### Incluido en esta fase
- 3 páginas: `/` (Home), `/productos`, `/nosotros`
- Componentes compartidos: Navbar, Footer (con formulario de contacto integrado), botón flotante de WhatsApp
- Diseño responsive mobile-first
- Identidad visual basada en el empaque del producto (paleta morada + acentos por línea de producto)
- Logo tipográfico (sin depender de archivo de imagen)

### Fuera de alcance (fase actual)
- Página `/contacto` independiente (el contacto vive en el footer)
- E-commerce / carrito de compra / pasarela de pagos
- Panel de administración o CMS
- Blog

---

## 4. Producto: líneas y branding

| Línea | Color de etiqueta | Uso sugerido |
|---|---|---|
| Mediana | Rosa / Rojo | Consumo doméstico |
| Grande | Celeste / Azul | Hogar / eventos |
| 4F Especial | Morado / Lila | Uso especial / mayoreo |

**Empaque:** papel color morado oscuro, logo de un león, texto "VELAS MONTENEGRO" en tipografía bold/condensada con ligero itálico.

**Logo del sitio (versión tipográfica):**
- Contenedor con fondo morado oscuro (tono extraído del empaque), padding horizontal y vertical (`px`, `py`)
- Fuente display: **Anton** (Google Fonts) — alternativas: Archivo Black, Fjalla One
- Efecto `skew` leve por CSS para simular la itálica del logo original
- Color de texto: blanco / crema

---

## 5. Arquitectura de información

### Componentes compartidos (todas las páginas)

**Navbar**
- Logo
- Links: Inicio, Productos, Nosotros
- Botón CTA WhatsApp

**WhatsAppButton**
- Botón flotante, fijo (bottom-right)
- Visible en todo el scroll y en todas las páginas
- Mensaje prellenado genérico (Home/Nosotros) o específico por producto (Productos)

**Footer**
- Logo + descripción corta
- Links rápidos
- Datos de contacto (dirección, horario, redes)
- **Formulario de contacto** (único, reutilizado en las 3 páginas):
  - Nombre completo
  - Teléfono
  - Tipo de interés (radio: Consumidor final / Mayorista)
  - Producto de interés (select: Mediana, Grande, 4F Especial, No estoy seguro)
  - Mensaje
  - Botón "Enviar consulta"
  - Texto de apoyo: opción de continuar por WhatsApp

---

### 5.1 Página: Home (`/`)

1. Hero — foto de las 3 velas, headline + subheadline, CTAs "Cotizar por WhatsApp" y "Ver productos"
2. Vista previa de productos — 3 cards con link a `/productos`
3. Por qué elegirnos — features (duración, precio mayorista, experiencia, cobertura)
4. Para negocios/mayoristas — sección destacada (fondo morado oscuro), CTA WhatsApp
5. Testimonios — 2-3 tarjetas (placeholder)
6. Banda CTA final antes del footer

### 5.2 Página: Productos (`/productos`)

1. Header de página — título + intro
2. Detalle de cada línea (Mediana, Grande, 4F Especial) — foto, descripción, uso recomendado, CTA WhatsApp específico por producto
3. Tabla comparativa (opcional)
4. Sección mayoristas — precios por volumen, CTA WhatsApp
5. Banda CTA final antes del footer

### 5.3 Página: Nosotros (`/nosotros`)

1. Hero — título + imagen/ilustración
2. Historia — origen, años en el mercado, tradición
3. Misión y valores — 4 bloques con ícono
4. Proceso de elaboración (opcional)
5. Bloque "por qué duran más" — diferencial de producto
6. Banda CTA final antes del footer

---

## 6. Diseño / Identidad visual

- **Paleta:** morado oscuro (base, del empaque) + acentos rojo, azul y lila (uno por línea de producto), fondo neutro blanco/crema
- **Tipografía display (logo/headlines):** Anton
- **Tipografía de texto:** por definir, debe ser legible y de estilo comercial-cálido, no minimalista-tech
- **Enfoque:** artesanal pero confiable/profesional, no corporativo frío
- **Mobile-first**, totalmente responsive

---

## 7. Stack técnico

- **Framework:** Astro
- **Prototipado visual:** Stitch (Google) / Lovable — exploración de diseño previa al build
- **Build final:** Claude Code
- **Formulario:** por definir mecanismo de envío (endpoint propio, servicio tipo Formspree, o integración directa a WhatsApp vía `wa.me` con datos precargados)

---

## 8. CTAs y conversión

| CTA | Ubicación | Acción |
|---|---|---|
| Botón WhatsApp flotante | Global, todas las páginas | Abre chat de WhatsApp con mensaje prellenado |
| "Cotizar por WhatsApp" | Hero (Home) | Abre WhatsApp |
| "Ver productos" | Hero (Home) | Navega a `/productos` |
| "Pedir por WhatsApp" (por producto) | Cards de producto | Abre WhatsApp con mensaje específico del producto |
| "Cotización para tu negocio" | Sección mayoristas (Home y Productos) | Abre WhatsApp |
| Formulario de contacto | Footer (todas las páginas) | Envía consulta / opción de continuar por WhatsApp |

---

## 9. Información pendiente de confirmar con el cliente

- Número de WhatsApp oficial
- Dirección física exacta
- Años de experiencia / fundación de la empresa
- Horario de atención
- Redes sociales activas (Facebook, Instagram, etc.)
- Precios de mayoreo / condiciones para negocios
- Tono exacto del morado del empaque (para extraer el hex definitivo)

> Mientras no se confirmen, se usan placeholders en el desarrollo.

---

## 10. Criterios de éxito

- Sitio responsive funcionando correctamente en mobile y desktop
- Botón de WhatsApp accesible desde cualquier punto del sitio en menos de 1 clic/tap
- Formulario funcional y validado (campos obligatorios, feedback de envío)
- Tiempo de carga optimizado (Astro, imágenes optimizadas)
- Identidad visual consistente entre las 3 páginas
