# Backlog SEO operativo

Última actualización: 1 de diciembre de 2026.

## Estado de continuidad

- Repositorio original: `E:\gpt_testing\metodonebula_backup`.
- Rama inspeccionada: `main`.
- El árbol de trabajo contiene cambios previos de contenido, Campus, hubs comerciales y SEO. Deben conservarse; no se ha hecho reset, commit, push ni despliegue.
- No existe `AGENTS.md` en el repositorio.
- Documentación histórica reutilizada: `docs/seo-roadmap.md`, `SEO_IMPLEMENTATION_REPORT.md`, `SEO_CONTENT_AUDIT.md`, `SEO_KEYWORD_MAP.md`, `INTERNAL_LINKING_MAP.md` y `docs/seo-url-inventory.csv`.

## Últimos bloques completados

### P1-UNI-01 — Piloto universitario con evidencia diferencial

Estado: **Validated** para un único piloto.

- Publicada en el build la URL `/clases-particulares/fundamentos-matematicos-ingenieria-aeroespacial-ua/` para Fundamentos Matemáticos de la Ingeniería 1 (33803), 9 ECTS, primer curso y primer semestre del Grado en Ingeniería Aeroespacial de la Universidad de Alicante.
- Temario, evaluación y contexto académico se contrastaron con la guía docente y el plan de estudios oficiales 2026–27; las fuentes, fecha de consulta y aclaración de no afiliación son visibles.
- La página diferencia ocho temas, dos bloques de cálculo del 47,5 % y el bloque de prácticas con Python del 5 %, sin prometer calificaciones ni realizar entregas evaluables.
- El Campus muestra un enlace específico cuando se selecciona exactamente la asignatura 33803 y el hub de Ingeniería refuerza el acceso al piloto.
- El validador exige evidencia completa, dos fuentes oficiales HTTPS, aclaración de independencia y enlaces internos desde Campus e Ingeniería.
- Revisión visual a 1.440 y 375 px sin desbordamientos ni errores de consola; auditoría automatizada adicional a 320 px.
- `npm run check`, `npm run seo:a11y` y `npm run seo:browser` están en verde; el último rastreo reconstruyó 391 URLs indexables.
- No se ha habilitado generación masiva: una nueva URL exige el mismo contraste manual y contenido diferencial.

### P1-A11Y-01 — Navegación y buscador verificables por teclado

Estado: **Validated**.

- Todas las páginas exponen un único `<main id="contenido" tabindex="-1">`; la generación y validación estáticas impiden que esta estructura regrese.
- El enlace de salto es el primer destino de teclado y mueve el foco al contenido principal.
- El menú móvil coloca el foco en su primera opción, se cierra con Escape y devuelve el foco al botón que lo abrió.
- La navegación SPA restaura el foco al contenido una vez terminada la carga diferida de la nueva ruta, también con Atrás/Adelante.
- El buscador universitario anuncia cantidad de resultados, ausencia de coincidencias y asignatura seleccionada; filtros, resultados y CTA se pueden recorrer y activar con teclado.
- El diagnóstico anuncia el resultado de la copia sin duplicar mensajes y conserva un orden de tabulación natural.
- Selectores, resultados, tablas desplazables y controles mantienen foco visible; Campus y contacto no desbordan a 320 px.
- `npm run seo:a11y` cubre los escenarios dirigidos y `npm run seo:browser` los integra en la auditoría de las 391 URLs indexables.

### P1-PERF-01 — Reducir el bundle editorial

Estado: **Validated**.

- El índice editorial conserva solo metadatos compartidos y cada cuerpo Markdown se carga mediante un import dinámico propio.
- El HTML estático sigue incluyendo el artículo completo; no cambian fórmulas, índice, datos estructurados, relacionados ni CTA.
- `dist/editorial-assets.json` relaciona cada slug publicado con su chunk y permite detectar cuerpos ausentes, duplicados o programados.
- El chunk compartido `posts-*.js` bajó de 754,89 kB gzip a 48,90 kB gzip.
- Los 349 cuerpos publicados tienen chunk propio; el mayor mide 8,90 kB gzip.
- La guarda automatizada limita el índice compartido a 120 KiB gzip y cada cuerpo a 96 KiB gzip.
- La prueba con corte `2026-11-29` generó 346 cuerpos y no expuso los 3 artículos programados.
- La auditoría de navegador reconstruyó las 391 URLs indexables sin errores de consola.

### P1-ANA-01 — Eventos del buscador universitario

Estado: **Implemented**. Validación externa pendiente.

