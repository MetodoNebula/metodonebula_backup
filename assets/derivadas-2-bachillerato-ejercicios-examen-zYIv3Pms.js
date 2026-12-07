const e=`---
title: "Derivadas de 2º Bachillerato: ejercicios tipo examen resueltos"
seoTitle: "Derivadas 2º Bachillerato: ejercicios de examen"
date: 2026-10-22
updated: 2026-11-05
description: "Practica derivadas de 2º de Bachillerato con ejercicios tipo examen: reglas, cadena, producto, cociente y comprobaciones."
tag: "Bachillerato"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-bachillerato/"
relatedPosts: "examen-matematicas-ii-2-bachillerato-resuelto,que-son-las-derivadas-y-para-que-se-utilizan,regla-cadena-ejercicios-resueltos"
image: "/favicon.svg"
---

En un examen de 2º de Bachillerato, derivar no consiste solo en aplicar una regla: hay que detectar la estructura de la función y conservar los factores que aporta cada capa.

> **Respuesta directa.** Separa sumas, identifica productos y cocientes, y marca las funciones compuestas antes de derivar. Al terminar, comprueba si falta la derivada interior o si se puede factorizar el resultado.

## Checklist antes de derivar

1. ¿Hay una función dentro de otra? Aplica cadena.
2. ¿Dos funciones variables se multiplican? Aplica producto.
3. ¿Hay un cociente no simplificable? Aplica cociente.
4. ¿Puedes simplificar primero sin perder dominio?

## Ejemplo 1 — cadena

$$
y=(3x^2-1)^4.
$$

La exterior deriva a \\(4(3x^2-1)^3\\) y la interior aporta \\(6x\\):

$$
y'=24x(3x^2-1)^3.
$$

## Ejemplo 2 — producto

$$
y=x^2\\ln x.
$$

$$
y'=2x\\ln x+x.
$$

## Ejemplo 3 — cociente

$$
y=\\frac{x^2+1}{x-1}.
$$

$$
y'=\\frac{2x(x-1)-(x^2+1)}{(x-1)^2}.
$$

No olvides que la función original no está definida en \\(x=1\\).

## Errores que restan puntos

- Derivar \\(\\sin(3x)\\) como \\(\\cos(3x)\\), olvidando el factor \\(3\\).
- Escribir el cociente de derivadas.
- Derivar una constante como si dependiera de \\(x\\).
- Entregar una expresión sin paréntesis claros.

## Ejercicios

1. \\((x^2+4)^3\\).
2. \\(e^x\\cos x\\).
3. \\(\\frac{\\ln x}{x}\\).

## Soluciones

1. \\(6x(x^2+4)^2\\).
2. \\(e^x(\\cos x-\\sin x)\\).
3. \\((1-\\ln x)/x^2\\).

En el [Campus de Método Nebula](/campus/) las derivadas se organizan desde reglas básicas hasta problemas de optimización y modelos de examen, con práctica graduada y corrección de errores.
`;export{e as default};
