const e=`---
title: "R para datos de panel en Economía: efectos fijos, efectos aleatorios y errores habituales"
seoTitle: "R para datos de panel: efectos fijos y aleatorios"
date: "2026-11-04"
updated: "2026-11-04"
description: "Guía de R para datos de panel en Economía: estructura individuo-tiempo, efectos fijos, interpretación de coeficientes, efectos temporales y errores estándar agrupados."
tag: "R y Economía"
category: "Economía y ADE"
relatedService: "/clases-particulares/economia-ade/"
relatedPosts: "r-analisis-datos-economia-regresion-diagnostico,econometria-desde-cero-interpretar-regresion,regresion-multiple-r2-ajustado-multicolinealidad"
image: "/favicon.svg"
---

Los datos de panel observan varias unidades —empresas, provincias, hogares o países— en varios periodos. Su valor no consiste en tener más filas: permite separar parte de la heterogeneidad constante de cada unidad de los cambios que ocurren dentro de ella a lo largo del tiempo.

> **Objetivo.** Preparar una tabla individuo-tiempo en R, distinguir regresión agrupada, efectos fijos y efectos temporales, y leer un coeficiente sin convertir correlación en causalidad automática.

## La estructura que debe tener el archivo

Una fila representa una unidad en un periodo. Por ejemplo:

| empresa |  año | inversión | ventas | empleados |
| ------- | ---: | --------: | -----: | --------: |
| A       | 2022 |       120 |    800 |        35 |
| A       | 2023 |       145 |    860 |        37 |
| B       | 2022 |        80 |    530 |        24 |

No debe haber dos filas para la misma combinación \`empresa-año\`. Compruébalo antes de estimar:

\`\`\`r
datos <- read.csv("empresas.csv", stringsAsFactors = FALSE)

anyDuplicated(datos[c("empresa", "anio")])
table(datos$empresa)
sort(unique(datos$anio))
\`\`\`

Un cero en \`anyDuplicated\` indica que no hay parejas repetidas. Eso no demuestra que el panel sea equilibrado: \`table(datos$empresa)\` permite ver si todas las empresas tienen el mismo número de años.

## La regresión agrupada ignora diferencias persistentes

Una regresión ordinaria sería:

\`\`\`r
pool <- lm(log(ventas) ~ log(inversion) + empleados, data = datos)
summary(pool)
\`\`\`

El modelo compara simultáneamente empresas distintas y años distintos. Si las empresas con mejor gestión invierten más y también venden más, parte del coeficiente de inversión puede recoger esa diferencia permanente de gestión.

No es un argumento para declarar inválido todo OLS; es una pregunta de modelo. Antes de cambiar la técnica, escribe qué característica no observada podría mantenerse casi constante dentro de cada empresa.

## Efectos fijos: comparar cada unidad consigo misma

El modelo de efectos fijos por empresa puede escribirse como

$$
\\log(ventas_{it})=\\beta\\log(inversión_{it})+\\gamma empleados_{it}+\\alpha_i+u_{it}.
$$

El término $\\alpha_i$ recoge factores constantes de cada empresa: localización estable, cultura, tecnología inicial o calidad media no medida. En R base se puede estimar introduciendo un factor:

\`\`\`r
fe_empresa <- lm(
  log(ventas) ~ log(inversion) + empleados + factor(empresa),
  data = datos
)
summary(fe_empresa)
\`\`\`

La estimación de $\\beta$ usa los cambios de inversión dentro de la misma empresa. Por eso una variable que no cambia con el tiempo para una empresa no puede tener un coeficiente separado de su efecto fijo: queda absorbida por \`factor(empresa)\`.

## Añadir efectos temporales no es un adorno

Si todos los negocios enfrentan una inflación, una recesión o una reforma común, incorpora efectos por año:

\`\`\`r
fe_doble <- lm(
  log(ventas) ~ log(inversion) + empleados + factor(empresa) + factor(anio),
  data = datos
)
summary(fe_doble)
\`\`\`

Ahora el coeficiente de inversión se interpreta comparando una empresa consigo misma y controlando shocks comunes de cada año. No conviertas esa frase en una afirmación causal: aún pueden existir variables que cambien en el tiempo dentro de la empresa y afecten a inversión y ventas a la vez.

## Cómo interpretar un coeficiente log-log

En el modelo anterior, tanto ventas como inversión están en logaritmos. Si el coeficiente estimado de \`log(inversion)\` es 0,18, la lectura aproximada es: un aumento del 1 % en inversión dentro de una misma empresa se asocia con un 0,18 % más de ventas, manteniendo constantes empleados, efectos de empresa y efectos anuales.

No escribas “causa un 0,18 %” a menos que el diseño identifique causalidad: experimento, variable instrumental válida, diferencia en diferencias bien planteada u otra estrategia explícita.

## Errores estándar: la independencia suele fallar

Las observaciones de una misma empresa en años consecutivos suelen estar correlacionadas. Los errores estándar ordinarios pueden ser demasiado optimistas. Con el paquete \`sandwich\`, puedes agrupar por empresa:

\`\`\`r
library(sandwich)
library(lmtest)

coeftest(fe_doble, vcov = vcovCL(fe_doble, cluster = ~ empresa))
\`\`\`

La corrección cambia la incertidumbre estimada, no el coeficiente puntual. Si el número de empresas es muy pequeño, también hay limitaciones de inferencia; no presentes un p-valor corregido como garantía absoluta.

## Efectos aleatorios: la hipótesis decisiva

Un modelo de efectos aleatorios no elimina la heterogeneidad constante: supone que esa heterogeneidad no está correlacionada con los regresores. Esa es una hipótesis económica, no una preferencia estética. Si las empresas más productivas tienden a invertir sistemáticamente más, la hipótesis es difícil de defender.

Para una asignatura, no memorices “fijos para empresas, aleatorios para países”. Explica qué comparación necesitas y qué correlación entre $\\alpha_i$ y los regresores consideras plausible.

## Lista de control antes de entregar

- Identificador y periodo únicos por fila.
- Unidades de cada variable y tratamiento de ceros antes de aplicar logaritmos.
- Explicación de qué absorben los efectos fijos.
- Efectos temporales si hay shocks comunes relevantes.
- Errores estándar compatibles con dependencia dentro de la unidad.
- Interpretación asociativa, salvo identificación causal defendida.

Si primero necesitas consolidar regresión, residuos y predicción reproducible, empieza por [R para análisis de datos en Economía](/blog/r-analisis-datos-economia-regresion-diagnostico/). La intuición económica de coeficientes y variables omitidas se trabaja en [Econometría desde cero](/blog/econometria-desde-cero-interpretar-regresion/).

La sintaxis de \`lm\` y la especificación mediante fórmulas se han contrastado con el [manual oficial de R para modelos lineales](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/lm.html). La agrupación de la matriz de covarianzas sigue la documentación de [\`vcovCL\` en sandwich](https://cran.r-project.org/web/packages/sandwich/refman/sandwich.html); comprueba siempre la versión de los paquetes que usa tu asignatura.
`;export{e as default};
