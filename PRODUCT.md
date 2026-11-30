# Producto
- Nombre / marca: Terafísica (demo)
- Propuesta de valor: Fisioterapia personalizada que te devuelve el movimiento y alivia tu dolor, con un plan claro desde la primera sesión.
- Audiencia: Adultos con dolor musculoesquelético (espalda, cuello, rodilla, hombro), deportistas aficionados y pacientes postquirúrgicos que buscan fisioterapia cerca de ellos.
- Objetivo de conversión (CTA primario): "Agenda tu cita por WhatsApp" (header, hero, cierre y botón flotante móvil). Todo lo demás son enlaces de texto.
- Tono de voz: Cercano, profesional, tranquilo. Sin tecnicismos innecesarios ni promesas de cura.
- SEO:
  - title (≤60): Fisioterapia en [CIUDAD] | Terafísica — Agenda tu cita
  - description (≤155): Clínica de fisioterapia en [CIUDAD]: rehabilitación, terapia manual y fisioterapia deportiva con plan personalizado. Agenda por WhatsApp.
  - og:image: [DATO PENDIENTE] (1200x630, verde oliva sobre blanco)
  - keywords: fisioterapia en [CIUDAD], clínica de fisioterapia, rehabilitación, fisioterapeuta deportivo, dolor de espalda, terapia manual, masaje terapéutico, readaptación postquirúrgica
  - GEO (respuestas de IA): headings semánticos (un h1, h2 por sección, h3 por tarjeta), FAQ en lenguaje natural idéntica en HTML y JSON-LD, `llms.txt` con resumen de servicios, `robots.txt` que permite GPTBot, ClaudeBot, PerplexityBot y Google-Extended, datos NAP consistentes.
  - JSON-LD: `MedicalClinic` + `Physiotherapy` (servicios, horarios, geo) y `FAQPage` con las 8 preguntas. Sin `aggregateRating` hasta tener reseñas reales.

# Mapa de secciones
## 1. Header — archivo: src/sections/Header.astro
- Objetivo: orientar y convertir desde cualquier punto.
- Titular: logo + navegación (Servicios, Método, Equipo, FAQ, Contacto)
- CTA: Agenda tu cita por WhatsApp

## 2. Hero — archivo: src/sections/Hero.astro
- Objetivo: que en 5 segundos se entienda qué haces, para quién y cómo agendar.
- Titular (h1): Vuelve a moverte sin dolor
- Subtítulo: Fisioterapia personalizada en [CIUDAD]. Evaluamos, tratamos y te enseñamos a mantener tu mejoría.
- Bullets: Evaluación inicial completa · Plan a tu medida · Seguimiento por WhatsApp
- CTA: Agenda tu cita por WhatsApp
- Prueba social: "[DATO PENDIENTE] pacientes atendidos" (cifra a confirmar)

## 3. Servicios — archivo: src/sections/Servicios.astro
- Objetivo: que cada visitante reconozca su problema.
- Titular (h2): Tratamientos para cada tipo de dolor
- Subtítulo: Combinamos técnicas según lo que tu cuerpo necesita.
- Tarjetas (h3): Rehabilitación funcional · Fisioterapia deportiva · Terapia manual · Masaje terapéutico · Electroterapia · Readaptación postquirúrgica (cada una con 1-2 frases sobre a quién ayuda)
- CTA: enlace "Cuéntanos tu caso por WhatsApp"
- Prueba social: ninguna

## 4. Cómo trabajamos — archivo: src/sections/Metodo.astro
- Objetivo: reducir la incertidumbre de la primera visita.
- Titular (h2): Así será tu primera sesión
- Pasos: 1. Escuchamos tu historia · 2. Evaluamos tu movimiento · 3. Diseñamos tu plan · 4. Te acompañamos hasta el alta
- CTA: enlace "Reserva tu evaluación"
- Prueba social: [DATO PENDIENTE] duración y precio de la evaluación

## 5. Equipo — archivo: src/sections/Equipo.astro
- Objetivo: generar confianza con personas reales.
- Titular (h2): Fisioterapeutas que te explican cada paso
- Perfiles demo (3): nombre, especialidad, una línea; credenciales [DATO PENDIENTE]
- CTA: ninguno
- Prueba social: cédulas y experiencia [DATO PENDIENTE]

## 6. Testimonios — archivo: src/sections/Testimonios.astro
- Objetivo: validar con experiencias de pacientes.
- Titular (h2): Lo que cuentan nuestros pacientes
- Cuerpo: 3 testimonios DEMO (marcados; reemplazar por reales antes de publicar)
- CTA: ninguno
- Prueba social: reseñas de Google [DATO PENDIENTE]

## 7. FAQ — archivo: src/sections/Faq.astro
- Objetivo: resolver objeciones y alimentar a buscadores e IA.
- Titular (h2): Preguntas frecuentes
- 8 preguntas: ¿Necesito receta médica? · ¿Cuánto dura una sesión? · ¿Cuántas sesiones necesitaré? · ¿Duele el tratamiento? · ¿Atienden deportistas? · ¿Trabajan con pacientes postquirúrgicos? · ¿Cuánto cuesta la primera consulta? · ¿Cómo agendo mi cita?
- Respuestas: breves, directas, sin promesas de cura; precios y recetas [DATO PENDIENTE]
- CTA: enlace "Escríbenos por WhatsApp"

## 8. Contacto — archivo: src/sections/Contacto.astro
- Objetivo: cierre y conversión final.
- Titular (h2): Da el primer paso hoy
- Subtítulo: Escríbenos y te respondemos en [SLA PENDIENTE].
- Cuerpo: dirección, horarios, teléfono, mapa (todo [DATO PENDIENTE])
- CTA: Agenda tu cita por WhatsApp

## 9. Footer — archivo: src/sections/Footer.astro
- Objetivo: navegación secundaria y datos legales.
- Contenido: logo, enlaces, redes (Instagram [DATO PENDIENTE]), aviso de privacidad [DATO PENDIENTE], © Terafísica

# [DATO PENDIENTE] consolidado
Ciudad/país, teléfono/WhatsApp, dirección y coordenadas, horarios, correo, dominio, precios, duración de sesiones, política de receta, credenciales del equipo, nº de pacientes/reseñas, redes y Google Business, aviso de privacidad, og:image, tiempo de respuesta.
