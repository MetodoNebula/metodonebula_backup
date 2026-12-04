const e=`---
title: "VAN y TIR con flujos no convencionales: cuándo la TIR puede llevar a una mala decisión"
seoTitle: "VAN y TIR: flujos no convencionales y decisión"
date: "2026-11-18"
updated: "2026-11-18"
description: "Aprende a decidir inversiones con VAN y TIR cuando los flujos cambian de signo varias veces, hay proyectos excluyentes o la tasa interna no es única."
tag: "Finanzas"
category: "Economía y ADE"
relatedService: "/clases-particulares/economicas/"
relatedPosts: "van-tir-ejercicio-inversion-finanzas-ade,econometria-desde-cero-interpretar-regresion,elasticidad-demanda-ingreso-total-ejercicios-microeconomia"
image: "/favicon.svg"
---

La TIR es popular porque se expresa como porcentaje, pero puede ser ambigua. Cuando los flujos cambian de signo más de una vez, la ecuación puede tener varias tasas internas; cuando hay proyectos excluyentes, la TIR puede ordenar dos alternativas de forma distinta al VAN.

> **Objetivo.** Usar el VAN como criterio principal de decisión y entender qué preguntas debe superar una TIR antes de aparecer en una conclusión financiera.

## El VAN responde a una pregunta de valor

Para flujos $F_0,F_1,\\ldots,F_n$ y tasa de descuento $r$:

$$
VAN(r)=\\sum_{t=0}^{n}\\frac{F_t}{(1+r)^t}.
$$

Si el coste de capital relevante es $r$, aceptar un proyecto con VAN positivo significa que, al descontar todos los flujos a esa tasa, aporta valor por encima de la inversión requerida. Esa regla mantiene unidades monetarias y permite comparar proyectos con distinta escala.

La TIR busca una tasa $i$ tal que

$$
VAN(i)=0.
$$

Funciona bien como resumen cuando hay una inversión inicial negativa seguida de cobros positivos, el patrón convencional. Fuera de ese caso, conviene detenerse antes de escribir una tasa.

## Un proyecto con dos cambios de signo

Considera los flujos:

$$
F_0=-1000,\\qquad F_1=+2300,\\qquad F_2=-1320.
$$

El VAN es

$$
VAN(r)=-1000+\\frac{2300}{1+r}-\\frac{1320}{(1+r)^2}.
$$

Al imponer VAN igual a cero y multiplicar por $(1+r)^2$:

$$
-1000(1+r)^2+2300(1+r)-1320=0.
$$

La ecuación tiene dos soluciones positivas: $r=10\\%$ y $r=20\\%$. No existe una única TIR que resuma el proyecto. El problema no lo crea Excel ni la calculadora; está en los flujos.

La regla de signos de Descartes da una advertencia útil: el número de raíces positivas no puede superar el número de cambios de signo de los flujos, aunque no garantiza cuántas habrá exactamente.

## Qué hacer en lugar de escoger una TIR

Si el coste de capital de la empresa es, por ejemplo, 8 %, calcula el VAN al 8 %. Si la decisión depende de varios escenarios, muestra una tabla o una gráfica de perfil de VAN para las tasas relevantes. Así respondes a la pregunta operativa: cuánto valor crea el proyecto con el coste de oportunidad que realmente se usa.

No elijas la TIR “más cercana” a la tasa de descuento. Esa elección no tiene fundamento financiero si la tasa interna no es única.

## Proyectos excluyentes: la escala importa

Dos proyectos pueden tener TIR diferentes y no ser comparables solo por ese porcentaje. Imagina que A requiere 1.000 € y B requiere 100.000 €. Una TIR mayor en A no implica que aporte más valor total que B.

Si solo se puede aceptar uno, compara los VAN a la tasa de descuento apropiada. La regla de decisión para proyectos excluyentes es elegir el VAN mayor, siempre que los proyectos tengan riesgo y horizonte comparables o que esas diferencias estén incorporadas en el análisis.

La TIR puede seguir siendo descriptiva, pero no debe reemplazar la comparación de valor absoluto.

## El conflicto por horizonte de reinversión

La interpretación informal de la TIR puede sugerir que todos los flujos intermedios se reinvierten a esa misma TIR. No suele ser realista para tasas altas. El VAN, en cambio, descuenta y reinvierte de forma coherente con la tasa de oportunidad utilizada en el modelo.

En asignaturas financieras también puede aparecer la TIRM o tasa interna de retorno modificada. Es útil cuando se especifica una tasa de financiación y otra de reinversión, pero no debe usarse como etiqueta automática: hay que explicar qué tasas se han elegido y por qué.

## Una tabla de decisión que sí comunica

Para cada proyecto, presenta:

| Elemento      | Qué debe quedar explícito                     |
| ------------- | --------------------------------------------- |
| Flujos        | Año, signo y explicación económica.           |
| Tasa          | Coste de capital, riesgo y escenario.         |
| VAN           | Valor monetario a la tasa elegida.            |
| TIR           | Solo si es única y pertinente.                |
| Recomendación | Aceptar, rechazar o comparar con alternativa. |

Decir “la TIR es alta” no es una recomendación completa. Falta la tasa de referencia, el patrón de flujos y la alternativa disponible.

## Errores frecuentes

- Descontar el flujo inicial como si ocurriese al final del primer año.
- Cambiar la tasa de descuento para conseguir el resultado esperado.
- Dar por única una TIR sin mirar cambios de signo.
- Elegir la TIR más alta entre proyectos excluyentes.
- Llamar beneficio al VAN sin distinguir valor actual neto de flujo de caja.

Para practicar el cálculo convencional de una inversión y ver el planteamiento paso a paso, consulta [VAN y TIR en un ejercicio de ADE](/blog/van-tir-ejercicio-inversion-finanzas-ade/). Las [clases de Economía y ADE](/clases-particulares/economicas/) pueden trabajar con los flujos y criterios de la asignatura, no con una plantilla desconectada del enunciado.
`;export{e as default};
