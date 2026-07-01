# Lineamientos Visuales — Velas Montenegro

## 1. Dirección general

Estética **artesanal-tradicional con calidez**, sin caer en lo anticuado ni en lo corporativo-frío. El sitio debe sentirse como una marca familiar con historia, pero con una ejecución visual cuidada y moderna. Referencia directa al empaque del producto, pero **reinterpretada**: no se copian los colores tal cual, se refinan.

---

## 2. Paleta de colores

**Enfoque:** inspirado en el empaque, no literal. El morado del papel es la base de marca; los colores de las 3 líneas de producto (rojo, azul, lila) se usan como acentos, pero en versiones más refinadas/desaturadas que las etiquetas originales — evitar que se vean como "colores de impresión comercial".

| Uso | Color | Referencia |
|---|---|---|
| **Base / Marca** | Morado oscuro (del empaque, refinado) | Fondo de logo, secciones destacadas, footer |
| **Acento — Mediana** | Rojo/rosa desaturado | Detalles de esa línea de producto |
| **Acento — Grande** | Azul desaturado | Detalles de esa línea de producto |
| **Acento — 4F Especial** | Lila/morado claro | Detalles de esa línea de producto |
| **Neutro fondo** | Blanco cálido / crema | Fondo general del sitio |
| **Texto principal** | Gris oscuro cálido (no negro puro) | Cuerpo de texto |

> Nota de implementación: extraer el hex exacto del morado del empaque como punto de partida, y desaturar/ajustar luminosidad hasta lograr una versión "premium" del mismo tono.

---

## 3. Tipografía

- **Display (títulos, headlines, logo):** **Anton** — misma fuente del logo, usada también en H1/H2 de cada sección para dar coherencia entre marca y jerarquía tipográfica. Uso moderado: solo títulos, no párrafos.
- **Texto de cuerpo (body, párrafos, labels, formularios):** **Geist** — sans-serif limpia, moderna, muy legible, contraste intencional con el peso del display.
- **Jerarquía:**
  - H1/H2 → Anton, mayúsculas o con tracking amplio (evocando el logo)
  - H3/subtítulos, body, botones, formularios → Geist

---

## 4. Fotografía e imágenes

**Situación:** pocas fotos reales de producto disponibles. Estrategia mixta:

- **Fotos reales** → usarlas como elemento protagonista en momentos clave: Hero, cards de producto en `/productos`, sección "por qué elegirnos". Priorizar calidad sobre cantidad — mejor pocas fotos bien tratadas (recortadas, con buen contraste sobre fondo) que rellenar con fotos débiles.
- **Íconos e ilustraciones simples** → cubren el resto: features, pasos del proceso de elaboración, bloques de valores/misión, indicadores de confianza. Deben mantener un estilo de línea simple, coherente entre sí (mismo grosor de trazo, mismo estilo — outline o filled, no mezclar).
- Evitar fotografía de stock genérica que no encaje con el tono artesanal de la marca.

---

## 5. Textura

Uso **sutil**, no invasivo:
- Aplicar textura tipo papel/grano únicamente en 1-2 puntos del sitio (candidatos: fondo del Hero, fondo del Footer, o fondo de la sección morada de "mayoristas").
- El resto del sitio debe mantenerse en color plano/limpio para no saturar visualmente ni afectar legibilidad.
- La textura debe ser discreta — un efecto de fondo, nunca competir con el contenido o el texto.

---

## 6. Formas y bordes

- **Bordes redondeados suaves** en todos los elementos: cards, botones, inputs de formulario, contenedores de sección.
- Radio moderado (ni completamente recto/industrial, ni pill/muy redondeado) — transmite cercanía y amabilidad sin perder solidez de marca.
- Consistencia: mismo radio de borde en todos los componentes similares (todas las cards con el mismo `border-radius`, todos los botones con el mismo, etc.)

---

## 7. Botones y CTAs

- Botón WhatsApp: siempre reconocible (verde característico + ícono), diferenciado del resto de la paleta de marca para que destaque como acción rápida.
- Botones de marca (morado): bordes redondeados suaves, buen contraste con el fondo.
- Estados hover/focus con transición suave, no abrupta — refuerza la sensación artesanal/cuidada.

---

## 8. Resumen rápido (para referencia en desarrollo)

| Elemento | Definición |
|---|---|
| Paleta | Morado refinado (base) + rojo/azul/lila desaturados (acentos por línea) + crema/blanco cálido |
| Tipografía display | Anton (logo + títulos) |
| Tipografía body | Geist |
| Fotografía | Fotos reales limitadas, usadas en puntos protagonistas |
| Apoyo visual | Íconos/ilustraciones de línea simple y consistente |
| Textura | Sutil, 1-2 puntos del sitio (hero/footer) |
| Bordes | Redondeados suaves, consistentes en todos los componentes |
| Tono general | Artesanal-tradicional con calidez, ejecución moderna |
