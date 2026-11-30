# Dirección estética
Calma clínica con calidez natural: mucho blanco, verde oliva como único acento de marca, tipografía editorial y formas orgánicas suaves. Debe sentirse como un espacio de recuperación, no como un hospital. Evita el azul médico y las tarjetas idénticas.

# Paleta (tokens semánticos, contraste AA)
| Token | Valor | Uso |
|---|---|---|
| --color-bg | #FFFFFF | fondo |
| --color-surface | #F6F7F1 | secciones alternas (blanco cálido) |
| --color-surface-olive | #E7EAD3 | tarjetas destacadas |
| --color-olive-500 | #6B7A2F | acento visual, iconos |
| --color-olive-600 | #55622A | botones, enlaces (blanco sobre él: 6.4:1) |
| --color-olive-800 | #3A441D | hover, titulares sobre fondo claro |
| --color-ink | #1F2414 | texto principal (15:1 sobre blanco) |
| --color-ink-muted | #4F5640 | texto secundario (7.5:1) |
| --color-line | #DDE0CC | bordes |

# Tipografía
- Titulares: Fraunces (serif con carácter), pesos 500-600, tracking -0.02em.
- Cuerpo y UI: Inter, 400/500, interlineado 1.6.
- Escala: 14 / 16 / 18 / 24 / 36 / 56-72 (h1 con clamp).

# Espaciado, radios y sombras
- Espaciado base 4px; secciones con 96px vertical (64px móvil).
- Radios: 12px tarjetas, 999px botones, 28px imágenes.
- Sombras: suaves y teñidas de oliva, `0 8px 30px rgba(58,68,29,.08)`.

# Motion
- Curva de entrada: cubic-bezier(.22,1,.36,1); salida: cubic-bezier(.4,0,.2,1). Nunca ease-in en entradas.
- Duraciones: 150ms micro, 400-600ms entradas, stagger 60ms.
- Solo transform y opacity; respetar prefers-reduced-motion.
- El motion lo aplica solo el motion-specialist.

# Librerías elegidas y motivo
- Astro: HTML estático rápido, ideal para SEO.
- Tailwind: tokens y consistencia.
- Motion: animaciones de entrada y scroll ligeras.

# Imágenes
- Demo: fotos generadas con luz natural, tonos claros y verdes; sin stock genérico. Sustituir por las de Instagram cuando estén disponibles.
- Formatos AVIF/WebP, `alt` descriptivo, dimensiones fijas para evitar CLS.
- Logo: placeholder SVG (hoja/trazo en verde oliva + wordmark "Terafísica").

# Variante elegida del hero
Pendiente de aprobación del usuario (ver prototypes/hero/).
