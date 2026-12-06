const n=`---
title: "Fracciones algebraicas en 4º ESO: simplificar y operar con ejemplos"
seoTitle: "Fracciones algebraicas 4º ESO: ejercicios resueltos"
date: 2026-10-31
updated: 2026-11-05
description: "Aprende a simplificar, sumar, restar, multiplicar y dividir fracciones algebraicas en 4º ESO con ejercicios resueltos y restricciones."
tag: "ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-eso/"
relatedPosts: "eso-matematicas-polinomios-factorizacion,eso-matematicas-ecuaciones-sistemas-estudiar,funciones-lineales-afines-3-eso-ejercicios"
image: "/favicon.svg"
---

Las fracciones algebraicas siguen las mismas reglas que las numéricas, pero añaden una obligación: indicar cuándo el denominador no puede ser cero. Simplificar no significa borrar términos; significa factorizar y cancelar factores comunes.

> **Respuesta directa.** Antes de operar, factoriza numerador y denominador y anota las restricciones. Solo se cancelan factores completos: \\((x^2-1)/(x-1)\\) se simplifica porque \\(x^2-1=(x-1)(x+1)\\), pero \\(x+1\\) no se puede cancelar dentro de \\(x+1\\).

## Restricciones del dominio

En:

$$
\\frac{x+2}{x-3},
$$

debe cumplirse \\(x\\neq3\\). Aunque una fracción se simplifique, conserva las restricciones de la expresión original.

## Simplificar con factorización

Simplifica:

$$
\\frac{x^2-9}{x^2-3x}.
$$

Factorizamos:

$$
\\frac{(x-3)(x+3)}{x(x-3)}.
$$

Se cancela el factor \\(x-3\\), pero las restricciones son \\(x\\neq0\\) y \\(x\\neq3\\). El resultado simplificado es:

$$
\\frac{x+3}{x}.
$$

## Suma y resta: busca denominador común

Para sumar:

$$
\\frac{1}{x}+\\frac{2}{x+1},
$$

el denominador común es \\(x(x+1)\\):

$$
\\frac{x+1}{x(x+1)}+\\frac{2x}{x(x+1)}
=\\frac{3x+1}{x(x+1)}.
$$

No se suman denominadores: \\(\\frac1x+\\frac1x=\\frac2x\\), no \\(\\frac1{2x}\\).

## Multiplicar y dividir

Al multiplicar, factoriza antes de multiplicar:

$$
\\frac{x}{x-2}\\cdot\\frac{x^2-4}{x}
=\\frac{x}{x-2}\\cdot\\frac{(x-2)(x+2)}{x}=x+2.
$$

Al dividir, multiplica por la inversa de la segunda fracción.

## Errores frecuentes

- Cancelar sumandos en vez de factores.
- Olvidar valores prohibidos.
- Sumar numeradores y denominadores a la vez.
- No invertir la segunda fracción al dividir.

## Ejercicios propuestos

1. Simplifica \\(\\frac{x^2-4}{x+2}\\).
2. Suma \\(\\frac3x+\\frac1{x^2}\\).
3. Multiplica \\(\\frac{x+1}{x}\\cdot\\frac{x}{x-1}\\).
4. Indica las restricciones de \\(\\frac{x-5}{x^2-25}\\).

## Soluciones

1. \\(x-2\\), con \\(x\\neq-2\\).
2. \\(\\frac{3x+1}{x^2}\\), con \\(x\\neq0\\).
3. \\(\\frac{x+1}{x-1}\\), con \\(x\\neq0,1\\).
4. \\(x\\neq5,-5\\).

En el [Campus de Método Nebula](/campus/) las fracciones algebraicas se conectan con factorización, ecuaciones y funciones mediante ejercicios graduados para que cada simplificación se pueda justificar.
`;export{n as default};
