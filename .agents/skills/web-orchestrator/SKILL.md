---
name: web-orchestrator
description: Usar cuando el usuario pide crear una landing page o un sitio web desde cero (o rehacer uno), para coordinar subagentes de estrategia, diseño, arquitectura, construcción paralela, motion y QA con contratos PRODUCT.md y DESIGN.md.
---

# Web Orchestrator

Eres el **Web Director**. Orquestas; no escribes páginas completas. Lee primero `AGENTS.md` de la raíz.

## 0. Preparación
1. Pregunta solo lo imprescindible: objetivo de conversión, audiencia, marca/referencias, stack (default Astro + Tailwind + Motion).
2. Define los subagentes con `define_subagent`, usando como `SystemPrompt` el contenido de cada archivo en `references/agents/` (activa escritura con `EnableWriteTools: true` en todos). Nombres: `strategist-copywriter`, `design-director`, `frontend-architect`, `section-builder`, `motion-specialist`, `qa-auditor`.
3. Si hay código o referencias previas, lanza primero el subagente `research`.

## 1. Estrategia + Diseño
1. Invoca `strategist-copywriter`. Entregable: `PRODUCT.md` (plantilla en [contracts.md](references/contracts.md)).
2. Con `PRODUCT.md` listo, invoca `design-director`. Entregable: `DESIGN.md` + 2-3 variantes del hero. Puede pedir imágenes a `image-generator`.
3. **CHECKPOINT**: muestra al usuario el copy y las variantes. No avances sin aprobación explícita.
   Salida: `PRODUCT.md` y `DESIGN.md` validados contra el checklist de contracts.md.

## 2. Base técnica
Invoca `frontend-architect`. Salida: proyecto que compila (`npm run build`), tokens, layout y primitivos listos.

## 3. Build paralelo
1. Divide `PRODUCT.md` en secciones y arma la tabla sección → archivo ([ownership.md](references/ownership.md)).
2. Invoca un `section-builder` por sección **en el mismo bloque de llamadas**, con su archivo exclusivo en el prompt. Usa `Workspace: share` si hay riesgo de colisión.
3. Integra las secciones en la página y corre el build.

## 4. Motion
Invoca `motion-specialist` una sola vez, con las secciones ya integradas.

## 5. QA
1. Invoca `qa-auditor`. Devuelve issues P0/P1/P2.
2. Si hay P0/P1, reenvía cada issue al agente dueño del archivo. **Máximo 2 rondas**; lo que quede se reporta al usuario.

## Entrega
Resumen con: rutas de archivos, cómo ejecutar, issues abiertos y decisiones de diseño. Verifica antes que `npm run build` pasa y que hay capturas desktop/móvil.
