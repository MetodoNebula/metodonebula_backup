const a=`---
title: "Examen de Matemáticas CCSS I de 1º de Bachillerato: modelo resuelto"
seoTitle: "Examen Matemáticas CCSS I 1º Bachillerato resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Matemáticas Aplicadas a las CCSS I resuelto: interés compuesto, sistemas, inecuaciones, funciones, estadística y probabilidad."
tag: "Bachillerato"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-bachillerato/"
relatedPosts: "pau-matematicas-ccss-probabilidad-bayes,pau-ccss-programacion-lineal-problemas,bachillerato-matematicas-logaritmos-exponenciales-ecuaciones"
image: "/favicon.svg"
---

Matemáticas Aplicadas a las Ciencias Sociales I tiene fama de ser la opción fácil y no lo es: tiene menos abstracción, pero más enunciado. Casi todos los ejercicios empiezan por traducir un contexto económico o social a una ecuación, y ahí es donde se pierde la nota.

> **Respuesta directa.** En CCSS I los dos bloques que deciden el curso son la aritmética financiera y la probabilidad con tablas. No son difíciles, pero se estudian tarde y se evalúan con enunciados largos. Si los trabajas desde el primer trimestre, 2º de Bachillerato se vuelve mucho más llevadero.

## Cómo usar este modelo

Hazlo en 90 minutos con calculadora científica y la tabla de la distribución normal. Subraya en cada enunciado qué te dan y qué te piden antes de escribir nada.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Se invierten 5.000 € en un producto que ofrece un 4 % anual de interés compuesto. Calcula el capital acumulado al cabo de 3 años y los intereses generados. ¿Cuántos años harían falta para duplicar el capital inicial?

**Ejercicio 2 (1,5 puntos).** Una tienda vende dos artículos, A y B. Tres unidades de A y dos de B cuestan 31 €; dos unidades de A y cinco de B cuestan 39 €. Calcula el precio de cada artículo.

**Ejercicio 3 (1,5 puntos).** Representa la región determinada por las restricciones

$$x\\ge0,\\quad y\\ge0,\\quad x+y\\le100,\\quad 2x+y\\le120$$

y halla el máximo de la función $F(x,y)=5x+4y$ en dicha región.

**Ejercicio 4 (1,5 puntos).** Una población de bacterias sigue el modelo $N(t)=200\\,e^{0{,}3t}$, con $t$ en horas. Calcula la población al cabo de 5 horas y el tiempo necesario para alcanzar los 1.000 individuos.

**Ejercicio 5 (1,5 puntos).** El grupo A obtuvo una nota media de 6 con desviación típica 1,2; el grupo B, una media de 7,5 con desviación típica 1,8. Calcula el coeficiente de variación de cada grupo e indica cuál es más homogéneo.

**Ejercicio 6 (1,5 puntos).** De 200 estudiantes, 120 son mujeres. Aprueban 90 de las mujeres y 40 de los hombres. Calcula la probabilidad de aprobar sabiendo que se ha elegido una mujer, la probabilidad de que sea mujer sabiendo que ha aprobado, y determina si los sucesos *ser mujer* y *aprobar* son independientes.

**Ejercicio 7 (1 punto).** La estatura de una población sigue una distribución $N(170,8)$ cm. Calcula la probabilidad de que una persona mida más de 186 cm y la probabilidad de que mida entre 162 y 178 cm.

---

## Soluciones paso a paso

### Ejercicio 1

**Capital acumulado.** La fórmula del interés compuesto es $C_f=C_0(1+i)^t$:

$$C_f=5000\\cdot(1{,}04)^3=5000\\cdot1{,}124864=\\mathbf{5624{,}32\\ \\text{€}}.$$

**Intereses:** $5624{,}32-5000=\\mathbf{624{,}32\\ \\text{€}}$.

**Tiempo para duplicar.** Planteamos $10\\,000=5000\\cdot(1{,}04)^t$, es decir, $(1{,}04)^t=2$. Tomamos logaritmos:

$$t=\\frac{\\ln 2}{\\ln 1{,}04}=\\frac{0{,}6931}{0{,}03922}\\approx17{,}7\\ \\text{años}.$$

Harían falta **18 años completos** para que el capital se haya duplicado.

> Fíjate en que el capital inicial no interviene en el tiempo de duplicación: con un 4 % anual, duplicar tarda lo mismo con 5.000 € que con 50.000 €.

### Ejercicio 2

Llamamos $a$ y $b$ a los precios de A y B:

$$\\begin{cases}3a+2b=31\\\\ 2a+5b=39\\end{cases}$$

Multiplicamos la primera por 5 y la segunda por 2 para eliminar $b$:

$$\\begin{cases}15a+10b=155\\\\ 4a+10b=78\\end{cases}\\ \\Rightarrow\\ 11a=77\\ \\Rightarrow\\ a=7.$$

Sustituyendo: $3\\cdot7+2b=31\\Rightarrow b=5$.

El artículo A cuesta **7 €** y el B, **5 €**. Comprobación: $2\\cdot7+5\\cdot5=14+25=39$. Correcto.

### Ejercicio 3

**Vértices de la región.** Las restricciones $x\\ge0$ e $y\\ge0$ limitan al primer cuadrante. Los cortes de las otras dos rectas con los ejes son $(100,0)$ y $(0,100)$ para la primera, y $(60,0)$ y $(0,120)$ para la segunda.

El corte entre $x+y=100$ y $2x+y=120$ se obtiene restando:

$$x=20\\ \\Rightarrow\\ y=80.$$

Los vértices de la región factible son $(0,0)$, $(60,0)$, $(20,80)$ y $(0,100)$.

**Evaluamos $F$ en cada vértice:**

| Vértice | $F(x,y)=5x+4y$ |
|---|---|
| $(0,0)$ | 0 |
| $(60,0)$ | 300 |
| $(20,80)$ | **420** |
| $(0,100)$ | 400 |

El máximo es $\\mathbf{F=420}$, alcanzado en el punto $\\mathbf{(20,80)}$.

> El teorema fundamental de la programación lineal garantiza que el óptimo está en un vértice. No hay que probar puntos interiores: basta con calcular bien los vértices.

### Ejercicio 4

**Población a las 5 horas:**

$$N(5)=200\\,e^{0{,}3\\cdot5}=200\\,e^{1{,}5}=200\\cdot4{,}4817\\approx\\mathbf{896\\ \\text{bacterias}}.$$

**Tiempo para llegar a 1.000:**

$$1000=200\\,e^{0{,}3t}\\ \\Rightarrow\\ e^{0{,}3t}=5\\ \\Rightarrow\\ 0{,}3t=\\ln 5.$$

$$t=\\frac{1{,}6094}{0{,}3}\\approx\\mathbf{5{,}36\\ \\text{horas}}\\ (\\text{unas }5\\ \\mathrm h\\ 22\\ \\mathrm{min}).$$

### Ejercicio 5

El coeficiente de variación es $CV=\\dfrac{\\sigma}{\\bar{x}}$:

$$CV_A=\\frac{1{,}2}{6}=0{,}20=\\mathbf{20\\ \\%},\\qquad CV_B=\\frac{1{,}8}{7{,}5}=0{,}24=\\mathbf{24\\ \\%}.$$

El grupo **A es más homogéneo**, porque su dispersión relativa es menor.

> Comparar directamente las desviaciones típicas (1,2 frente a 1,8) llevaría a la misma conclusión aquí por casualidad, pero no es correcto en general: el coeficiente de variación es el que permite comparar conjuntos con medias distintas.

### Ejercicio 6

Organizamos los datos en una tabla de contingencia:

| | Aprueban | No aprueban | Total |
|---|---|---|---|
| Mujeres | 90 | 30 | 120 |
| Hombres | 40 | 40 | 80 |
| **Total** | **130** | **70** | **200** |

**Probabilidad de aprobar sabiendo que es mujer:**

$$P(A\\mid M)=\\frac{90}{120}=\\mathbf{0{,}75}.$$

**Probabilidad de que sea mujer sabiendo que ha aprobado:**

$$P(M\\mid A)=\\frac{90}{130}\\approx\\mathbf{0{,}692}.$$

**Independencia.** Serían independientes si $P(A\\mid M)=P(A)$:

$$P(A)=\\frac{130}{200}=0{,}65\\ne0{,}75=P(A\\mid M).$$

Los sucesos **no son independientes**: saber que la persona es mujer modifica la probabilidad de que haya aprobado.

### Ejercicio 7

Tipificamos con $Z=\\dfrac{X-\\mu}{\\sigma}$, donde $\\mu=170$ y $\\sigma=8$.

**Más de 186 cm:**

$$z=\\frac{186-170}{8}=2\\ \\Rightarrow\\ P(X>186)=P(Z>2)=1-0{,}9772=\\mathbf{0{,}0228}.$$

Es decir, un 2,28 % de la población.

**Entre 162 y 178 cm:**

$$z_1=\\frac{162-170}{8}=-1,\\qquad z_2=\\frac{178-170}{8}=1.$$

$$P(-1<Z<1)=0{,}8413-0{,}1587=\\mathbf{0{,}6826}.$$

Un 68,26 % de la población, que es el intervalo de una desviación típica alrededor de la media.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Aritmética financiera | 1,5 |
| 2 | Sistemas de ecuaciones aplicados | 1,5 |
| 3 | Inecuaciones y optimización lineal | 1,5 |
| 4 | Modelo exponencial y logaritmos | 1,5 |
| 5 | Dispersión y coeficiente de variación | 1,5 |
| 6 | Probabilidad condicionada | 1,5 |
| 7 | Distribución normal | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicios 1 y 4.** Repasa [logaritmos y ecuaciones exponenciales](/blog/bachillerato-matematicas-logaritmos-exponenciales-ecuaciones/): despejar el exponente es la operación central de los dos.
- **Ejercicio 3.** Vuelve a [problemas de programación lineal](/blog/pau-ccss-programacion-lineal-problemas/); en 2º de Bachillerato este bloque vale un ejercicio completo de la prueba de acceso.
- **Ejercicio 6.** Repasa [probabilidad condicionada y Bayes](/blog/pau-matematicas-ccss-probabilidad-bayes/) y acostúmbrate a dibujar la tabla de contingencia incluso cuando el enunciado no la pida.
- **Ejercicio 7.** Practica tipificación hasta que pasar de $X$ a $Z$ sea automático: es el paso que falla, no la lectura de la tabla.

## Siguiente paso

Los ejercicios 3, 6 y 7 son, casi literalmente, tres de los ejercicios de la prueba de acceso de CCSS II. Trabajarlos bien en 1º ahorra medio curso en 2º. En [clases particulares de Matemáticas de Bachillerato](/clases-particulares/matematicas-bachillerato/) el plan se construye sobre un modelo corregido y el calendario real de evaluaciones.
`;export{a as default};
