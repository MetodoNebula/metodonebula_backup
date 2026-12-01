const e=`---
title: "Ecuaciones y sistemas en ESO: el método para entenderlos y no volver a temer los signos"
date: "2026-10-04"
updated: "2026-11-05"
description: "Aprende ecuaciones y sistemas en ESO con equivalencia, traducción de problemas, métodos, ejemplos, comprobación y errores frecuentes."
tag: "ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-universidad/"
relatedPosts: "examen-matematicas-3-eso-modelo-resuelto,ecuaciones-bicuadradas-4-eso-ejercicios,sistemas-ecuaciones-3-eso-problemas-resueltos"
image: "/assets/latex/equations-balance.svg"
---

“Pasa el 3 restando” puede producir una respuesta correcta, pero es una frase peligrosa: oculta por qué la igualdad sigue siendo cierta. Cuando aparecen paréntesis, fracciones o incógnitas en ambos miembros, esa receta se rompe y empiezan los cambios de signo sin control.

La idea que sí funciona siempre es la equivalencia: **una ecuación es una balanza y debes realizar la misma operación en ambos miembros.**

![Balanza algebraica que representa operaciones equivalentes en una ecuación](/assets/latex/equations-balance.svg)

## Qué significa resolver una ecuación

Resolver es encontrar todos los valores que convierten la igualdad en una afirmación verdadera. Por eso sustituir el resultado al final no es un añadido opcional: es la prueba de que el valor funciona.

Para:

$$
x+3=11,
$$

restamos 3 en ambos miembros:

$$
x+3-3=11-3,
$$

y obtenemos $x=8$. La comprobación es $8+3=11$.

## Orden seguro para ecuaciones lineales

1. Quita paréntesis aplicando bien la distributiva.
2. Elimina denominadores mediante una operación equivalente cuando convenga.
3. Reduce términos semejantes en cada miembro.
4. Agrupa términos con incógnita y términos independientes.
5. Aísla la incógnita.
6. Comprueba en la ecuación original.

## Ejemplo con paréntesis

Resuelve:

$$
3(2x-1)+5=2(x+4).
$$

Desarrollamos:

$$
6x-3+5=2x+8.
$$

Simplificamos y restamos $2x$:

$$
4x+2=8.
$$

Restamos 2 y dividimos entre 4:

$$
x=\\frac{6}{4}=\\frac{3}{2}.
$$

Al sustituir, ambos miembros valen 11. La comprobación detecta errores de distributiva y de signo.

## Traducir un problema a ecuación

Un número más su tercera parte es 28. Si $x$ es el número:

$$
x+\\frac{x}{3}=28.
$$

Multiplicamos por 3:

$$
3x+x=84,
$$

de donde $x=21$. La frase final debe volver al contexto: el número buscado es 21.

## Sistemas: dos condiciones que deben cumplirse a la vez

Un sistema de dos ecuaciones representa dos relaciones simultáneas. La solución es el punto que satisface ambas.

### Sustitución

Conviene cuando una variable ya está despejada o es fácil hacerlo.

### Igualación

Resulta útil cuando ambas ecuaciones se despejan con sencillez para la misma variable.

### Reducción

Es eficiente cuando puedes cancelar una variable sumando o restando ecuaciones, quizá después de multiplicar alguna.

No hay un método “mejor” siempre. El buen método es el que reduce operaciones y riesgo de error.

## Ejemplo de sistema

$$
\\begin{cases}
x+y=11,\\\\
x-y=3.
\\end{cases}
$$

Sumamos ambas ecuaciones:

$$
2x=14\\Rightarrow x=7.
$$

Sustituimos en la primera: $y=4$. Comprobación: $7+4=11$ y $7-4=3$.

Gráficamente, las rectas se cortan en $(7,4)$. Si fueran paralelas no habría solución; si coincidieran habría infinitas.

## Los errores que conviene corregir por causa

- Cambiar un signo sin escribir la operación equivalente.
- Distribuir el factor solo al primer término del paréntesis.
- Sumar términos no semejantes.
- Dividir un solo término cuando debe dividirse todo el miembro.
- Encontrar $x$ en un sistema y olvidar $y$.
- Aceptar una solución que no cumple la ecuación original.

## Ejercicios para comprobar dominio

1. $5x-7=18$.
2. $2(x+3)=4x-6$.
3. $x/4+3=8$.
4. Resuelve $x+y=9$, $2x-y=6$.
5. Plantea: “dos entradas cuestan 26 € y una cuesta 4 € más que la otra”.

Resultados: $x=5$; $x=6$; $x=20$; $(x,y)=(5,4)$; y precios de 15 € y 11 €.

El campus virtual de Método Nebula organiza números, álgebra, ecuaciones, sistemas e inecuaciones con teoría, ejemplos y práctica gradual. Si el problema no es “hacer cuentas” sino saber qué paso dar y por qué, utiliza el botón de contacto para construir una ruta desde la base real.
`;export{e as default};
