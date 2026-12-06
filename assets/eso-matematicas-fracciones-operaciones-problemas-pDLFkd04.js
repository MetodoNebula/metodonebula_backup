const a=`---
title: "Fracciones en ESO: el método para operar, simplificar y resolver problemas sin perder el sentido"
seoTitle: "Fracciones en ESO: operaciones y problemas"
date: "2026-07-10"
updated: "2026-11-05"
description: "Domina fracciones en ESO: equivalencia, suma, resta, multiplicación, división, operaciones combinadas y problemas contextualizados."
tag: "Matemáticas ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-eso/"
relatedPosts: "examen-matematicas-2-eso-modelo-resuelto,proporcionalidad-directa-inversa-2-eso-ejercicios,eso-matematicas-porcentajes-interes-compuesto"
image: "/assets/latex/fraction-operations.svg"
---

Las fracciones dejan de ser una lista de reglas cuando se entienden como números y como operadores. $3/4$ puede representar una posición en la recta, tres partes de una unidad o la instrucción de tomar tres cuartos de una cantidad.

> **Respuesta directa.** Para sumar necesitas unidades fraccionarias iguales, por eso buscas denominador común. Para multiplicar tomas una fracción de otra y multiplicas numeradores y denominadores. Para dividir, preguntas cuántas veces cabe una fracción en otra y multiplicas por el inverso.

![Proceso para sumar, reducir y dividir fracciones](/assets/latex/fraction-operations.svg)

## Fracciones equivalentes

Multiplicar numerador y denominador por el mismo número no cambia el valor:

$$
\\frac34=\\frac{3\\cdot2}{4\\cdot2}=\\frac68.
$$

Simplificar realiza el proceso inverso. Se divide entre factores comunes hasta que numerador y denominador sean coprimos. El denominador nunca puede ser cero.

## Suma y resta

Con el mismo denominador:

$$
\\frac ab+\\frac cb=\\frac{a+c}{b}.
$$

Con denominadores distintos se construye uno común, preferiblemente el mínimo común múltiplo:

$$
\\frac34+\\frac56
=\\frac9{12}+\\frac{10}{12}
=\\frac{19}{12}.
$$

No se suman denominadores porque las partes dejarían de tener el tamaño correcto.

## Multiplicación

$$
\\frac ab\\cdot\\frac cd=\\frac{ac}{bd}.
$$

Es mejor simplificar en cruz antes de multiplicar. Por ejemplo:

$$
\\frac{14}{15}\\cdot\\frac{25}{21}
=\\frac23\\cdot\\frac53
=\\frac{10}{9}.
$$

La simplificación reduce cálculos y evita números grandes, pero no cambia el resultado.

## División

Dividir por una fracción equivale a multiplicar por su inversa:

$$
\\frac ab\\div\\frac cd
=\\frac ab\\cdot\\frac dc,
$$

con $c\\neq0$. Por ejemplo:

$$
\\frac35\\div\\frac9{10}
=\\frac35\\cdot\\frac{10}{9}
=\\frac23.
$$

Invertir las dos fracciones o invertir en una multiplicación son errores sin fundamento.

## Operaciones combinadas

Se respeta la jerarquía:

1. Paréntesis.
2. Potencias.
3. Multiplicaciones y divisiones.
4. Sumas y restas.

En una fracción compleja, la barra principal actúa como un paréntesis. Conviene resolver por separado numerador y denominador antes de dividir.

## Signos y comparación

El signo negativo puede escribirse:

$$
-\\frac ab=\\frac{-a}{b}=\\frac{a}{-b}.
$$

Para comparar fracciones positivas pueden llevarse a común denominador o usar productos cruzados. También ayuda estimar: $7/8$ está próximo a uno, mientras $3/10$ está próximo a cero.

## Problema contextualizado

Un depósito está lleno en $3/5$ de su capacidad y se consume $1/4$ de lo que contiene. La fracción consumida respecto al depósito completo es:

$$
\\frac14\\cdot\\frac35=\\frac3{20}.
$$

Queda:

$$
\\frac35-\\frac3{20}
=\\frac{12}{20}-\\frac3{20}
=\\frac9{20}.
$$

La expresión “de lo que contiene” indica multiplicación, no resta directa de $1/4$ al depósito total.

## Errores frecuentes

- Sumar numeradores y denominadores a la vez.
- Buscar denominador común para multiplicar.
- Olvidar simplificar el resultado.
- Invertir la fracción equivocada al dividir.
- Ignorar la jerarquía de operaciones.
- Dar una fracción mayor que el total sin revisar el contexto.

## Construir una base que no se rompa

El campus virtual de Método Nebula conecta fracciones con porcentajes, proporcionalidad, ecuaciones y álgebra mediante teoría visual, ejercicios graduados y problemas resueltos. El botón de contacto permite acceder a una ruta desde ESO que prioriza significado, estimación y comprobación antes de mecanizar operaciones.
`;export{a as default};
