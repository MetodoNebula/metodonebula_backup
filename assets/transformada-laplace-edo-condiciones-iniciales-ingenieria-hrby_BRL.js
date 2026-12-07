const e=`---
title: "Transformada de Laplace en Ingeniería: resolver EDO con condiciones iniciales"
seoTitle: "Transformada de Laplace: EDO y condiciones iniciales"
date: "2026-09-24"
updated: "2026-09-24"
description: "Aprende a resolver ecuaciones diferenciales con transformada de Laplace: condiciones iniciales, fracciones simples, escalón de Heaviside y comprobación del resultado."
tag: "Ecuaciones diferenciales"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/calculo-universitario/"
relatedPosts: "examen-ecuaciones-diferenciales-resuelto-universidad,ecuaciones-diferenciales-identificar-metodo-correcto,circuitos-rlc-fasores-resonancia-ingenieria,matlab-ode45-oscilador-amortiguado-ingenieria"
image: "/assets/latex/laplace-transform-detour.svg"
---

La transformada de Laplace no es una lista de pares $f(t)\\leftrightarrow F(s)$. Es una forma de convertir una ecuación diferencial con condiciones iniciales en una ecuación algebraica. Su ventaja aparece cuando hay un escalón, un impulso, una fuerza definida por tramos o condiciones en $t=0$ que conviene incorporar desde el principio.

> **Objetivo.** Resolver una EDO lineal de segundo orden sin perder las condiciones iniciales y saber qué representa cada término al volver al tiempo.

![Camino de la transformada de Laplace: de la ecuación diferencial al dominio s y vuelta](/assets/latex/laplace-transform-detour.svg)

## La regla que evita el error más común

Si $Y(s)=\\mathcal L\\{y(t)\\}$, entonces

$$
\\mathcal L\\{y'(t)\\}=sY(s)-y(0),
\\qquad
\\mathcal L\\{y''(t)\\}=s^2Y(s)-sy(0)-y'(0).
$$

Las condiciones iniciales no se añaden al final: entran al transformar las derivadas. Olvidar el término $-y(0)$ o cambiar el signo de $-y'(0)$ produce una solución que puede parecer formalmente correcta, pero no satisface el estado inicial del sistema.

## Ejemplo completo: una fuerza exponencial

Resuelve

$$
y''+3y'+2y=e^{-t},\\qquad y(0)=1,\\quad y'(0)=0.
$$

Transformamos ambos lados:

$$
(s^2Y-s)+3(sY-1)+2Y=\\frac{1}{s+1}.
$$

Agrupa los términos con $Y$ antes de despejar:

$$
(s^2+3s+2)Y=s+3+\\frac{1}{s+1}.
$$

Como $s^2+3s+2=(s+1)(s+2)$,

$$
Y(s)=\\frac{s+3}{(s+1)(s+2)}+\\frac{1}{(s+1)^2(s+2)}.
$$

No intentes invertir esta expresión de una sola vez. Primero separa en fracciones simples. El primer término es

$$
\\frac{s+3}{(s+1)(s+2)}=\\frac{2}{s+1}-\\frac{1}{s+2}.
$$

Para el segundo escribe

$$
\\frac{1}{(s+1)^2(s+2)}=
\\frac{A}{s+1}+\\frac{B}{(s+1)^2}+\\frac{C}{s+2}.
$$

Al igualar coeficientes se obtiene $A=-1$, $B=1$ y $C=1$. Por tanto,

$$
Y(s)=\\frac{1}{s+1}+\\frac{1}{(s+1)^2}.
$$

Finalmente,

$$
\\boxed{y(t)=e^{-t}+te^{-t}.}
$$

La parte $e^{-t}$ procede del estado inicial y $te^{-t}$ de la coincidencia entre la fuerza $e^{-t}$ y una raíz del polinomio característico. Ese factor $t$ no aparece por capricho: refleja una raíz repetida en el dominio de $s$.

## Fracciones simples: el denominador manda

La forma de la descomposición depende de los factores del denominador:

| Factor en $s$      | Términos que debes incluir             |
| ------------------ | -------------------------------------- |
| $(s-a)(s-b)$       | $A/(s-a)+B/(s-b)$                      |
| $(s-a)^2$          | $A/(s-a)+B/(s-a)^2$                    |
| $s^2+\\omega^2$     | $(As+B)/(s^2+\\omega^2)$                |
| $(s^2+\\omega^2)^2$ | un numerador lineal para cada potencia |

Un error típico es usar solo $A/(s-a)$ cuando el factor se repite. La identidad no puede funcionar porque faltan grados de libertad para igualar numeradores.

## Escalón de Heaviside: una entrada que empieza tarde

Si una fuerza se conecta en $t=a$, se puede escribir como $u(t-a)g(t-a)$, donde $u$ es el escalón de Heaviside. La propiedad útil es

$$
\\mathcal L\\{u(t-a)g(t-a)\\}=e^{-as}G(s).
$$

Por ejemplo, una fuerza constante de amplitud 5 que se activa a los 2 s es $5u(t-2)$ y su transformada es $5e^{-2s}/s$. El factor exponencial en $s$ representa un retraso; no se elimina ni se confunde con un exponencial temporal ordinario.

Al invertir, usa la propiedad inversa:

$$
\\mathcal L^{-1}\\{e^{-as}F(s)\\}=u(t-a)f(t-a).
$$

La solución tiene así una expresión antes de $a$ y otra a partir de $a$. Es exactamente lo que cabe esperar de un circuito o sistema mecánico que recibe una entrada después de estar funcionando.

## Tres comprobaciones antes de entregar

1. Sustituye $t=0$ en $y(t)$ y en $y'(t)$: deben aparecer las dos condiciones dadas.
2. Deriva y sustituye en la ecuación original. No basta con comprobar solo la parte homogénea.
3. Revisa unidades: si $y$ es un desplazamiento, la entrada y los coeficientes deben dar dimensiones coherentes en cada término.

Laplace no reemplaza entender la ecuación. Para elegir primero entre variables separables, ecuación lineal, coeficientes constantes o Laplace, consulta [cómo identificar el método de una EDO](/blog/ecuaciones-diferenciales-identificar-metodo-correcto/). En circuitos RLC, el mismo procedimiento conecta la excitación con la respuesta transitoria; repasa [fasores y resonancia](/blog/circuitos-rlc-fasores-resonancia-ingenieria/).
`;export{e as default};
