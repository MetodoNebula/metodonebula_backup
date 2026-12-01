const n=`---
title: "Potencias y radicales en ESO: simplifica con exponentes sin perder signos ni condiciones"
seoTitle: "Potencias y radicales en ESO: reglas y ejercicios"
date: "2026-08-11"
updated: "2026-08-11"
description: "Domina potencias y radicales en ESO: leyes de exponentes, exponentes negativos y fraccionarios, simplificación y racionalización."
tag: "Matemáticas ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-universidad/"
relatedPosts: "eso-matematicas-polinomios-factorizacion,eso-matematicas-ecuaciones-sistemas-estudiar,como-estudiar-matematicas-sin-memorizar"
image: "/assets/latex/powers-radicals-map.svg"
---

Las reglas de potencias funcionan porque describen productos repetidos, no porque los exponentes “se muevan”. Comprender qué operación hay entre las potencias evita sumar exponentes cuando se debía multiplicar o distribuir una raíz sobre una suma.

> **Respuesta directa.** Con la misma base, al multiplicar se suman exponentes y al dividir se restan. Una potencia de potencia multiplica exponentes. Los exponentes negativos indican inverso y los fraccionarios conectan con radicales.

![Mapa de leyes de exponentes y relación con radicales](/assets/latex/powers-radicals-map.svg)

## Producto y cociente

Para $a\\neq0$:

$$
a^m a^n=a^{m+n},
$$

$$
\\frac{a^m}{a^n}=a^{m-n}.
$$

Estas reglas exigen la misma base. En $2^3\\cdot3^3$ no se suman exponentes, aunque puede escribirse $(2\\cdot3)^3=6^3$ porque comparten exponente.

## Potencia de potencia y producto

$$
(a^m)^n=a^{mn},
$$

$$
(ab)^n=a^nb^n.
$$

Por ejemplo:

$$
(2x^3)^2=4x^6.
$$

El exponente afecta al coeficiente y a todas las variables dentro del paréntesis.

## Exponente cero y negativo

$$
a^0=1,
\\qquad
a^{-n}=\\frac1{a^n}.
$$

El signo negativo del exponente no vuelve negativo el resultado. Por ejemplo:

$$
2^{-3}=\\frac1{2^3}=\\frac18.
$$

No debe confundirse $(-2)^4=16$ con $-2^4=-16$: los paréntesis deciden qué cantidad se eleva.

## Exponentes fraccionarios

$$
a^{1/n}=\\sqrt[n]{a},
\\qquad
a^{m/n}=\\sqrt[n]{a^m}.
$$

Así:

$$
27^{2/3}=(\\sqrt[3]{27})^2=9.
$$

En números reales, una raíz de índice par exige radicando no negativo. Las condiciones forman parte de la expresión.

## Simplificar radicales

Busca factores que sean potencias perfectas:

$$
\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2.
$$

Solo se suman radicales semejantes:

$$
3\\sqrt2+5\\sqrt2=8\\sqrt2,
$$

pero $\\sqrt2+\\sqrt3$ no se reduce.

La raíz no se distribuye sobre sumas:

$$
\\sqrt{a+b}\\neq\\sqrt a+\\sqrt b.
$$

## Racionalización

Para eliminar una raíz simple del denominador:

$$
\\frac3{\\sqrt5}=\\frac{3\\sqrt5}{5}.
$$

Con un binomio se usa el conjugado:

$$
\\frac1{2+\\sqrt3}
\\frac{2-\\sqrt3}{2-\\sqrt3}
=2-\\sqrt3.
$$

Se multiplica numerador y denominador por lo mismo, por lo que la fracción conserva su valor.

## Notación científica

$$
(3\\times10^5)(2\\times10^{-3})
=6\\times10^2.
$$

Multiplica coeficientes y aplica las leyes a las potencias de 10. El coeficiente final debe quedar entre 1 y 10.

## Errores frecuentes

- Sumar exponentes en una suma de potencias.
- Interpretar exponente negativo como signo negativo.
- Olvidar elevar el coeficiente dentro de paréntesis.
- Distribuir una raíz sobre una suma.
- Ignorar restricciones de raíces pares y denominadores.

## Una base para todo el campus matemático

El campus virtual de Método Nebula conecta potencias y radicales con polinomios, ecuaciones, funciones y ciencias. Incluye teoría, ejercicios graduados y comprobaciones para que las reglas no sean trucos aislados. El botón de contacto permite acceder a la ruta desde ESO y continuar hacia Bachillerato.
`;export{n as default};
