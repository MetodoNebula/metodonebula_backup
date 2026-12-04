# Reporte de pruebas SEO

Fecha: 5 de diciembre de 2026.

## Resultado final

`npm run check`: **Passed**.

La cadena completa ejecutó correctamente:

1. TypeScript (`tsc --noEmit`).
2. ESLint sobre el repositorio.
3. Pruebas editoriales.
4. Build Vite y generación estática.
5. Validación SEO sobre `dist`.
6. Auditoría HTTP local de rutas y activos.

## Evidencias

### Lote editorial de 5 de diciembre de 2026

- `npm run check`: **Passed**. TypeScript, ESLint, pruebas editoriales y de diagnóstico, generación estática, validación SEO y auditoría HTTP completaron sin errores.
- `npm run build`: **Passed**. 476 páginas estáticas, 367 artículos publicados y ningún artículo programado; corte `2026-12-05`, `Europe/Madrid`.
- `npm run seo:validate`: **Passed** para los 476 HTML generados. Los diez artículos en inglés declaran `language: "en"` y generan correctamente `lang="en-GB"`.
- `npm run seo:http`: **Passed** para cada URL del sitemap, ruta interna descubierta y activo.
- Revisión editorial y teórica: **Passed**. El lote cubre métodos y decisiones concretas —no resúmenes genéricos— y sus resultados, unidades, límites y condiciones se expresan de forma coherente con cada disciplina.

### Lote editorial de 4 de diciembre de 2026

- `npm run test:editorial`: **Passed**. Las seis fechas son reales, están escalonadas y no son futuras.
- `npm run test:diagnosis`: **Passed**.
- `npm run build`: **Passed**. 462 páginas estáticas, 355 artículos publicados y ningún artículo programado.
- `npm run seo:validate`: **Passed** para los 462 HTML generados.
- Revisión teórica: **Passed**. La solución de Laplace satisface la EDO en los puntos comprobados; Newton reproduce $1.347826087$, $1.325200399$, $1.324718174$ y $1.324717957$ desde $x_0=1.5$; la DFT de prueba recupera amplitudes 1,2 y 0,7; y el flujo no convencional de VAN/TIR tiene raíces 10 % y 20 %.
- Sintaxis de software: **Passed**. `lm` y `vcovCL` se contrastaron con los manuales oficiales de R y CRAN; `fft` y `hann` con la documentación oficial de MATLAB.

| Prueba                            | Resultado | Evidencia                                                                                                                                   |
| --------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run test:editorial`          | Passed    | Fechas reales, corte inclusivo, entrada futura excluida y `updated < date` rechazado.                                                       |
| Build normal                      | Passed    | 456 páginas estáticas; 349 artículos publicados; 0 programados; corte `2026-12-02`, `Europe/Madrid`.                                        |
| `npm run seo:validate`            | Passed    | 456 HTML; metadatos, canonicals, enlaces, JSON-LD, fechas, sitemap, RSS, hreflang y manifiesto válidos.                                     |
| `npm run seo:http`                | Passed    | Todas las URLs del sitemap, rutas internas descubiertas y activos respondieron correctamente.                                               |
| Prueba negativa de programación   | Passed    | Con corte temporal `2026-11-29`: 439 páginas, 346 artículos publicados y 3 programados excluidos; validación SEO en verde.                  |
| Manifiesto de activos editoriales | Passed    | 349 slugs vigentes con un chunk de cuerpo único; ningún artículo programado presente.                                                       |
| `npm run seo:browser`             | Passed    | 391 URLs indexables reconstruidas sin errores de consola, incluidos el piloto y los escenarios de accesibilidad.                            |
| `npm run seo:a11y`                | Passed    | Teclado, foco, anuncios accesibles, landmark principal, enlace de salto y desbordamiento móvil.                                             |
| `npm run test:diagnosis`          | Passed    | Contrato de Campus, servicios y artículos; fuentes inválidas y claves ajenas descartadas.                                                   |
| Diagnóstico contextual            | Passed    | Cálculo II, grado y universidad precargados; canonical limpio y `email` ignorado.                                                           |
| Edición local                     | Passed    | La convocatoria actualiza el mensaje sin añadirse a `window.location.search`.                                                               |
| Evidencia universitaria           | Passed    | Fuentes oficiales HTTPS conservadas internamente; curso, 9 ECTS, evaluación y no afiliación visibles sin exponer códigos.                   |
| Revisión visual                   | Passed    | Hub de Clases y piloto revisados localmente; jerarquía, tarjetas y ficha académica sin solapamientos, desbordamiento ni errores de consola. |

## Rendimiento editorial

| Activo                         | Antes                        | Después                        |
| ------------------------------ | ---------------------------- | ------------------------------ |
| Índice compartido `posts-*.js` | 2.413,62 kB / 754,89 kB gzip | 291,30 kB / 48,90 kB gzip      |
| Cuerpo de artículo             | Incluido en el índice común  | Máximo observado: 8,90 kB gzip |

La validación impide superar 120 KiB gzip en el índice común o 96 KiB gzip en un cuerpo individual. El build ya no genera el aviso de Vite por un chunk editorial superior a 500 kB.

## Instrumentación del buscador

- TypeScript y ESLint validan los cuatro eventos nuevos.
- `campus_search` y los estados encontrado/no encontrado no contienen el texto de consulta.
- La capa no emite eventos sin consentimiento o sin `VITE_GA_MEASUREMENT_ID`.
- No se ha validado la recepción en GA4 porque el repositorio no dispone de un identificador real ni de una sesión consentida.

## Diagnóstico contextual

- Los enlaces generados solo admiten `source`, `level`, `ref`, `subject`, `degree` y `university`.
- El Campus no transfiere la consulta escrita: únicamente datos de una asignatura seleccionada del catálogo.
- Objetivo y fecha se mantienen fuera de la URL y de cualquier envío automático.
- La página conserva WhatsApp y correo como información visible; el usuario decide dónde pegar el mensaje.

## Accesibilidad funcional

- Las 456 páginas generadas contienen exactamente un `<main id="contenido" tabindex="-1">`.
- El enlace de salto recibe el primer Tab y Enter lleva el foco al contenido.
- El menú móvil enfoca su primera opción, responde a Escape y restaura el foco al control de apertura.
- El buscador universitario se opera con teclado y anuncia coincidencias, selección y contexto del CTA.
- La navegación SPA restaura el foco después de una ruta con carga diferida; la comprobación espera a que el contenido sea realmente enfocable.
- Campus y diagnóstico no presentan desbordamiento horizontal a 320 px.

## Incidencias resueltas durante la validación

- El lint global fallaba con 1.983 avisos de formato por finales de línea históricos y utilidades de `tmp/`. Se corrigió la configuración sin reformateo masivo.
- La primera guarda experimental del bundle detectaba referencias de slug legítimas desde la configuración. Se afinó para comprobar filtración de contenido editorial real —descripción y cuerpo—, manteniendo la prohibición de HTML, enlaces, sitemap y RSS futuros.

## Advertencias no bloqueantes

- KaTeX registra avisos de métricas para `€` y `ª` al generar ciertos gráficos; el build, las fórmulas accesibles y los SVG resultantes se validan correctamente.

P1-UNI-03 y P1-UNI-04 amplían la navegación universitaria sin relajar la validación de fichas específicas. El siguiente punto prioritario, P1-UNI-02, requiere despliegue autorizado y Search Console; P3-UNI-02 queda como siguiente implementación local independiente.
