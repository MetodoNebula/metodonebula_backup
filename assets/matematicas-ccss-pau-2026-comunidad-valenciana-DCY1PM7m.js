const e=`---
title: Matemáticas Aplicadas a las CCSS II · PAU 2026 · Comunidad Valenciana — examen resuelto
seoTitle: PAU Matemáticas Aplicadas a las CCSS II Comunidad Valenciana 2026 resuelta
date: 2026-06-01
updated: 2026-11-05
description: Examen resuelto de Matemáticas Aplicadas a las Ciencias Sociales II de Comunidad Valenciana 2026, con procedimientos completos.
tag: Matemáticas CCSS PAU
category: Selectividad
relatedService: "/preparacion-examenes/matematicas-aplicadas-ccss-selectividad/"
relatedPosts: "pau-ccss-programacion-lineal-problemas,pau-ccss-inferencia-intervalos-confianza,pau-matematicas-ccss-probabilidad-bayes,pau-ccss-derivadas-optimizacion-economia"
image: "/favicon.svg"
---

> **Sobre este modelo.** Los enunciados están elaborados en el formato, el nivel y los bloques de la prueba oficial de Matemáticas Aplicadas a las Ciencias Sociales II de la Comunitat Valenciana (2026), pero no son una transcripción literal de ese examen. Los enunciados originales y sus criterios de corrección los publica la administración de tu comunidad y la universidad coordinadora: aquí tienes [cómo localizar tu modelo oficial](/blog/pau-ebau-evau-selectividad-modelo-oficial/).

## Ejercicio 1

### Enunciado

Se prepara una mezcla con dos fertilizantes: NutriMax ($x$ litros, $5$ €/L) y BioGrow ($y$ litros, $4$ €/L). La mezcla debe cumplir tres requisitos nutricionales mínimos, que se traducen en las restricciones $2x+y\\ge8$, $x+y\\ge6$ y $x+2y\\ge10$ (además de $x,y\\ge0$).

**(a)** Escriba la función objetivo y las restricciones, y determine la región factible y la combinación de coste mínimo.

**(b)** Calcule el coste mínimo.

### Solución

**(a)** Con $x$ = litros de NutriMax e $y$ = litros de BioGrow, se minimiza el coste
$$f(x,y)=5x+4y$$
sujeto a
$$\\begin{cases}2x+y\\ge8\\\\ x+y\\ge6\\\\ x+2y\\ge10\\\\ x,y\\ge0.\\end{cases}$$
La región factible es **no acotada**, con vértices $A(0,8)$, $B(2,4)$ (intersección de $x+y=6$ y $x+2y=10$, que también cumple $2x+y=8$) y $C(10,0)$. Evaluamos el coste:
$$f(A)=5\\cdot0+4\\cdot8=32,\\quad f(B)=5\\cdot2+4\\cdot4=26,\\quad f(C)=5\\cdot10=50.$$
Al ser un problema de **mínimo** sobre región no acotada (con gradiente positivo), el óptimo está en un vértice: el coste mínimo se alcanza en $B(2,4)$, es decir, **$2$ litros de NutriMax y $4$ litros de BioGrow**.

**(b)** El coste mínimo es
$$f(2,4)=5\\cdot2+4\\cdot4=10+16=26\\ \\text{€}.$$

**Error típico.** Con una región **no acotada** y un problema de mínimo, mucha gente da por bueno el primer vértice que calcula sin evaluar los tres. Y al revés: en una región no acotada un problema de **máximo** con estas restricciones no tendría solución finita, y decirlo es parte de la respuesta cuando el enunciado lo pide.

## Ejercicio 2

### Enunciado

Dadas las matrices
$$A=\\begin{pmatrix}1&2\\\\1&3\\end{pmatrix},\\qquad B=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix},\\qquad C=\\begin{pmatrix}4&2\\\\5&3\\end{pmatrix}.$$

**(a)** (1 punto) Compruebe que $A$ tiene inversa y calcúlela.

**(b)** (1,5 puntos) Resuelva la ecuación matricial $AX+B=C$.

### Solución

**(a)** $\\det(A)=1\\cdot3-2\\cdot1=1\\neq0$, por lo que $A$ es invertible. Con la matriz adjunta transpuesta,
$$A^{-1}=\\frac{1}{\\det(A)}\\begin{pmatrix}3&-2\\\\-1&1\\end{pmatrix}=\\begin{pmatrix}3&-2\\\\-1&1\\end{pmatrix}.$$

**(b)** Se despeja **sin dividir matrices**, multiplicando por la izquierda:
$$AX=C-B=\\begin{pmatrix}3&2\\\\5&2\\end{pmatrix}\\;\\Longrightarrow\\;X=A^{-1}(C-B).$$
$$X=\\begin{pmatrix}3&-2\\\\-1&1\\end{pmatrix}\\begin{pmatrix}3&2\\\\5&2\\end{pmatrix}=\\begin{pmatrix}-1&2\\\\2&0\\end{pmatrix}.$$

**Comprobación.** $AX=\\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}\\begin{pmatrix}-1&2\\\\2&0\\end{pmatrix}=\\begin{pmatrix}3&2\\\\5&2\\end{pmatrix}=C-B$. Correcto.

**Error típico.** Multiplicar por $A^{-1}$ por el lado equivocado. El producto de matrices no es conmutativo: de $AX=D$ se obtiene $X=A^{-1}D$, nunca $X=DA^{-1}$. Es el fallo que más apartados anula en este bloque.

## Ejercicio 3

### Enunciado

El coste total de producir $x$ miles de unidades de un artículo, en miles de euros, viene dado por
$$C(x)=x^3-6x^2+15x,\\qquad x>0.$$

**(a)** (1 punto) Obtenga la función de coste medio y determine el nivel de producción que lo minimiza.

**(b)** (1 punto) Calcule el coste marginal en ese nivel y compárelo con el coste medio.

**(c)** (0,5 puntos) Indique en qué intervalo decrece el coste medio.

### Solución

**(a)** El coste medio es el coste total por unidad producida:
$$\\bar{C}(x)=\\frac{C(x)}{x}=x^2-6x+15.$$
$$\\bar{C}'(x)=2x-6=0\\;\\Longrightarrow\\;x=3.$$
Como $\\bar{C}''(x)=2>0$ para todo $x$, el punto es un **mínimo**. El coste medio mínimo es $\\bar{C}(3)=9-18+15=6$ miles de euros por millar de unidades.

**(b)** El coste marginal es la derivada del coste total:
$$C'(x)=3x^2-12x+15,\\qquad C'(3)=27-36+15=6.$$
Coinciden: $C'(3)=\\bar{C}(3)=6$.

**Interpretación, que es lo que puntúa.** No es casualidad. En el nivel que minimiza el coste medio, el coste marginal siempre iguala al coste medio: mientras producir una unidad más cueste menos que la media, la media baja; cuando cuesta más, la media sube. El cruce es exactamente el mínimo.

**(c)** $\\bar{C}'(x)=2x-6<0$ si $x<3$. El coste medio decrece en $(0,3)$ y crece en $(3,+\\infty)$.

## Ejercicio 4

### Enunciado

El ingreso marginal de una empresa, en miles de euros por millar de unidades vendidas, es
$$I'(x)=20-2x,\\qquad x\\ge0.$$

**(a)** (1 punto) Calcule el ingreso total obtenido con las primeras 6 unidades (en millares).

**(b)** (1 punto) Determine el nivel de ventas a partir del cual el ingreso total deja de aumentar.

**(c)** (0,5 puntos) Calcule el ingreso total máximo.

### Solución

**(a)** El ingreso total acumulado es la integral del ingreso marginal:
$$I(6)=\\int_0^{6}(20-2x)\\,dx=\\left[20x-x^2\\right]_0^{6}=120-36=84\\ \\text{miles de euros}.$$

**(b)** El ingreso total deja de crecer cuando su derivada se anula:
$$I'(x)=20-2x=0\\;\\Longrightarrow\\;x=10.$$
Para $x>10$ el ingreso marginal es negativo, así que vender más reduce el ingreso total.

**(c)** $$I(10)=\\int_0^{10}(20-2x)\\,dx=\\left[20x-x^2\\right]_0^{10}=200-100=100\\ \\text{miles de euros}.$$

**Error típico.** Confundir ingreso marginal con ingreso total y dar $I'(6)=8$ como respuesta del apartado (a). El marginal es la **velocidad** de ingreso; el total es el área bajo esa curva. Leer mal esa distinción cuesta el ejercicio completo.

## Ejercicio 5

### Enunciado

**(a)** (1 punto) Una fábrica recibe el 60 % de sus piezas del proveedor A y el 40 % del proveedor B. El 3 % de las piezas de A son defectuosas y el 5 % de las de B también. Se toma una pieza al azar. Calcule la probabilidad de que sea defectuosa y, si lo es, la probabilidad de que proceda de A.

**(b)** (1 punto) El peso de las piezas sigue una distribución normal con desviación típica $\\sigma=2$ gramos. En una muestra de 100 piezas la media es de 8,4 gramos. Obtenga un intervalo de confianza al 95 % para la media poblacional.

**(c)** (0,5 puntos) ¿Qué tamaño de muestra haría falta para que la amplitud del intervalo no superase 0,5 gramos, con el mismo nivel de confianza?

### Solución

**(a)** Por el teorema de la probabilidad total:
$$P(D)=P(A)P(D|A)+P(B)P(D|B)=0{,}60\\cdot0{,}03+0{,}40\\cdot0{,}05=0{,}018+0{,}020=0{,}038.$$
Por el teorema de Bayes:
$$P(A|D)=\\frac{P(A)P(D|A)}{P(D)}=\\frac{0{,}018}{0{,}038}=0{,}4737.$$
Es decir, un 47,4 %. **Conviene comentar el resultado:** A aporta más piezas pero falla menos, y por eso su probabilidad a posteriori baja del 60 % al 47,4 %.

**(b)** Con $\\sigma$ conocida y $n=100$, el error máximo al 95 % ($z_{\\alpha/2}=1{,}96$) es
$$E=1{,}96\\cdot\\frac{2}{\\sqrt{100}}=1{,}96\\cdot0{,}2=0{,}392.$$
$$IC_{95\\%}=(8{,}4-0{,}392,\\;8{,}4+0{,}392)=(8{,}008;\\;8{,}792).$$

**La interpretación es parte del apartado:** con una confianza del 95 %, la media poblacional del peso está entre 8,008 y 8,792 gramos. No significa que haya un 95 % de probabilidad de que la media esté ahí: el nivel se refiere al procedimiento, no a este intervalo concreto.

**(c)** Amplitud $\\le0{,}5$ equivale a error $E\\le0{,}25$:
$$n\\ge\\left(\\frac{1{,}96\\cdot2}{0{,}25}\\right)^2=245{,}86\\;\\Longrightarrow\\;n=246.$$
Se redondea **siempre hacia arriba**: con 245 piezas la amplitud se pasaría del límite.

## Cómo se reparten los puntos

| Ejercicio | Bloque | Puntos |
| --- | --- | --- |
| 1 | Programación lineal | 2,5 |
| 2 | Matrices y ecuación matricial | 2,5 |
| 3 | Derivadas y coste medio | 2,5 |
| 4 | Integral e ingreso acumulado | 2,5 |
| 5 | Probabilidad e inferencia | 2,5 |

En esta asignatura el procedimiento pesa más que el resultado: la discusión de los vértices, la justificación del mínimo con la segunda derivada y la interpretación del intervalo de confianza puntúan por separado del número final. Un resultado correcto sin esas frases se queda a la mitad del apartado, y es el motivo más común de notas más bajas de lo esperado.

Para preparar esta asignatura con los modelos de tu comunidad, puedes ver la [preparación de Matemáticas Aplicadas a las CCSS](/preparacion-examenes/matematicas-aplicadas-ccss-selectividad/). Los dos bloques propios de la materia los tienes ampliados en [programación lineal](/blog/pau-ccss-programacion-lineal-problemas/) y en [inferencia e intervalos de confianza](/blog/pau-ccss-inferencia-intervalos-confianza/).
`;export{e as default};
