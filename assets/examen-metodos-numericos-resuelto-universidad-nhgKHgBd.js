const e=`---
title: "Examen de Métodos Numéricos resuelto paso a paso"
seoTitle: "Examen de Métodos Numéricos resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Métodos Numéricos resuelto: error, bisección, Newton, Gauss-Seidel, interpolación, Simpson y Euler frente a Runge-Kutta."
tag: "Universidad"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/metodos-numericos-universidad/"
relatedPosts: "newton-raphson-raices-error-convergencia-ingenieria,examen-calculo-ii-resuelto-universidad,examen-algebra-lineal-resuelto-universidad"
image: "/favicon.svg"
---

Métodos Numéricos tiene una trampa de estudio: se puede programar todo y seguir suspendiendo. El examen no pide ejecutar el método, pide acotar su error, justificar por qué converge y decidir cuándo no sirve.

> **Respuesta directa.** Este modelo cubre los siete bloques estándar: teoría del error, bisección, Newton-Raphson, métodos iterativos para sistemas, interpolación, integración numérica y resolución de EDO. Todos los valores están calculados y comprobados. Hazlo en 2 horas con calculadora, sin ordenador: así se evalúa en la mayoría de asignaturas.

## Enunciado

1. Se aproxima $\\sqrt{2}$ por $1{,}414$. Calcula el error absoluto, el relativo y cuántas cifras significativas son correctas.
2. Aplica cuatro iteraciones de bisección a $f(x) = x^3 - x - 2$ en $[1,2]$ y determina cuántas iteraciones harían falta para garantizar un error menor que $10^{-4}$.
3. Aplica Newton-Raphson a la misma función con $x_0 = 1{,}5$. Compara el número de iteraciones con el apartado anterior y justifica la diferencia.
4. Resuelve por Gauss-Seidel, con tres iteraciones desde $(0,0,0)$, el sistema $4x_1 - x_2 = 2$, $-x_1 + 4x_2 - x_3 = 4$, $-x_2 + 4x_3 = 10$. Justifica previamente que el método converge.
5. Construye el polinomio interpolador de Newton para $f(x) = e^x$ en los nodos $x = 0, 1, 2$, estima $f(0{,}5)$ y comenta el error.
6. Aproxima $\\int_0^1 e^{-x^2}\\,dx$ con la regla de Simpson y con la del trapecio, ambas con $n = 4$. Compara con el valor exacto $0{,}7468241$.
7. Resuelve $y' = y$, $y(0) = 1$, hasta $t = 0{,}2$ con $h = 0{,}1$, por Euler explícito y por Heun. Compara errores.

## Ejercicio 1: teoría del error

$$E_{\\text{abs}} = |\\sqrt{2} - 1{,}414| = |1{,}4142136 - 1{,}414| = 2{,}136\\times10^{-4}$$

$$E_{\\text{rel}} = \\frac{2{,}136\\times10^{-4}}{1{,}4142136} = 1{,}510\\times10^{-4}$$

Para las cifras significativas se usa el criterio habitual: la aproximación tiene $n$ cifras significativas correctas si $E_{\\text{rel}} < 0{,}5\\times10^{1-n}$.

Con $n = 4$: $0{,}5\\times10^{-3} = 5\\times10^{-4}$, y $1{,}51\\times10^{-4} < 5\\times10^{-4}$. **Se cumple.**
Con $n = 5$: $0{,}5\\times10^{-4} = 5\\times10^{-5}$, y $1{,}51\\times10^{-4} > 5\\times10^{-5}$. **No se cumple.**

Por tanto hay **4 cifras significativas correctas**.

**Error típico:** contar cifras «a ojo» en lugar de aplicar el criterio. En este tipo de preguntas, la justificación con la desigualdad es lo que se puntúa; el número solo, no.

## Ejercicio 2: bisección

$f(1) = -2 < 0$ y $f(2) = 4 > 0$, así que por el teorema de Bolzano hay al menos una raíz en $[1,2]$ y el método es aplicable.

| Iteración | Intervalo | $c$ | $f(c)$ | Nuevo intervalo |
| --- | --- | --- | --- | --- |
| 1 | [1; 2] | 1,5 | $-0{,}125$ | [1,5; 2] |
| 2 | [1,5; 2] | 1,75 | $+1{,}609$ | [1,5; 1,75] |
| 3 | [1,5; 1,75] | 1,625 | $+0{,}666$ | [1,5; 1,625] |
| 4 | [1,5; 1,625] | 1,5625 | $+0{,}252$ | [1,5; 1,5625] |

Tras cuatro iteraciones la raíz está en $[1{,}5;\\,1{,}5625]$, con una incertidumbre de $0{,}0625$.

**Cota de iteraciones.** El error tras $n$ iteraciones está acotado por $(b-a)/2^n = 1/2^n$. Imponiendo:

$$\\frac{1}{2^n} \\le 10^{-4} \\;\\Rightarrow\\; 2^n \\ge 10^4 \\;\\Rightarrow\\; n \\ge \\frac{\\ln 10^4}{\\ln 2} = 13{,}3 \\;\\Rightarrow\\; n = 14$$

**Lo que hay que saber decir sobre bisección:** es el método más lento de todos, pero el único que **garantiza** la convergencia sin ninguna hipótesis más allá del cambio de signo, y con una cota de error conocida de antemano. Esa combinación es la razón de que se siga enseñando y de que se use para localizar el intervalo antes de aplicar otro método.

## Ejercicio 3: Newton-Raphson

$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}, \\qquad f'(x) = 3x^2 - 1$$

| $n$ | $x_n$ | $f(x_n)$ |
| --- | --- | --- |
| 0 | 1,5 | $-1{,}25\\times10^{-1}$ |
| 1 | 1,5217391 | $+2{,}14\\times10^{-3}$ |
| 2 | 1,5213798 | $+5{,}89\\times10^{-7}$ |
| 3 | 1,5213797 | $\\approx 4\\times10^{-14}$ |

La raíz es $x^* = 1{,}5213797$. **Dos iteraciones** de Newton consiguen más precisión que las catorce que necesitaría bisección.

**La justificación que pide el apartado.** Bisección tiene convergencia lineal: el error se divide por 2 en cada paso. Newton tiene convergencia cuadrática cerca de una raíz simple con $f'(x^*) \\neq 0$: el número de cifras correctas aproximadamente se duplica en cada iteración. En la tabla se ve literalmente: $10^{-1}$, $10^{-3}$, $10^{-7}$, $10^{-14}$.

**Y la contrapartida, que es la otra mitad de la pregunta.** La convergencia de Newton es **local**: depende del punto inicial. Si $f'$ se anula cerca, o si $x_0$ está lejos, el método puede divergir u oscilar. Bisección nunca falla pero es lenta; Newton es rapidísimo cuando funciona. Esa comparación, con sus dos caras, es la respuesta completa.

## Ejercicio 4: Gauss-Seidel

**Justificación previa, que es la mitad de la puntuación.** La matriz es

$$A = \\begin{pmatrix} 4 & -1 & 0 \\\\ -1 & 4 & -1 \\\\ 0 & -1 & 4 \\end{pmatrix}$$

y es estrictamente diagonal dominante por filas: $|4| > |-1|$, $|4| > |-1| + |-1| = 2$, $|4| > |-1|$. Esa condición es suficiente para garantizar la convergencia de Jacobi y de Gauss-Seidel desde cualquier punto inicial.

Despejando cada incógnita de su ecuación:

$$x_1 = \\frac{2 + x_2}{4}, \\qquad x_2 = \\frac{4 + x_1 + x_3}{4}, \\qquad x_3 = \\frac{10 + x_2}{4}$$

| Iteración | $x_1$ | $x_2$ | $x_3$ |
| --- | --- | --- | --- |
| 1 | 0,500000 | 1,125000 | 2,781250 |
| 2 | 0,781250 | 1,890625 | 2,972656 |
| 3 | 0,972656 | 1,986328 | 2,996582 |

Converge a $(1, 2, 3)$, que es la solución exacta (se comprueba sustituyendo en las tres ecuaciones).

**Lo que distingue Gauss-Seidel de Jacobi:** aquí $x_2$ se calcula usando el $x_1$ **ya actualizado** en esta misma iteración, no el de la anterior. Por eso converge más rápido. Si en el examen se usan los valores antiguos, lo que se ha hecho es Jacobi, y no es lo que se pedía.

## Ejercicio 5: interpolación de Newton

Nodos y valores: $f(0) = 1$, $f(1) = e = 2{,}718282$, $f(2) = e^2 = 7{,}389056$.

Diferencias divididas:

$$f[x_0,x_1] = \\frac{2{,}718282 - 1}{1} = 1{,}718282$$

$$f[x_1,x_2] = \\frac{7{,}389056 - 2{,}718282}{1} = 4{,}670774$$

$$f[x_0,x_1,x_2] = \\frac{4{,}670774 - 1{,}718282}{2} = 1{,}476246$$

$$p_2(x) = 1 + 1{,}718282\\,x + 1{,}476246\\,x(x-1)$$

$$p_2(0{,}5) = 1 + 0{,}859141 - 0{,}369062 = 1{,}490079$$

El valor exacto es $e^{0{,}5} = 1{,}648721$, así que el error es $0{,}158642$, casi un **10 %**.

**El comentario es el apartado.** El error es enorme para un polinomio que pasa exactamente por los tres puntos. El motivo es la separación de los nodos: la cota del error de interpolación crece con la distancia entre ellos y con la derivada tercera de la función, y $e^x$ crece rápido en $[0,2]$. Con nodos en $0$, $0{,}5$ y $1$ el error bajaría drásticamente.

**La moraleja operativa:** interpolar bien no es cuestión de subir el grado del polinomio, sino de colocar bien los nodos. Subir el grado con nodos equiespaciados puede empeorar el resultado, que es el fenómeno de Runge.

## Ejercicio 6: Simpson frente a trapecio

Con $n = 4$, $h = 0{,}25$ y $f(x) = e^{-x^2}$:

| $x$ | 0 | 0,25 | 0,5 | 0,75 | 1 |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | 1,0000000 | 0,9394131 | 0,7788008 | 0,5697828 | 0,3678794 |

**Trapecio compuesto:**

$$T = \\frac{h}{2}\\left[f_0 + 2(f_1 + f_2 + f_3) + f_4\\right] = 0{,}7429841$$

**Simpson compuesto:**

$$S = \\frac{h}{3}\\left[f_0 + 4(f_1 + f_3) + 2f_2 + f_4\\right] = 0{,}7468554$$

| Método | Resultado | Error absoluto |
| --- | --- | --- |
| Trapecio | 0,7429841 | $3{,}84\\times10^{-3}$ |
| Simpson | 0,7468554 | $3{,}12\\times10^{-5}$ |
| Exacto | 0,7468241 | — |

Simpson es unas **123 veces más preciso** con exactamente las mismas cinco evaluaciones de la función.

**La justificación teórica.** El error del trapecio compuesto es $O(h^2)$ y el de Simpson $O(h^4)$. Al mismo coste computacional, el orden del método decide la precisión. Y una pregunta corta habitual: ¿por qué Simpson necesita $n$ par? Porque agrupa los subintervalos de dos en dos para ajustar una parábola en cada par.

**Error típico:** colocar mal los coeficientes 4 y 2. Los extremos van con 1, los índices impares con 4 y los pares interiores con 2. Comprobación rápida: la suma de todos los coeficientes multiplicada por $h/3$ debe dar $b - a$.

## Ejercicio 7: Euler frente a Heun

**Euler explícito:** $y_{n+1} = y_n + h f(t_n, y_n)$.

$$y_1 = 1 + 0{,}1(1) = 1{,}1, \\qquad y_2 = 1{,}1 + 0{,}1(1{,}1) = 1{,}21$$

**Heun (Runge-Kutta de orden 2):** se predice con Euler y se corrige con la media de las pendientes.

Primer paso: $k_1 = 1$, predictor $\\tilde{y} = 1{,}1$, $k_2 = 1{,}1$, luego $y_1 = 1 + 0{,}05(1 + 1{,}1) = 1{,}105$.
Segundo paso: $k_1 = 1{,}105$, predictor $\\tilde{y} = 1{,}2155$, $k_2 = 1{,}2155$, luego $y_2 = 1{,}105 + 0{,}05(2{,}3205) = 1{,}221025$.

| Método | $y(0{,}2)$ | Error absoluto |
| --- | --- | --- |
| Euler | 1,210000 | $1{,}14\\times10^{-2}$ |
| Heun | 1,221025 | $3{,}78\\times10^{-4}$ |
| Exacto $e^{0{,}2}$ | 1,2214028 | — |

Heun es unas **30 veces** más preciso con solo dos evaluaciones de $f$ por paso en lugar de una.

**Y la pregunta de estabilidad, que cae mucho.** Para $y' = \\lambda y$ con $\\lambda < 0$, Euler explícito produce $y_{n+1} = (1 + h\\lambda)y_n$, y la solución numérica solo decae si $|1 + h\\lambda| < 1$, es decir $h < 2/|\\lambda|$. Con $\\lambda = -100$ eso obliga a $h < 0{,}02$ aunque la solución sea suavísima. Esa restricción, y no la precisión, es la razón de ser de los métodos implícitos.

## Cómo corregirte

Puntuación orientativa sobre 10: en esta asignatura la justificación suele valer más que el número. Reparte en cada apartado un 60 % a la justificación (hipótesis, orden de convergencia, cota de error) y un 40 % al cálculo, que es aproximadamente cómo se corrige.

Clasifica tus fallos, porque cada tipo exige un estudio distinto:

- **Falta la justificación de convergencia.** Ejercicios 2, 3 y 4. Si has calculado bien y no has dicho por qué el método es aplicable, el problema no es de cálculo: es de que estás estudiando los métodos como recetas.
- **Confundir orden de convergencia con orden del error.** Aparece en los ejercicios 3, 6 y 7. Conviene hacerse una tabla propia con los dos conceptos para cada método.
- **Aritmética de las iteraciones.** Arrastrar pocos decimales en bisección o en Gauss-Seidel distorsiona la comparación final. Conviene trabajar con seis o siete decimales.
- **Coeficientes de las fórmulas de cuadratura.** Ejercicio 6, el error más mecánico y el más fácil de eliminar con la comprobación de la suma.
- **Haber estudiado solo programando.** Si los apartados teóricos salen peor que los numéricos, falta papel y lápiz. Y si es al contrario, faltan prácticas.

Para preparar esta asignatura con tu guía docente, tus prácticas y tus exámenes anteriores, puedes ver las [clases de Métodos Numéricos universitarios](/clases-particulares/metodos-numericos-universidad/). El bloque de sistemas lineales lo tienes ampliado en el [examen de Álgebra Lineal resuelto](/blog/examen-algebra-lineal-resuelto-universidad/), y la parte de Newton-Raphson, en [raíces, error y convergencia](/blog/newton-raphson-raices-error-convergencia-ingenieria/).
`;export{e as default};
