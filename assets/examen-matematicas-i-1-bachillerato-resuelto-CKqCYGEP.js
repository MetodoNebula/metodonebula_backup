const e=`---
title: "Examen de Matemáticas I de 1º de Bachillerato: modelo resuelto"
seoTitle: "Examen Matemáticas I 1º Bachillerato resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Matemáticas I de 1º de Bachillerato resuelto: logaritmos, trigonometría, inecuaciones, rectas, límites y derivadas."
tag: "Bachillerato"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-bachillerato/"
relatedPosts: "bachillerato-matematicas-logaritmos-exponenciales-ecuaciones,bachillerato-matematicas-ecuaciones-trigonometricas,bachillerato-matematicas-funciones-representacion"
image: "/favicon.svg"
---

Matemáticas I es el curso en el que se decide cómo irá 2º de Bachillerato. El salto no está en la dificultad de cada tema por separado, sino en que por primera vez se evalúan juntos: una ecuación trigonométrica exige álgebra, un límite exige factorizar y una derivada exige las dos cosas.

> **Respuesta directa.** Si tuvieras que elegir dos bloques para asegurar en Matemáticas I, elige logaritmos y trigonometría. Son los que reaparecen dentro de los ejercicios de los demás temas y los que, mal cerrados, hacen fallar ejercicios que en apariencia son de otra cosa.

## Cómo usar este modelo

Hazlo en 90 minutos con calculadora científica. Escribe todos los pasos: en Bachillerato el desarrollo suele valer el 70 % de cada apartado.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Resuelve:

$$a)\\ 2^{\\,x+1}=32 \\qquad b)\\ \\log_2 x+\\log_2(x-2)=3$$

**Ejercicio 2 (1,5 puntos).** Resuelve la ecuación trigonométrica en el intervalo $[0,2\\pi)$:

$$2\\sin^2 x-\\sin x-1=0$$

**Ejercicio 3 (1,5 puntos).** Resuelve la inecuación y expresa la solución en forma de intervalo:

$$\\frac{x-1}{x+2}\\ge 0$$

**Ejercicio 4 (1,5 puntos).** Dada la recta $r:\\ 2x-y+3=0$ y el punto $P(1,4)$, halla la ecuación de la recta paralela a $r$ que pasa por $P$ y la distancia de $P$ a $r$.

**Ejercicio 5 (1,5 puntos).** Calcula los siguientes límites:

$$a)\\ \\lim_{x\\to 2}\\frac{x^2-4}{x-2} \\qquad b)\\ \\lim_{x\\to\\infty}\\frac{3x^2-x}{2x^2+5} \\qquad c)\\ \\lim_{x\\to 1}\\frac{x^2-1}{x^2-3x+2}$$

**Ejercicio 6 (1,5 puntos).** Dada $f(x)=x^3-3x^2+2$, calcula su derivada, halla los extremos relativos y clasifícalos.

**Ejercicio 7 (1 punto).** En una distribución bidimensional se sabe que $\\bar{x}=5$, $\\bar{y}=12$, $s_x=2$, $s_y=5$ y $s_{xy}=8$. Calcula el coeficiente de correlación lineal, interpreta su valor y escribe la recta de regresión de $y$ sobre $x$.

---

## Soluciones paso a paso

### Ejercicio 1

**a)** Expresamos los dos miembros en la misma base:

$$2^{\\,x+1}=2^{5}\\ \\Rightarrow\\ x+1=5\\ \\Rightarrow\\ x=\\mathbf{4}.$$

**b)** Aplicamos que la suma de logaritmos es el logaritmo del producto:

$$\\log_2\\big(x(x-2)\\big)=3\\ \\Rightarrow\\ x(x-2)=2^3=8.$$

$$x^2-2x-8=0\\ \\Rightarrow\\ x=\\frac{2\\pm\\sqrt{4+32}}{2}=\\frac{2\\pm6}{2}\\ \\Rightarrow\\ x=4,\\ x=-2.$$

Hay que **comprobar el dominio**: el logaritmo exige $x>0$ y $x-2>0$, es decir, $x>2$. La solución $x=-2$ se descarta.

$$x=\\mathbf{4}.$$

> Este descarte es el apartado. Un resultado con las dos soluciones puntúa la mitad, porque el ejercicio evalúa precisamente si se comprueba el dominio.

### Ejercicio 2

Hacemos el cambio $s=\\sin x$:

$$2s^2-s-1=0\\ \\Rightarrow\\ s=\\frac{1\\pm\\sqrt{1+8}}{4}=\\frac{1\\pm3}{4}\\ \\Rightarrow\\ s_1=1,\\quad s_2=-\\frac12.$$

**Caso $\\sin x=1$:** en $[0,2\\pi)$ la única solución es $x=\\dfrac{\\pi}{2}$.

**Caso $\\sin x=-\\dfrac12$:** el seno es negativo en el tercer y cuarto cuadrante. El ángulo de referencia es $\\dfrac{\\pi}{6}$, así que:

$$x=\\pi+\\frac{\\pi}{6}=\\frac{7\\pi}{6},\\qquad x=2\\pi-\\frac{\\pi}{6}=\\frac{11\\pi}{6}.$$

Las soluciones son $\\mathbf{x=\\dfrac{\\pi}{2},\\ \\dfrac{7\\pi}{6},\\ \\dfrac{11\\pi}{6}}$.

> La calculadora devuelve solo un ángulo. Las demás soluciones del intervalo salen del dibujo de la circunferencia, no de la calculadora: ese es el motivo por el que conviene dibujarla siempre.

### Ejercicio 3

Un cociente es mayor o igual que cero cuando numerador y denominador tienen el mismo signo. Los puntos críticos son $x=1$ (anula el numerador) y $x=-2$ (anula el denominador).

| Intervalo | $x-1$ | $x+2$ | Cociente |
|---|---|---|---|
| $(-\\infty,-2)$ | − | − | **+** |
| $(-2,1)$ | − | + | − |
| $(1,+\\infty)$ | + | + | **+** |

En $x=1$ el cociente vale 0 y la desigualdad lo admite; en $x=-2$ el denominador se anula y hay que excluirlo.

$$\\text{Solución: }\\ \\mathbf{(-\\infty,-2)\\cup[1,+\\infty)}.$$

> El error típico es multiplicar en cruz por $x+2$. No se puede: no sabemos su signo, y si es negativo hay que invertir la desigualdad. La tabla de signos evita el problema entero.

### Ejercicio 4

**Recta paralela.** Una paralela a $2x-y+3=0$ tiene la forma $2x-y+c=0$. Imponemos que pase por $P(1,4)$:

$$2\\cdot1-4+c=0\\ \\Rightarrow\\ c=2\\ \\Rightarrow\\ \\mathbf{2x-y+2=0}.$$

**Distancia de un punto a una recta:**

$$d(P,r)=\\frac{|2\\cdot1-4+3|}{\\sqrt{2^2+(-1)^2}}=\\frac{1}{\\sqrt5}=\\frac{\\sqrt5}{5}\\approx\\mathbf{0{,}447}.$$

### Ejercicio 5

**a)** Indeterminación $\\frac00$. Factorizamos:

$$\\lim_{x\\to2}\\frac{(x-2)(x+2)}{x-2}=\\lim_{x\\to2}(x+2)=\\mathbf{4}.$$

**b)** Indeterminación $\\frac{\\infty}{\\infty}$ con el mismo grado arriba y abajo: el límite es el cociente de los coeficientes principales.

$$\\lim_{x\\to\\infty}\\frac{3x^2-x}{2x^2+5}=\\mathbf{\\frac32}.$$

**c)** Indeterminación $\\frac00$. Factorizamos numerador y denominador:

$$\\frac{x^2-1}{x^2-3x+2}=\\frac{(x-1)(x+1)}{(x-1)(x-2)}=\\frac{x+1}{x-2}.$$

$$\\lim_{x\\to1}\\frac{x+1}{x-2}=\\frac{2}{-1}=\\mathbf{-2}.$$

### Ejercicio 6

$$f'(x)=3x^2-6x=3x(x-2).$$

Los puntos críticos son $x=0$ y $x=2$. Usamos la segunda derivada para clasificarlos:

$$f''(x)=6x-6.$$

- $f''(0)=-6<0$ → **máximo relativo** en $x=0$, con $f(0)=2$. Punto $(0,2)$.
- $f''(2)=6>0$ → **mínimo relativo** en $x=2$, con $f(2)=8-12+2=-2$. Punto $(2,-2)$.

La función crece en $(-\\infty,0)$, decrece en $(0,2)$ y vuelve a crecer en $(2,+\\infty)$.

### Ejercicio 7

**Coeficiente de correlación:**

$$r=\\frac{s_{xy}}{s_x\\,s_y}=\\frac{8}{2\\cdot5}=\\mathbf{0{,}8}.$$

**Interpretación.** Es una correlación lineal **positiva y fuerte**: al aumentar $x$ tiende a aumentar $y$, y los puntos se ajustan bastante bien a una recta. Como $r^2=0{,}64$, la recta explica aproximadamente el 64 % de la variabilidad de $y$.

**Recta de regresión de $y$ sobre $x$:**

$$y-\\bar{y}=\\frac{s_{xy}}{s_x^2}(x-\\bar{x})\\ \\Rightarrow\\ y-12=\\frac{8}{4}(x-5)\\ \\Rightarrow\\ \\mathbf{y=2x+2}.$$

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Ecuaciones exponenciales y logarítmicas | 1,5 |
| 2 | Ecuación trigonométrica | 1,5 |
| 3 | Inecuación racional | 1,5 |
| 4 | Geometría analítica del plano | 1,5 |
| 5 | Límites | 1,5 |
| 6 | Derivada y extremos | 1,5 |
| 7 | Correlación y regresión | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Repasa [logaritmos y ecuaciones exponenciales](/blog/bachillerato-matematicas-logaritmos-exponenciales-ecuaciones/) y acostúmbrate a comprobar el dominio antes de dar la solución.
- **Ejercicio 2.** Vuelve a [ecuaciones trigonométricas](/blog/bachillerato-matematicas-ecuaciones-trigonometricas/) y dibuja la circunferencia en todas.
- **Ejercicio 3.** Si el fallo es multiplicar en cruz, practica solo tablas de signos durante una sesión.
- **Ejercicio 5.** Repasa [cómo resolver límites e indeterminaciones](/blog/como-resolver-limites-indeterminaciones-ejercicios/).
- **Ejercicio 6.** Vuelve a [representación de funciones](/blog/bachillerato-matematicas-funciones-representacion/): los extremos son la mitad de cualquier estudio de función.

## Siguiente paso

Los ejercicios 5 y 6 son los que más peso tendrán en 2º de Bachillerato: casi todo el análisis de Matemáticas II se construye sobre ellos. En [clases particulares de Matemáticas de Bachillerato](/clases-particulares/matematicas-bachillerato/) se parte de un modelo corregido como este para decidir qué cerrar antes de empezar 2º.
`;export{e as default};
