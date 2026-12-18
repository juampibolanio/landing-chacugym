# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños y encargados de gimnasios chicos, medianos y grandes en Argentina —desde un dueño que maneja todo solo hasta equipos con recepción— que hoy llevan el control operativo en Excel, cuadernos o WhatsApp y suelen abrir la landing desde el celular.

## Product Purpose

ChacuGym es un SaaS B2B (plataforma web de gestión para gimnasios) desarrollado por Chacú.IO. Permite ordenar la operación diaria del gimnasio sin papeles: control de socios y estados, registro de pagos, seguimiento de vencimientos y lectura clara de ingresos.

Una visita exitosa logra que quien administra un gimnasio entienda rápido cómo ChacuGym ordena su operación sin papeles y pueda avanzar a reclamar un cupo.

## Positioning

Simplicidad, rapidez y cero papeles, enfocado en la operación real diaria de gimnasios en Argentina (medios de pago locales como transferencia y Mercado Pago, acceso web sin instalación y soporte los 7 días) sin funciones infladas ni complejidad innecesaria.

## Operating Context

- Reemplaza flujos manuales llevados hoy en Excel, cuadernos o WhatsApp.
- La plataforma se usa desde navegador web sin instalación, tanto en la PC de recepción como desde el celular.
- La landing suele abrirse primero desde el celular.
- Opera en el contexto argentino, donde el cobro combina efectivo, débito, crédito, transferencia y Mercado Pago.

## Capabilities and Constraints

Capacidades reales confirmadas del producto:

- Alta y control de socios con historial y actualización diaria automática de estados (`activo`, `suspendido`, `inactivo`).
- Planes/membresías con duración flexible y registro de pagos indicando el medio (`efectivo`, `débito`, `crédito`, `transferencia` o `Mercado Pago`).
- Alertas de vencimientos próximos en los siguientes 5 días para mejorar la retención.
- Dashboard de ingresos del mes, comparativa contra el mes anterior y evolución de recaudación de los últimos 12 meses.
- Acceso web sin instalación (PC de recepción o celular) y soporte los 7 días de la semana.

Restricciones durables:

- Diseño mobile-first.
- Cero contenido inventado: no incluir testimonios falsos, logos de gimnasios ficticios, métricas inventadas ni tabla de precios pública.
- Flujo de contacto/acceso: la acción principal ("Reclamar cupo") apunta a la constante centralizada `CLAIM_SPOT_URL` en `src/config/site.ts` (WhatsApp `+54 9 362 401-4034` con mensaje de lanzamiento).
- Las vistas previas del producto deben permanecer limpias y fáciles de reemplazar por capturas reales cuando estén disponibles.

Decisiones o insumos aún pendientes (no inventar):

- Logo definitivo de Chacú.IO (para footer), testimonios reales y capturas reales del dashboard.

## Brand Commitments

- Nombre del producto: **ChacuGym** (plataforma SaaS B2B; no es un gimnasio físico).
- Atribución en footer: **"Desarrollado por Chacú.IO"**.
- Idioma y voz: español rioplatense con voseo argentino consistente, directo y sobrio, sin frases infladas ni clichés de marketing.

## Evidence on Hand

- Logos oficiales de ChacuGym integrados como activos optimizados en `public/brand/` (`chacugym-logo-mark-64.png`, `chacugym-logo-mark.png`, `chacugym-logo-white.png`, verde de marca `#0D7A5A`), `public/favicon.png` y `public/og-chacugym-v2.png`.
- Validación operativa real confirmada (anónima): un gimnasio en operación diaria gestiona ~300 socios (fichas, planes y estados) en la plataforma. Sin autorización todavía para publicar el nombre del gimnasio ni capturas con datos personales.
- Ausencias explícitas (no fabricar):
  - Sin logo de Chacú.IO todavía.
  - Sin capturas reales del dashboard autorizadas (ni datos personales de socios).
  - Sin testimonios publicados ni nombres/logos de gimnasios clientes.
  - Sin tabla de precios pública.

## Product Principles

- **Operación real antes que funciones infladas:** cada pieza debe comunicar claridad y velocidad para resolver el día a día del gimnasio sin agregar ruido.
- **Verdad comprobable, cero relleno:** nunca inventar pruebas sociales, cifras ni precios; dejar espacios preparados para sumar activos reales cuando existan.
- **Voz directa y rioplatense:** escribir en español rioplatense con voseo consistente, tono sobrio y concreto, evitando clichés de marketing.
- **Mobile-first y listo para cualquier entorno:** priorizar la lectura y acción desde el celular y la operación fluida tanto en celular como en PC de recepción.

## Accessibility & Inclusion

- Cumplimiento de WCAG 2.1 AA.
- Soporte obligatorio para `prefers-reduced-motion`.
- Enfoque mobile-first para visitantes que llegan desde dispositivos móviles.
