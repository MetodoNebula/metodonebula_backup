# Changelog SEO

## 5 de diciembre de 2026

### Lanzamiento editorial para exámenes 2027

- Añadidas doce guías de valor para PAU, GCSE, IB, A-Level y Universidad; las fechas se distribuyen entre el 20 de agosto y el 4 de diciembre de 2026, sin publicaciones futuras.
- Se incorpora el primer clúster A-Level completo: integración y EDO, complejos, prácticas de Física, equilibrio químico, chi-cuadrado en Genética y elasticidad aplicada a data response.
- GCSE Biology gana guías de herencia y práctica de fotosíntesis; IB suma lectura de datos biológicos y externalidades con evaluación económica.
- Se amplían la preparación de Biología PAU (genética y expresión génica) y de Ingeniería (elementos finitos para una barra unidimensional).
- Todos los artículos se integran mediante enlaces contextuales con los servicios de Nebula y piezas previas del mismo tema.
- `npm run check` terminó en verde: TypeScript, ESLint, pruebas editoriales y de diagnóstico, build, validación SEO y auditoría HTTP local.

## 4 de diciembre de 2026

### Contenido técnico para Ingeniería y Economía

- Añadidos seis artículos de intención universitaria: Laplace para EDO, series de Fourier, Newton-Raphson, datos de panel con R, flujos no convencionales de VAN/TIR y FFT en MATLAB.
- Las fechas editoriales se escalonan entre septiembre y diciembre de 2026; ninguna es posterior a la fecha de publicación.
- Los artículos enlazan con los hubs de Cálculo, Ingeniería y Económicas, y refuerzan contenido previo de EDO, circuitos, MATLAB, econometría y finanzas.
- Contrastados los desarrollos de Laplace, Newton, VAN/TIR y FFT con comprobaciones numéricas; las piezas de R y MATLAB incorporan referencias a su documentación oficial.

## 2 de diciembre de 2026

### Cobertura universitaria por universidad

- Añadido el directorio `/clases-particulares/universidades/` y hubs independientes para Universidad de Alicante, Universidad de Cádiz, Universidad de Murcia, Universidad de Málaga, Universidad de Zaragoza, Universitat Politècnica de València y Universitat de València.
- La portada de Clases enlaza ahora el directorio en lugar de limitar el recorrido universitario a una sola institución.
- Cada hub enlaza áreas ya existentes y el comprobador del Campus; sus referencias a grados y materias proceden del catálogo cargado en la web, sin atribuirse una guía docente no revisada.
- El enlazado hacia el comprobador universitario se resuelve también en la salida estática, evitando tarjetas vacías y manteniendo el mismo recorrido sin JavaScript.
- No se afirma afiliación a ninguna universidad ni cobertura automática: la coincidencia se valida por universidad, grado y asignatura en el Campus.

## 1 de diciembre de 2026

### Clúster Universidad de Alicante

- Añadido el hub `/clases-particulares/universidad-alicante/` para concentrar la intención de búsqueda de clases particulares en la UA sin sustituir el Campus de cobertura.
- Incorporadas tres fichas contrastadas con guías oficiales 2026–27: Fundamentos Físicos de la Ingeniería Aeroespacial 1, Fundamentos Matemáticos de la Ingeniería 2 y Matemáticas I de ADE.
- Cada ficha conserva contexto, bloques de trabajo, límites de la ayuda, evidencia interna y un enlace de diagnóstico; no expone códigos ni fuentes externas en la página pública.
- El Campus reconoce las cuatro coincidencias exactas de este clúster y enlaza su preparación específica solo tras seleccionar una asignatura del catálogo.
- La validación exige que el hub UA y el Campus enlacen todas las fichas contrastadas, y que Ingeniería conserve las de Aeroespacial.

### Presentación de la oferta y evidencia universitaria

- La portada de Clases se ha reducido a seis rutas de decisión: Ingeniería, Ciencias, Económicas, GCSE/IB, Universidad y preparación de exámenes.
- Las páginas de asignatura se conservan indexables y enlazadas desde sus hubs; la portada deja de competir con ellas mediante un listado exhaustivo.
- La ficha universitaria muestra solo datos académicos útiles y la aclaración de independencia; no publica códigos de asignatura ni enlaces externos.
- Las fuentes HTTPS y el código se conservan como evidencia interna, y las validaciones estáticas y de navegador fallan si se exponen en la ficha pública.
- La misma regla se aplica al resultado del buscador universitario: usa el código internamente para vincular el piloto, sin mostrarlo al alumno.

### Piloto universitario contrastado

- Añadida una única página específica para Fundamentos Matemáticos de la Ingeniería 1 del Grado en Ingeniería Aeroespacial de la Universidad de Alicante.
- El contenido usa la guía docente y el plan oficial 2026–27 para describir 9 ECTS, ubicación en el plan, ocho temas, evaluación y prácticas con Python.
- La ficha académica mantiene datos verificados y una aclaración expresa de independencia y no afiliación.
- El Campus enlaza la página únicamente al seleccionar la coincidencia exacta y el hub de Ingeniería incorpora el piloto a su recorrido.
- Las guardas de build rechazan fichas con evidencia incompleta, fuentes no HTTPS o sin aclaración de no afiliación.
- La auditoría de navegador verifica la evidencia, los porcentajes de evaluación, la ausencia de fuentes y códigos públicos y el diseño sin desbordamiento a 320 px.
- No se habilitó generación masiva ni se realizó commit, push o despliegue.

