const n=`---
title: Ecuaciones de segundo grado en 3.º ESO: ejercicios resueltos
seoTitle: "Ecuaciones de segundo grado 3.º ESO: ejercicios resueltos"
date: 2026-11-05
updated: 2026-11-05
description: Aprende a resolver ecuaciones de segundo grado en 3.º ESO con factorización, fórmula general, comprobación y ejercicios resueltos.
tag: Matemáticas ESO
category: Matemáticas ESO y Bachillerato
relatedService: /clases-particulares/matematicas-universidad/
relatedPosts: eso-matematicas-ecuaciones-sistemas-estudiar,eso-matematicas-polinomios-factorizacion,eso-matematicas-inecuaciones-sistemas-regiones
image: /favicon.svg
---

Una ecuación de segundo grado tiene la forma

$$
ax^2+bx+c=0,
\\qquad a\\neq0.
$$

Resolverla significa encontrar los valores de \\(x\\) que hacen verdadera la igualdad. Antes de elegir un método, lleva todos los términos a un lado y simplifica: ese paso evita muchos errores de signo.

> **Respuesta directa.** Si puedes factorizar, busca dos factores cuyo producto sea cero. Si no es evidente, usa la fórmula \\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\). Al final, sustituye cada solución en la ecuación original.

## Método 1 — factorizar

Si la ecuación queda como un producto igual a cero,

$$
(x-r)(x-s)=0,
$$

entonces \\(x=r\\) o \\(x=s\\). Esto se debe a que un producto solo vale cero si al menos uno de sus factores vale cero.

### Ejemplo 1

Resuelve

$$
x^2-5x+6=0.
$$

Buscamos dos números que multipliquen (6) y sumen (-5): son (-2) y (-3).

$$
x^2-5x+6=(x-2)(x-3).
$$

Por tanto,

$$
\\boxed{x=2\\quad\\text{o}\\quad x=3}.
$$

## Método 2 — fórmula general

Para \\(ax^2+bx+c=0\\),

$$
\\boxed{x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}}.
$$

La expresión dentro de la raíz,

$$
\\Delta=b^2-4ac,
$$

se llama discriminante. Si es positivo hay dos soluciones reales distintas, si vale cero hay una solución doble y si es negativo no hay soluciones reales.

### Ejemplo 2

Resuelve

$$
2x^2+x-3=0.
$$

Aquí (a=2), (b=1), (c=-3). Sustituimos con paréntesis:

$$
x=\\frac{-1\\pm\\sqrt{1^2-4\\cdot2\\cdot(-3)}}{2\\cdot2}
=\\frac{-1\\pm\\sqrt{25}}4.
$$

Así,

$$
\\boxed{x=1\\quad\\text{o}\\quad x=-\\frac32}.
$$

## Ejemplo 3 — término independiente cero

Resuelve

$$
x^2-4x=0.
$$

Sacamos factor común:

$$
x(x-4)=0.
$$

Luego,

$$
\\boxed{x=0\\quad\\text{o}\\quad x=4}.
$$

No hace falta aplicar la fórmula general cuando la factorización es inmediata.

## Ejemplo 4 — sin soluciones reales

Resuelve

$$
x^2+2x+5=0.
$$

El discriminante es

$$
\\Delta=2^2-4\\cdot1\\cdot5=-16.
$$

Como no existe raíz cuadrada real de un número negativo, la ecuación no tiene solución real. Es importante escribir esa conclusión, no inventar un valor para \\(x\\).

## Errores frecuentes

- **Olvidar que \\(b\\) puede ser negativo.** En \\(x^2-3x+1=0\\), \\(b=-3\\); por eso \\(-b=3\\).
- **No poner paréntesis al sustituir.** Son esenciales si \\(b\\) o \\(c\\) tienen signo negativo.
- **Cambiar solo un término de lado.** Mueve todos los términos y simplifica antes de elegir método.
- **No comprobar.** Sustituir una solución en la ecuación original detecta casi todos los fallos de cálculo.

## Ejercicios propuestos

1. \\(x^2-7x+12=0\\)
2. \\(x^2+6x+9=0\\)
3. \\(3x^2-2x-1=0\\)
4. \\(x^2+4x+8=0\\)

## Soluciones

1. \\(x=3\\) o \\(x=4\\).
2. \\(x=-3\\) como raíz doble.
3. \\(x=1\\) o \\(x=-1/3\\).
4. No tiene soluciones reales.

## Resumen práctico

Primero ordena la ecuación igualándola a cero. Factoriza cuando sea claro y usa la fórmula general cuando no lo sea. El discriminante te dice cuántas soluciones reales esperar y la comprobación final confirma el resultado.

Para reforzar álgebra y sistemas con ejercicios adaptados a tu nivel, consulta las [clases particulares de Matemáticas](/clases-particulares/matematicas-universidad/).
`;export{n as default};
