const e=`---
title: "Recuperación de Matemáticas II: los 8 ejercicios que más caen"
seoTitle: "Recuperación Matemáticas II: los 8 ejercicios que más caen"
date: 2026-12-06
updated: 2026-12-06
description: "Los ocho ejercicios que más se repiten en las recuperaciones de Matemáticas II de 2º de Bachillerato, con el procedimiento tipo de cada uno."
tag: "Bachillerato"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-bachillerato/"
relatedPosts: "examen-matematicas-ii-2-bachillerato-resuelto,derivadas-2-bachillerato-ejercicios-examen,matrices-determinantes-sistemas-ecuaciones-guia"
image: "/favicon.svg"
---

Matemáticas II tiene una ventaja que casi nadie aprovecha en una recuperación: es una asignatura **muy** predecible. Los exámenes se construyen con los mismos ocho o nueve ejercicios tipo, porque la prueba de acceso también lo hace. Estudiar por tipos de ejercicio, y no por temas, es lo que permite recuperar en dos semanas.

> **Respuesta directa.** Si solo tienes tiempo para tres ejercicios, elige discusión de sistemas con parámetro, estudio de una función con derivadas e integral definida con cálculo de área. Son los tres que más se repiten, los más mecánicos y los que mejor se automatizan en pocos días.

## Los 8 ejercicios tipo

### 1. Discusión de un sistema con parámetro

**Qué se pide.** Discutir según los valores de $m$ y resolverlo en los casos compatibles.

**Procedimiento fijo.** Calcular el determinante de la matriz de coeficientes, igualarlo a cero para hallar los valores críticos, y estudiar aparte cada uno comparando los rangos de la matriz de coeficientes y la ampliada.

**Dónde se pierde la nota.** En no justificar el rango en el caso singular. Decir «es compatible indeterminado» sin mostrar que los dos rangos valen 2 cuesta la mitad del ejercicio. Repaso: [matrices, determinantes y sistemas](/blog/matrices-determinantes-sistemas-ecuaciones-guia/) y [sistemas con parámetro y Rouché-Frobenius](/blog/pau-matematicas-sistemas-parametro-rouche-frobenius/).

### 2. Ecuación matricial

**Qué se pide.** Despejar $X$ en expresiones del tipo $AX=B$, $XA=B$ o $AX+B=C$.

**Procedimiento fijo.** Comprobar que $\\det(A)\\ne0$, calcular $A^{-1}$ y multiplicar **por el lado correcto**: por la izquierda si la incógnita está a la derecha de $A$, por la derecha si está a la izquierda.

**Dónde se pierde la nota.** En multiplicar por el lado equivocado. El producto de matrices no es conmutativo y el resultado sale distinto.

### 3. Posición relativa de recta y plano

**Qué se pide.** Determinar si la recta corta, es paralela o está contenida en el plano, y hallar el punto de corte.

**Procedimiento fijo.** Pasar la recta a paramétricas, sustituir en la ecuación del plano y mirar qué sale: una solución única (corta), ninguna (paralela) o infinitas (contenida). Alternativamente, comparar el vector director de la recta con el normal del plano mediante el producto escalar.

**Dónde se pierde la nota.** En no distinguir *paralela* de *contenida*, que son los dos casos en que el producto escalar se anula.

### 4. Distancias y elementos métricos

**Qué se pide.** Distancia de un punto a un plano, de un punto a una recta, o entre dos rectas que se cruzan.

**Procedimiento fijo.** Para punto-plano, la fórmula directa. Para los demás casos, el esquema del vector perpendicular o el producto mixto.

**Dónde se pierde la nota.** En no normalizar, en errores de signo dentro del valor absoluto y en usar la fórmula de punto-plano para un problema de punto-recta. Repaso: [geometría métrica, distancias y ángulos](/blog/pau-matematicas-geometria-metrica-distancias-angulos/).

### 5. Límites y continuidad con parámetro

**Qué se pide.** Hallar el valor del parámetro que hace continua una función definida a trozos, o calcular un límite con indeterminación.

**Procedimiento fijo.** Calcular los límites laterales en el punto de empalme e igualarlos al valor de la función. Para las indeterminaciones: factorizar en $\\frac00$, comparar grados en $\\frac{\\infty}{\\infty}$, y L'Hôpital cuando lo anterior no resuelve.

**Dónde se pierde la nota.** En aplicar L'Hôpital sin comprobar que sigue habiendo indeterminación. Repaso: [límites e indeterminaciones](/blog/como-resolver-limites-indeterminaciones-ejercicios/) y [cuándo usar L'Hôpital](/blog/regla-lhopital-cuando-usarla-ejercicios/).

### 6. Estudio completo de una función

**Qué se pide.** Dominio, asíntotas, monotonía, extremos, curvatura y representación gráfica.

**Procedimiento fijo.** Siempre el mismo orden: dominio → cortes con los ejes → asíntotas → primera derivada (monotonía y extremos) → segunda derivada (curvatura e inflexión) → gráfica.

**Dónde se pierde la nota.** En saltarse el dominio, que condiciona todo lo demás, y en no comprobar la asíntota oblicua cuando no hay horizontal. Repaso: [representación de funciones](/blog/bachillerato-matematicas-funciones-representacion/) y [límites y asíntotas](/blog/pau-matematicas-limites-asintotas/).

### 7. Optimización

**Qué se pide.** Maximizar o minimizar una magnitud sujeta a una condición.

**Procedimiento fijo.** Escribir la función a optimizar, usar la condición del enunciado para dejarla en una sola variable, derivar, igualar a cero y **justificar** que el punto crítico es el extremo pedido con la segunda derivada o con el signo de la primera.

**Dónde se pierde la nota.** En la justificación. Es el paso que casi todo el mundo omite y vale entre 0,3 y 0,5 puntos. Repaso: [derivadas y ejercicios de examen](/blog/derivadas-2-bachillerato-ejercicios-examen/).

### 8. Integral definida y área

**Qué se pide.** Calcular una integral por partes, por cambio de variable o racional, y hallar el área encerrada entre curvas.

**Procedimiento fijo.** Hallar los puntos de corte, decidir qué función está por encima en cada tramo, integrar la diferencia y sumar los valores absolutos si hay varios tramos.

**Dónde se pierde la nota.** En dar un área negativa, o en integrar de un tirón cuando las curvas se cruzan dentro del intervalo. Repaso: [integración por partes](/blog/integracion-por-partes-formula-ejercicios-resueltos/), [el teorema fundamental del cálculo](/blog/teorema-fundamental-calculo-ejemplos-ejercicios/) e [integrales y áreas en la PAU](/blog/pau-matematicas-integrales-areas/).

---

## Cómo organizar dos semanas con esta lista

| Días | Trabajo |
|---|---|
| 1–2 | Ejercicios 1 y 2 (álgebra). Son los más mecánicos: se automatizan rápido. |
| 3–5 | Ejercicios 6 y 7 (análisis). Son los que más puntos reparten. |
| 6–7 | Ejercicio 8 (integrales y áreas). |
| 8–10 | Ejercicios 3, 4 y 5 (geometría y límites). |
| 11 | Simulacro completo con el [modelo de examen de Matemáticas II resuelto](/blog/examen-matematicas-ii-2-bachillerato-resuelto/). |
| 12 | Solo los fallos del simulacro. |
| 13 | Segundo simulacro, con tiempo más ajustado. |
| 14 | Repaso corto de procedimientos y parar. |

**Haz cada tipo de ejercicio al menos cuatro veces** con enunciados distintos. Dos veces no basta para automatizar; a partir de la cuarta, el procedimiento sale sin pensar y queda cabeza libre para los casos raros.

## Tres hábitos que suben la nota sin estudiar más contenido

**Justificar siempre.** En Matemáticas II la justificación se puntúa aparte del cálculo. «Como $f''(x_0)<0$, hay máximo» es una línea que vale décimas en varios ejercicios del mismo examen.

**Comprobar.** Sustituir la solución del sistema, multiplicar $A\\,A^{-1}$ para ver si da la identidad, verificar que el área sale positiva. Son segundos y detectan la mayoría de los errores aritméticos.

**Cronometrar desde el primer simulacro.** El examen no evalúa si sabes resolverlo, evalúa si sabes resolverlo en el tiempo dado. Repasa también [cómo elegir ejercicios en 90 minutos](/blog/pau-matematicas-ii-90-minutos-elegir-ejercicios/) y [los errores que más puntos restan](/blog/pau-matematicas-ii-errores-restan-puntos/).

## Siguiente paso

Si tienes la prueba de acceso este curso, una recuperación de enero es también un diagnóstico: dice en qué bloque llegarás flojo a junio con cinco meses todavía por delante. En [clases particulares de Matemáticas de Bachillerato](/clases-particulares/matematicas-bachillerato/) el plan se construye sobre esa información y el calendario real hasta la convocatoria.
`;export{e as default};