### Accesibilidad de navegación, Campus y diagnóstico

- Normalizado un único contenido principal enfocable por página, con enlace de salto y validación estática contra landmarks duplicados.
- La navegación interna devuelve el foco al contenido cuando la ruta diferida termina de montar, sin cambiar el foco en una carga directa.
- El menú móvil mueve el foco a su primera opción, admite cierre con Escape y lo devuelve al botón de apertura.
- El buscador universitario expone relaciones ARIA entre consulta y resultados y anuncia coincidencias, ausencia de resultados y asignatura seleccionada.
- Resultados y controles del Campus mantienen selección y foco visibles; los selectores incorporan un indicador consistente sin perder el control nativo.
- El diagnóstico anuncia de forma no intrusiva el resultado de copiar el mensaje.
- Añadido `npm run seo:a11y`; la auditoría general también comprueba teclado, foco, landmark único y desbordamiento a 320 px.

### Carga editorial por artículo

- El módulo virtual editorial expone metadatos compartidos y un cargador dinámico por slug, en lugar de incluir los 349 cuerpos Markdown en un único chunk.
- `BlogPost` carga únicamente el cuerpo activo y conserva la salida estática completa, las fórmulas, el índice, los relacionados y los CTA existentes.
- Añadido `dist/editorial-assets.json`, que relaciona cada publicación vigente con su archivo JavaScript.
- El validador exige un chunk único por cuerpo, prohíbe activos de publicaciones programadas y aplica límites gzip con margen de regresión.
- El chunk compartido pasó de 754,89 kB gzip a 48,90 kB gzip; el mayor cuerpo individual mide 8,90 kB gzip.

### Analítica privada del buscador del Campus

- Añadidos los eventos `campus_search`, `campus_subject_found`, `campus_subject_not_found` y `view_subject` sobre la capa de analítica existente.
- La búsqueda se registra tras 500 ms y desde dos caracteres, mediante rangos de longitud y recuentos; no se transmite el texto libre.
- La selección de una asignatura usa solo atributos del catálogo académico y mantiene el control por consentimiento e ID de GA4.
- La entrega externa queda pendiente de un identificador real y de una sesión con consentimiento activo.

### Diagnóstico con contexto académico

- Añadido un contrato común para precargar contexto desde Campus, servicios, hubs y artículos mediante parámetros académicos limitados.
- El buscador universitario solo transfiere una asignatura seleccionada del catálogo; el texto libre de búsqueda no se reutiliza.
- La página de contacto incorpora nivel, asignatura, titulación, universidad, objetivo y fecha editables y genera un mensaje que el alumno puede copiar.
- Objetivo, fecha y cambios locales no se reflejan en la URL ni se envían automáticamente.
- Los CTA de servicios y artículos conservan el contexto sin eliminar sus enlaces hacia Campus y páginas comerciales.
- La generación estática incluye los mismos enlaces contextuales y el validador rechaza claves no permitidas.

### Pruebas del diagnóstico

- Añadido `npm run test:diagnosis` al pipeline integral.
- La auditoría de navegador verifica precarga de un caso universitario, canonical sin query, descarte de una clave `email` y edición local sin mutar la URL.
- Revisión visual local realizada a 1.440 px sin desbordamientos ni solapamientos.

### Publicación editorial segura

- Añadido `scripts/editorial-content.mjs` como cargador común de fechas y frontmatter.
- Añadido un corte de publicación único en `Europe/Madrid`, propagado por `scripts/build-site.mjs`.
- Sustituido el glob eager de todos los Markdown por el módulo virtual `virtual:nebula-published-posts`; solo importa entradas vigentes en la fecha del build.
- El generador estático usa el mismo catálogo editorial y excluye entradas programadas de páginas, archivos, sitemap y RSS.
- Añadido `dist/editorial-build.json` al manifiesto estático con fecha y recuentos verificables.

### Prevención de regresiones

- Añadida la prueba `npm run test:editorial` para fechas reales, fecha de corte y revisiones anteriores a publicación.
- `scripts/validate-static-site.mjs` comprueba:
  - correspondencia entre frontmatter, BlogPosting, sitemap y RSS;
  - ausencia de contenido programado en HTML y JavaScript;
  - recuentos del build editorial;
  - reciprocidad de hreflang, destinos indexables y coherencia de `x-default`.
- `npm run check` incluye la prueba editorial antes del build.

### Pipeline

- ESLint omite `tmp/` y `.tmp-quimica-exams/`, carpetas locales ya excluidas por Git.
- Prettier usa `endOfLine: auto` para respetar los archivos históricos LF/CRLF.
- Corregidos errores de lint reales en el renderizador de fences Markdown y el gestor de enlaces alternativos.

### Decisiones

- No se modificaron fechas editoriales existentes.
- No se añadió un segundo sistema de contenido ni un segundo blog.
- No se cambió la seguridad del Campus.
- No se generaron nuevas páginas universitarias sin guía docente oficial y revisión editorial.
- No se realizó commit, push ni despliegue.
