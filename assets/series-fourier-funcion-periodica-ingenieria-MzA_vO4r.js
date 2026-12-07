const n=`---
title: "Series de Fourier en Ingeniería: de una función periódica a sus coeficientes"
seoTitle: "Series de Fourier: coeficientes y funciones periódicas"
date: "2026-10-07"
updated: "2026-10-07"
description: "Guía de series de Fourier para Ingeniería: periodo, simetrías, coeficientes seno y coseno, aproximación por sumas parciales y errores habituales."
tag: "Análisis matemático"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/ingenieria/"
relatedPosts: "examen-ecuaciones-diferenciales-resuelto-universidad,series-numericas-criterios-convergencia-universidad,integrales-trigonometricas-ejercicios-resueltos,circuitos-rlc-fasores-resonancia-ingenieria"
image: "/favicon.svg"
---

Una serie de Fourier descompone una señal periódica en una componente media y armónicos seno y coseno. En un examen, casi todos los fallos llegan antes de integrar: confundir el periodo, ignorar una simetría o integrar sobre un intervalo que no representa un ciclo completo.

> **Objetivo.** Encontrar los coeficientes de Fourier de una función periódica y usar las simetrías para reducir cálculo sin perder el sentido físico de la aproximación.

## La forma general y el periodo

Para una función de periodo $2L$:

$$
f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}
\\left[a_n\\cos\\left(\\frac{n\\pi x}{L}\\right)+b_n\\sin\\left(\\frac{n\\pi x}{L}\\right)\\right].
$$

Los coeficientes se calculan sobre cualquier intervalo de longitud $2L$:

$$
a_n=\\frac1L\\int_{-L}^{L}f(x)\\cos\\left(\\frac{n\\pi x}{L}\\right)dx,
\\qquad
b_n=\\frac1L\\int_{-L}^{L}f(x)\\sin\\left(\\frac{n\\pi x}{L}\\right)dx.
$$

No elijas $L$ por el extremo del intervalo que aparece escrito. Si la función está definida en $[-\\pi,\\pi]$, el periodo es $2\\pi$ y $L=\\pi$. Si se repite cada 4 unidades, entonces $2L=4$ y $L=2$.

## Simetría antes de integrar

Esta tabla ahorra trabajo y evita coeficientes incompatibles con la gráfica:

| Tipo de función      | Consecuencia                      |
| -------------------- | --------------------------------- |
| Par: $f(-x)=f(x)$    | Todos los $b_n$ son cero.         |
| Impar: $f(-x)=-f(x)$ | $a_0$ y todos los $a_n$ son cero. |
| Sin simetría         | Hay que calcular ambas familias.  |

La razón es que seno es impar y coseno es par. El producto de una función par por seno es impar, y la integral de una función impar en $[-L,L]$ vale cero.

## Ejemplo: una onda diente de sierra

Considera $f(x)=x$ en $(-\\pi,\\pi)$ y extiéndela periódicamente con periodo $2\\pi$. La función es impar, por lo que solo habrá senos:

$$
b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}x\\sin(nx)dx.
$$

Como el integrando es par:

$$
b_n=\\frac{2}{\\pi}\\int_0^\\pi x\\sin(nx)dx.
$$

Integra por partes con $u=x$ y $dv=\\sin(nx)dx$:

$$
\\int_0^\\pi x\\sin(nx)dx=
\\left[-\\frac{x\\cos(nx)}n\\right]_0^\\pi+
\\frac1n\\int_0^\\pi\\cos(nx)dx
=-\\frac{\\pi(-1)^n}{n}.
$$

Así,

$$
\\boxed{f(x)\\sim2\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}n\\sin(nx).}
$$

La suma aproxima $x$ en los puntos continuos. En $x=\\pi$ y $x=-\\pi$ hay un salto en la extensión periódica; la serie converge al promedio de los límites, que es cero. No es un fallo: es la regla de convergencia en una discontinuidad.

## Qué enseña una suma parcial

La suma con $N$ armónicos es

$$
S_N(x)=2\\sum_{n=1}^{N}\\frac{(-1)^{n+1}}n\\sin(nx).
$$

Al aumentar $N$, la aproximación mejora lejos del salto. Cerca de una discontinuidad aparece una oscilación característica llamada fenómeno de Gibbs. Añadir términos estrecha la región de oscilación, pero no elimina por completo el sobreimpulso relativo.

En señales, vibraciones o transferencia de calor, los armónicos altos no son “ruido que sobra”: representan variación rápida. El modelo físico puede atenuarlos, pero esa atenuación debe salir de la ecuación, no de borrar términos para que la gráfica parezca más suave.

## Cuando el periodo no es $2\\pi$

Si una señal se repite cada $T$, la frecuencia angular fundamental es

$$
\\omega_0=\\frac{2\\pi}{T}.
$$

También puedes usar la formulación con $L=T/2$. En ambas, el $n$-ésimo armónico tiene frecuencia $n\\omega_0$. Es importante no mezclar $T$, $L$ y $\\omega_0$: usar $\\cos(nx)$ para una señal cuyo periodo no es $2\\pi$ desplaza todas las frecuencias.

## Errores que penalizan más que una integral larga

- Calcular coeficientes en un intervalo de longitud distinta al periodo.
- Declarar que una función es par solo porque la expresión tiene $x^2$, ignorando los tramos.
- Omitir $a_0/2$ en la serie final.
- Aplicar la fórmula de $2\\pi$ a una señal de periodo $T$ sin reescalarla.
- Interpretar el valor en un salto como si tuviera que coincidir con uno de los lados.

Las [series numéricas y sus criterios de convergencia](/blog/series-numericas-criterios-convergencia-universidad/) ayudan a entender por qué una suma infinita necesita una pregunta de convergencia antes de manipularla. Para integrar los coeficientes con seguridad, repasa [integrales trigonométricas](/blog/integrales-trigonometricas-ejercicios-resueltos/).
`;export{n as default};
