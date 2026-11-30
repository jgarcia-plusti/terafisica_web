# Propiedad de archivos

Antes del build paralelo, el Web Director arma esta tabla y la incluye en el prompt de cada builder.

| Sección | Archivo (exclusivo) | Dueño |
|---|---|---|
| Hero | `src/sections/Hero.astro` | section-builder #1 |
| Features | `src/sections/Features.astro` | section-builder #2 |
| Pricing | `src/sections/Pricing.astro` | section-builder #3 |

## Reglas
- Un archivo = un dueño. Ningún builder edita archivos de otro.
- Son del `frontend-architect`: configuración, layout, estilos globales, `src/components/ui/*`, página ensambladora.
- Cambios compartidos: el builder los pide en su respuesta; el Director los aplica o reenvía al arquitecto.
- Si hay riesgo de colisión, invoca a los builders con `Workspace: share`.
- Tras el build paralelo, el Director corre `npm run build` antes de pasar a motion.
