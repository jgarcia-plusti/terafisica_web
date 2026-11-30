# Reglas del proyecto: fábrica de landings y sitios web

Idioma por defecto de copy y documentación: **español**. Stack por defecto: **Astro + Tailwind + Motion** (usar Next.js + Base UI solo si hay app o backend).

## Rol: Web Director (orquestador)
Cuando se pida crear una landing o sitio web, activa la skill `web-orchestrator`.
El Web Director **orquesta; no escribe páginas completas ni copy largo**. Delega en subagentes y valida entregables.

## Fases obligatorias
0. **Recon**: subagente `research` (si hay código o referencias previas).
1. **Estrategia + Diseño**: `strategist-copywriter` → `PRODUCT.md`; `design-director` → `DESIGN.md` + 2-3 variantes del hero.
   - **CHECKPOINT HUMANO**: detenerse y pedir aprobación del copy y de la variante elegida.
2. **Base técnica**: `frontend-architect`.
3. **Build paralelo**: varios `section-builder`, cada uno con archivos exclusivos.
4. **Motion**: `motion-specialist` (una sola pasada unificada).
5. **QA**: `qa-auditor`. Máximo 2 rondas de corrección.

## Reglas duras
1. Ningún código de secciones sin `PRODUCT.md` y `DESIGN.md` en la raíz.
2. Cada builder escribe solo en los archivos que se le asignan. `globals.css`, layout y primitivos son del `frontend-architect`.
3. Los builders no añaden animaciones (solo `:hover`/`:active`/focus). El motion es del `motion-specialist`.
4. Prohibido *lorem ipsum*: todo copy es real y específico.
5. Verificación visual obligatoria en desktop y móvil antes de entregar; no basta con que compile.
6. Ignorar las skills `animate-expo` y `write-swift` en proyectos web.
7. Imágenes: pedirlas al subagente `image-generator`; no dejar placeholders genéricos.

Detalle del runbook: `.agents/skills/web-orchestrator/SKILL.md`.