- Añadidos `campus_search`, `campus_subject_found`, `campus_subject_not_found` y `view_subject`.
- La búsqueda se agrupa por longitud, alcance, filtros y cantidad de resultados; nunca se envía el texto libre introducido.
- `view_subject` usa únicamente datos del catálogo académico: asignatura, código, universidad, titulación y ECTS.
- La emisión conserva las barreras existentes de consentimiento e identificador `VITE_GA_MEASUREMENT_ID`.
- TypeScript, lint, build y validaciones locales están en verde.
- La recepción en GA4 no puede comprobarse hasta disponer de un ID real y consentimiento activo.

### P1-CRO-01 — Diagnóstico con contexto conservado

Estado: **Validated**.

- Campus, servicios, hubs y artículos usan un único contrato de parámetros académicos permitidos.
- El Campus conserva nivel, asignatura, titulación y universidad solo cuando proceden del catálogo seleccionado; nunca reutiliza la búsqueda libre.
- Servicios y artículos conservan una referencia controlada, nivel inferido y tema editorial.
- La página de contacto permite revisar y editar el contexto, añadir objetivo y fecha y copiar un mensaje; no envía datos ni abre aplicaciones automáticamente.
- Objetivo, fecha y cualquier edición del alumno permanecen en memoria y no se incorporan a la URL.
- El validador rechaza parámetros de diagnóstico fuera de `source`, `level`, `ref`, `subject`, `degree` y `university`.
- Pruebas unitarias, build, SEO, auditoría HTTP y auditoría de navegador sobre 391 URLs están en verde.

### P0-ED-01 — Fechas editoriales y publicaciones programadas

Estado: **Validated**.

- Una única fecha de corte se calcula en `Europe/Madrid` para todo el build.
- El frontmatter exige fechas reales `YYYY-MM-DD` y `updated >= date`.
- Los artículos con fecha posterior al corte quedan fuera del HTML, archivos JavaScript, listados, categorías, sitemap y RSS.
- El build registra fecha de corte y recuentos en `dist/editorial-build.json`.
- JSON-LD `datePublished`/`dateModified`, `sitemap.lastmod` y `rss.pubDate` se contrastan con el frontmatter.
- Se añadieron pruebas unitarias y una prueba integrada con corte anterior: 346 publicados y 3 programados excluidos.

### P0-INT-01 — Integridad de hreflang

Estado: **Validated**.

- El validador detecta idiomas repetidos, ausencia de `x-default`, destinos no indexables y pares sin retorno recíproco.
- Los pares GCSE/IB existentes superan la comprobación sobre el build completo.

### P0-CI-01 — Pipeline local reproducible

Estado: **Validated**.

- `npm run check` vuelve a ser ejecutable en Windows.
- ESLint omite únicamente artefactos temporales ya excluidos por Git.
- Prettier respeta los finales de línea existentes y evita reescrituras masivas LF/CRLF.

## Siguiente punto de continuación

### P1-UNI-02 — Medición del piloto antes de ampliar

Prioridad: **Alta**. Estado: **Blocked by deployment and Search Console**.

La tarea pendiente de mayor prioridad es publicar el piloto con autorización, solicitar su indexación y observar consultas, impresiones, clics y conversión antes de replicar el patrón. No debe abrirse una segunda combinación universidad/asignatura solo para aumentar el número de URLs.

Mientras ese bloque externo siga cerrado, el siguiente trabajo funcional independiente es **P3-UNI-02**: añadir estados editoriales y guardas para que futuras fichas universitarias solo entren en sitemap y navegación cuando estén revisadas y publicadas.

## Pendientes posteriores

| ID          | Prioridad | Estado                   | Tarea                                                                                          | Dependencias                                      |
| ----------- | --------- | ------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| P1-UNI-02   | Alta      | Blocked external         | Medir el piloto indexado y decidir con datos si procede una segunda ficha contrastada.         | Despliegue autorizado y acceso a Search Console.  |
| P2-GEO-01   | Media     | Blocked editorial        | Completar soporte internacional solo para páginas equivalentes con inglés académico natural.   | Verificación editorial humana.                    |
| P2-LOCAL-01 | Baja      | Pending                  | Evaluar Alicante/Benidorm solo cuando exista información local específica del servicio.        | No crear páginas geográficas intercambiables.     |
| P3-UNI-02   | Baja      | Pending, next executable | Estados `draft`, `pending_review`, `published`, `archived` para futuras fichas universitarias. | P1-UNI-01 ya aporta el modelo y las validaciones. |

## Bloqueos externos

- Search Console: verificación de propiedad, envío del sitemap y solicitudes de indexación.
- Analítica: identificador real, configuración de consentimiento y validación de eventos.
- Textos legales: identidad fiscal, responsable del tratamiento, proveedores y revisión jurídica.
- Casos de éxito o testimonios: solo con autorización y datos verificables.

P1-UNI-01 queda validado con un solo piloto. P1-UNI-02 es la prioridad externa; P3-UNI-02 es el siguiente punto de implementación local mientras no exista autorización de despliegue ni acceso a Search Console.
