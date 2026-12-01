# Roadmap SEO de Metodo Nebula

> Estado operativo actualizado el 1 de diciembre de 2026. El backlog ejecutable, el changelog y las pruebas se mantienen en `docs/seo/SEO_BACKLOG.md`, `docs/seo/SEO_CHANGELOG.md` y `docs/seo/SEO_TEST_REPORT.md`. La lista editorial histórica de este documento no sustituye ese punto de continuidad.

## Estado implementado en esta rama

- Generacion estatica de portada, blog, articulos, paginas comerciales, contacto, metodologia, sobre Nebula y 404.
- Metadatos unicos por URL: title, description, canonical, Open Graph, Twitter card y robots.
- Sitemap y RSS generados durante el build.
- Validacion automatizada de SEO tecnico sobre `dist`.
- Backlog de contenidos sin publicar paginas masivas ni duplicadas.
- Hub comercial de Ingenieria conectado con Calculo, Algebra Lineal, Fisica, EDO, metodos numericos y programacion cientifica.
- Hubs de Ciencias y Economicas conectados con el buscador universitario, servicios especializados y sus clusters editoriales.
- CTA contextual hacia el Campus tras la segunda seccion de los articulos y comprobador especifico para asignaturas universitarias.
- Hreflang `en-GB` y `x-default` ingles en los pares GCSE/IB, interfaz inglesa en los articulos traducidos y autor `Person` en BlogPosting.
- Titulos y metadescripciones optimizados para las diez guias de Calculo con mayor oportunidad de CTR.
- Publicaciones programadas excluidas de HTML, JavaScript, sitemap y RSS mediante una fecha de corte comun en Europe/Madrid.
- Fechas de frontmatter, BlogPosting, sitemap y RSS validadas de forma automatica.
- Hreflang reciproco, destinos indexables y x-default comprobados durante el build.
- Pipeline integral `npm run check` operativo en Windows.
- Cuerpos de artículos divididos por slug: el índice editorial compartido baja de 754,89 kB gzip a 48,90 kB gzip sin reducir el HTML estático.
- Manifiesto y límites automáticos para impedir que vuelvan a agruparse todos los cuerpos o se filtren publicaciones programadas.
- Eventos del buscador universitario instrumentados sin enviar consultas libres ni datos personales; entrega externa pendiente de configurar GA4 y consentimiento.
- Diagnóstico contextual conectado desde Campus, servicios, hubs y artículos mediante un contrato académico limitado y validado.
- Mensaje de contacto editable y copiable sin envío automático ni incorporación de objetivo, fecha o cambios locales a la URL.
- Navegación, Campus y diagnóstico verificables por teclado, con foco restaurado tras rutas diferidas, anuncios accesibles y controles sin desbordamiento a 320 px.
- Auditoría `seo:a11y` integrada con la comprobación de navegador de las 391 URLs indexables.
- Piloto universitario indexable para Fundamentos Matemáticos de la Ingeniería 1 (33803) de Ingeniería Aeroespacial en la UA, contrastado con guía y plan oficiales 2026–27.
- Ficha académica visible con curso, ECTS, evaluación, fuentes, fecha de verificación y aclaración de no afiliación; sin generación masiva de combinaciones.

## Backlog editorial priorizado

1. Como aprobar Calculo I en primero de Ingenieria.
2. Como aprobar Estadistica en Psicologia.
3. Como aprobar Programacion I desde cero.
4. Matematicas I en ADE y Economia.
5. Como aprobar Algebra Lineal.
6. Como aprobar Fisica I en Ingenieria.
7. Que prueba estadistica utilizar.
8. Como identificar el metodo de una ecuacion diferencial.
9. Python para universitarios: ejercicios tipicos.
10. Microeconomia I: problemas fundamentales.
11. Estadistica para TFG y TFM.
12. SQL para estudiantes universitarios.
13. PAU 2027 Matematicas II en la Comunidad Valenciana.
14. PAU 2027 Matematicas Aplicadas.
15. Preparacion de Fisica y Quimica para PAU 2027.
16. Matematica Discreta para Ingenieria Informatica.
17. Como estudiar una asignatura cuantitativa en la UNED.
18. Como preparar asignaturas de la UOC trabajando a tiempo completo.

## Rubrica minima para publicar nuevos articulos

- Contenido original y especifico.
- Explicacion rigurosa con al menos un ejemplo desarrollado.
- Errores frecuentes y comprobacion final.
- Enlaces internos hacia pagina comercial y articulos relacionados.
- CTA contextual.
- Sin copiar materiales de terceros.
- Sin inventar datos, precios, resultados, certificaciones ni testimonios.

## Plantilla para futuras paginas universitarias

No publicar paginas de universidad hasta disponer de informacion especifica y vigente.

Cada pagina debera incluir:

- Universidad y curso academico.
- Guia docente oficial consultada.
- Asignaturas concretas cubiertas.
- Competencias, temario y evaluacion segun la guia.
- Problemas habituales del estudiante en esa asignatura.
- Como ayuda Metodo Nebula sin sustituir trabajos evaluables.
- Aclaracion visible: Metodo Nebula no esta afiliado a la universidad.
- Sin uso de logos universitarios sin autorizacion.
- Sin prometer realizacion de examenes, PEC, PAC, TFG o TFM.

Universidades candidatas cuando haya contenido especifico:

- UNED.
- UOC.
- Universidad de Alicante.
- Universidad Miguel Hernandez.
- UNIR.
- VIU.

## Pendientes legales y de confianza

- Aviso legal: faltan NIF/CIF, razon social o responsable, domicilio y texto legal validado.
- Privacidad: faltan responsable de tratamiento, base juridica y proveedores reales.
- Cookies: revisar si se anade analitica o scripts de terceros.
- Analytics: no se ha anadido GA4 porque no existe identificador real proporcionado.
- Search Console: verificar propiedad de dominio, enviar sitemap y solicitar indexacion.
