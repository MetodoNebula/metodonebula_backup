const e=`---
title: "Examen de Matemáticas de 4º ESO académicas: modelo resuelto"
seoTitle: "Examen Matemáticas 4º ESO académicas resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Matemáticas académicas de 4º ESO resuelto: radicales, polinomios, ecuaciones, funciones, trigonometría y probabilidad."
tag: "ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-eso/"
relatedPosts: "eso-matematicas-potencias-radicales,eso-matematicas-polinomios-factorizacion,funciones-cuadraticas-parabolas-4-eso-ejercicios"
image: "/favicon.svg"
---

Las Matemáticas académicas de 4º ESO son la antesala de Bachillerato: lo que aquí se queda flojo reaparece en septiembre multiplicado. Un modelo global sirve para ver qué bloques están realmente cerrados.

> **Respuesta directa.** Los cuatro bloques que más puntos reparten en 4º académicas son radicales, factorización de polinomios, ecuaciones y funciones. Si fallas en factorización, arrastrarás el fallo a ecuaciones, a funciones racionales y a los límites de 1º de Bachillerato: es el bloque que conviene cerrar primero.

## Cómo usar este modelo

Hazlo en 55 minutos, con calculadora científica. Escribe cada paso: en 4º ESO el procedimiento vale más que el resultado y un signo perdido no debería costar un ejercicio entero si el desarrollo está escrito.

---

## Examen

**Ejercicio 1 (1 punto).** Simplifica y racionaliza:

$$a)\\ \\sqrt{50}+\\sqrt{18}-\\sqrt{8} \\qquad b)\\ \\frac{3^{-2}\\cdot3^{5}}{3^{4}} \\qquad c)\\ \\frac{6}{\\sqrt{3}}$$

**Ejercicio 2 (1,5 puntos).** Factoriza el polinomio $P(x)=x^3-2x^2-5x+6$ y escribe todas sus raíces.

**Ejercicio 3 (1,5 puntos).** Resuelve:

$$a)\\ x^2-5x+6=0 \\qquad b)\\ x^4-13x^2+36=0$$

**Ejercicio 4 (1 punto).** Resuelve el sistema por el método de sustitución:

$$\\begin{cases}2x+3y=12\\\\ x-y=1\\end{cases}$$

**Ejercicio 5 (1,5 puntos).** Dada $f(x)=x^2-4x+3$, calcula el vértice, los puntos de corte con los ejes y esboza la gráfica indicando dónde crece y dónde decrece.

**Ejercicio 6 (1,5 puntos).** En un triángulo rectángulo, un cateto mide 6 cm y la hipotenusa 10 cm. Calcula el otro cateto y las razones trigonométricas del ángulo opuesto al cateto de 6 cm. Una escalera de 5 m se apoya en una pared formando un ángulo de 60° con el suelo: ¿a qué altura llega?

**Ejercicio 7 (1 punto).** Dados los puntos $A(1,2)$ y $B(4,8)$, halla la ecuación de la recta que pasa por ambos y la distancia entre ellos.

**Ejercicio 8 (1 punto).** Una urna contiene 5 bolas rojas y 3 azules. Se extraen dos bolas sin reemplazamiento. Calcula la probabilidad de que las dos sean rojas y la probabilidad de que al menos una sea azul.

---

## Soluciones paso a paso

### Ejercicio 1

**a)** Se extraen factores de los radicales para que todos tengan el mismo radicando:

$$\\sqrt{50}=5\\sqrt2,\\quad \\sqrt{18}=3\\sqrt2,\\quad \\sqrt8=2\\sqrt2.$$

$$5\\sqrt2+3\\sqrt2-2\\sqrt2=\\mathbf{6\\sqrt2}.$$

**b)** Se suman los exponentes del numerador y se resta el del denominador:

$$\\frac{3^{-2}\\cdot3^{5}}{3^{4}}=3^{-2+5-4}=3^{-1}=\\mathbf{\\frac13}.$$

**c)** Multiplicamos numerador y denominador por $\\sqrt3$:

$$\\frac{6}{\\sqrt3}=\\frac{6\\sqrt3}{3}=\\mathbf{2\\sqrt3}.$$

### Ejercicio 2

Probamos los divisores del término independiente, $\\pm1,\\pm2,\\pm3,\\pm6$:

$$P(1)=1-2-5+6=0.$$

Luego $x=1$ es raíz y $P(x)$ es divisible por $(x-1)$. Aplicando Ruffini obtenemos el cociente $x^2-x-6$, que se factoriza directamente:

$$x^2-x-6=(x-3)(x+2).$$

Por tanto:

$$P(x)=\\mathbf{(x-1)(x-3)(x+2)},$$

con raíces $x=1$, $x=3$ y $x=-2$.

> Comprueba siempre la factorización multiplicando mentalmente los términos independientes: $(-1)\\cdot(-3)\\cdot 2=6$, que coincide con el término independiente de $P(x)$.

### Ejercicio 3

**a)** Fórmula general con $a=1$, $b=-5$, $c=6$:

$$x=\\frac{5\\pm\\sqrt{25-24}}{2}=\\frac{5\\pm1}{2}\\ \\Rightarrow\\ x_1=\\mathbf{3},\\ x_2=\\mathbf{2}.$$

**b)** Es una ecuación bicuadrada. Hacemos el cambio $t=x^2$:

$$t^2-13t+36=0\\ \\Rightarrow\\ t=\\frac{13\\pm\\sqrt{169-144}}{2}=\\frac{13\\pm5}{2}\\ \\Rightarrow\\ t_1=9,\\ t_2=4.$$

Deshacemos el cambio:

$$x^2=9\\Rightarrow x=\\pm3,\\qquad x^2=4\\Rightarrow x=\\pm2.$$

Las cuatro soluciones son $\\mathbf{x=\\pm2}$ y $\\mathbf{x=\\pm3}$.

> El error más frecuente aquí es olvidar deshacer el cambio y dar como solución $t=9$ y $t=4$. Una bicuadrada completa tiene cuatro soluciones cuando las dos de $t$ son positivas.

### Ejercicio 4

De la segunda ecuación despejamos $x=y+1$ y sustituimos en la primera:

$$2(y+1)+3y=12\\ \\Rightarrow\\ 2y+2+3y=12\\ \\Rightarrow\\ 5y=10\\ \\Rightarrow\\ y=2.$$

Entonces $x=2+1=3$. La solución es $\\mathbf{(x,y)=(3,2)}$.

Comprobación: $2\\cdot3+3\\cdot2=12$ y $3-2=1$. Correcto.

### Ejercicio 5

**Vértice.** La abscisa es $x_v=-\\dfrac{b}{2a}=\\dfrac{4}{2}=2$, y $f(2)=4-8+3=-1$. El vértice es $\\mathbf{V(2,-1)}$.

**Cortes con el eje X.** Resolvemos $x^2-4x+3=0$:

$$x=\\frac{4\\pm\\sqrt{16-12}}{2}=\\frac{4\\pm2}{2}\\ \\Rightarrow\\ x=1,\\ x=3.$$

**Corte con el eje Y.** $f(0)=3$, es decir, el punto $(0,3)$.

**Forma.** Como $a=1>0$, la parábola abre hacia arriba: **decrece** en $(-\\infty,2)$ y **crece** en $(2,+\\infty)$. El mínimo está en el vértice y vale $-1$.

### Ejercicio 6

**Triángulo rectángulo.** Por el teorema de Pitágoras:

$$c=\\sqrt{10^2-6^2}=\\sqrt{100-36}=\\sqrt{64}=8\\ \\mathrm{cm}.$$

Llamando $\\alpha$ al ángulo opuesto al cateto de 6 cm:

$$\\sin\\alpha=\\frac{6}{10}=0{,}6,\\qquad \\cos\\alpha=\\frac{8}{10}=0{,}8,\\qquad \\tan\\alpha=\\frac{6}{8}=0{,}75.$$

**Escalera.** La altura es el cateto opuesto al ángulo de 60°:

$$h=5\\cdot\\sin 60^\\circ=5\\cdot\\frac{\\sqrt3}{2}\\approx\\mathbf{4{,}33\\ \\mathrm m}.$$

> Antes de elegir seno, coseno o tangente, marca en el dibujo cuál es el lado que conoces y cuál el que buscas respecto al ángulo. Esa decisión es el ejercicio entero.

### Ejercicio 7

**Pendiente:**

$$m=\\frac{8-2}{4-1}=\\frac63=2.$$

**Ecuación punto-pendiente** usando $A(1,2)$:

$$y-2=2(x-1)\\ \\Rightarrow\\ \\mathbf{y=2x}.$$

**Distancia:**

$$d(A,B)=\\sqrt{(4-1)^2+(8-2)^2}=\\sqrt{9+36}=\\sqrt{45}=3\\sqrt5\\approx\\mathbf{6{,}71}.$$

### Ejercicio 8

Hay 8 bolas en total. Como las extracciones son **sin reemplazamiento**, la segunda probabilidad depende de la primera.

**Las dos rojas:**

$$P(RR)=\\frac58\\cdot\\frac47=\\frac{20}{56}=\\mathbf{\\frac{5}{14}}\\approx0{,}357.$$

**Al menos una azul.** Es el suceso contrario de *las dos rojas*:

$$P(\\text{al menos una azul})=1-\\frac{5}{14}=\\mathbf{\\frac{9}{14}}\\approx0{,}643.$$

> *Al menos uno* casi siempre se resuelve por el contrario. Calcular los tres casos favorables por separado también funciona, pero tarda el triple y falla más.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Radicales y potencias | 1 |
| 2 | Factorización de polinomios | 1,5 |
| 3 | Ecuaciones de 2.º grado y bicuadradas | 1,5 |
| 4 | Sistemas de ecuaciones | 1 |
| 5 | Función cuadrática | 1,5 |
| 6 | Trigonometría | 1,5 |
| 7 | Geometría analítica | 1 |
| 8 | Probabilidad | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Repasa [potencias y radicales](/blog/eso-matematicas-potencias-radicales/): extraer factores del radical es la operación que más se repite en todo el curso.
- **Ejercicio 2.** Si Ruffini se te atraganta, vuelve a [polinomios y factorización](/blog/eso-matematicas-polinomios-factorizacion/). Es el bloque con más efecto dominó del curso.
- **Ejercicio 3.** Practica [ecuaciones bicuadradas](/blog/ecuaciones-bicuadradas-4-eso-ejercicios/) hasta que deshacer el cambio sea automático.
- **Ejercicio 5.** Repasa [funciones cuadráticas y parábolas](/blog/funciones-cuadraticas-parabolas-4-eso-ejercicios/); el vértice y los cortes caen en todos los exámenes.
- **Ejercicio 7.** Vuelve a [geometría analítica y rectas](/blog/geometria-analitica-4-eso-rectas-ejercicios/).

## Siguiente paso

Si vas a cursar Bachillerato de Ciencias o de Tecnología, los ejercicios 2, 3 y 5 son los que marcan cómo irá el curso que viene. En [clases particulares de Matemáticas de ESO](/clases-particulares/matematicas-eso/) se parte de un modelo corregido como este para decidir qué cerrar antes de junio.
`;export{e as default};
