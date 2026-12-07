const e=`---
title: "Examen de Matemáticas II de 2º de Bachillerato: modelo resuelto"
seoTitle: "Examen Matemáticas II 2º Bachillerato resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Matemáticas II de 2º de Bachillerato resuelto: matrices, sistemas con parámetro, geometría del espacio, límites, optimización e integrales."
tag: "Bachillerato"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-bachillerato/"
relatedPosts: "derivadas-2-bachillerato-ejercicios-examen,matrices-determinantes-sistemas-ecuaciones-guia,bachillerato-matematicas-funciones-representacion"
image: "/favicon.svg"
---

Matemáticas II reparte sus puntos en tres bloques —álgebra, geometría y análisis— y los exámenes de la mayoría de los centros replican la estructura de la prueba de acceso. Un modelo global sirve para ver cuál de los tres está más flojo con tiempo de sobra para corregirlo.

> **Respuesta directa.** En Matemáticas II el bloque que más se descuida es la geometría del espacio, porque se estudia en el segundo trimestre y se olvida en el tercero. Es también el más rentable: sus ejercicios son muy sistemáticos y se recuperan con menos horas que análisis.

## Cómo usar este modelo

Hazlo en 90 minutos con calculadora científica. Justifica cada paso: en este curso un resultado correcto sin razonar casi nunca puntúa completo.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Dada $A=\\begin{pmatrix}1&2\\\\3&5\\end{pmatrix}$, calcula $A^{-1}$ y resuelve la ecuación matricial $AX=\\begin{pmatrix}1\\\\2\\end{pmatrix}$.

**Ejercicio 2 (1,5 puntos).** Discute el siguiente sistema según los valores del parámetro $m$ y resuélvelo cuando sea compatible indeterminado:

$$\\begin{cases}x+y+z=1\\\\ x+2y+3z=3\\\\ x+3y+mz=5\\end{cases}$$

**Ejercicio 3 (1,5 puntos).** Dada la recta $r:\\ \\dfrac{x-1}{2}=\\dfrac{y}{-1}=\\dfrac{z+1}{3}$ y el plano $\\pi:\\ x+y+z=2$, estudia su posición relativa, halla el punto de corte si existe y calcula la distancia del punto $P(1,0,-1)$ al plano $\\pi$.

**Ejercicio 4 (1,5 puntos).** Determina el valor de $k$ para que la función sea continua en $x=1$ y calcula el segundo límite:

$$f(x)=\\begin{cases}\\dfrac{x^2-1}{x-1}&\\text{si }x\\ne1\\\\[2mm] k&\\text{si }x=1\\end{cases}\\qquad\\qquad \\lim_{x\\to0}\\frac{e^{x}-1-x}{x^{2}}$$

**Ejercicio 5 (1,5 puntos).** Entre todos los rectángulos de perímetro 20 cm, halla el de área máxima. Justifica que es máximo.

**Ejercicio 6 (1,5 puntos).** Calcula:

$$a)\\ \\int_0^1 x\\,e^{x}\\,dx \\qquad b)\\ \\text{el área encerrada entre } y=x \\text{ y } y=x^2$$

**Ejercicio 7 (1 punto).** Sea $A$ una matriz cuadrada de orden 3 con $\\det(A)=3$. Calcula $\\det(2A)$, $\\det(A^{-1})$ y $\\det(A^{t})$, justificando cada propiedad utilizada.

---

## Soluciones paso a paso

### Ejercicio 1

$$\\det(A)=1\\cdot5-2\\cdot3=5-6=-1\\ne0,$$

luego $A$ es invertible. Para una matriz $2\\times2$:

$$A^{-1}=\\frac{1}{\\det(A)}\\begin{pmatrix}5&-2\\\\-3&1\\end{pmatrix}=-1\\cdot\\begin{pmatrix}5&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-5&2\\\\3&-1\\end{pmatrix}.$$

Comprobación: $A\\,A^{-1}=\\begin{pmatrix}1&2\\\\3&5\\end{pmatrix}\\begin{pmatrix}-5&2\\\\3&-1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$. Correcto.

**Ecuación matricial.** Como $AX=B$, multiplicamos **por la izquierda** por $A^{-1}$:

$$X=A^{-1}B=\\begin{pmatrix}-5&2\\\\3&-1\\end{pmatrix}\\begin{pmatrix}1\\\\2\\end{pmatrix}=\\begin{pmatrix}-5+4\\\\3-2\\end{pmatrix}=\\mathbf{\\begin{pmatrix}-1\\\\1\\end{pmatrix}}.$$

> El producto de matrices no es conmutativo: en $AX=B$ hay que multiplicar por la izquierda, y en $XA=B$ por la derecha. Equivocar el lado es el fallo más habitual de todo el bloque de álgebra.

### Ejercicio 2

La matriz de coeficientes es

$$M=\\begin{pmatrix}1&1&1\\\\1&2&3\\\\1&3&m\\end{pmatrix},\\qquad \\det(M)=(2m-9)-(m-3)+(3-2)=m-5.$$

**Si $m\\ne5$:** $\\det(M)\\ne0$, el rango de $M$ y el de la ampliada valen 3 y el sistema es **compatible determinado** (solución única).

**Si $m=5$:** el determinante se anula. Restando filas en la matriz ampliada:

$$F_2-F_1=(0,1,2\\mid 2),\\qquad F_3-F_2=(0,1,2\\mid 2).$$

Las dos filas resultantes son iguales, así que $\\mathrm{rg}(M)=\\mathrm{rg}(M^*)=2<3$: el sistema es **compatible indeterminado** con un grado de libertad.

**Resolución para $m=5$.** Tomamos $z=t$ como parámetro. De $y+2z=2$ se obtiene $y=2-2t$, y sustituyendo en la primera ecuación:

$$x+(2-2t)+t=1\\ \\Rightarrow\\ x=t-1.$$

$$\\mathbf{(x,y,z)=(t-1,\\ 2-2t,\\ t)},\\quad t\\in\\mathbb{R}.$$

### Ejercicio 3

Escribimos la recta en paramétricas: $x=1+2t$, $y=-t$, $z=-1+3t$.

**Posición relativa.** Sustituimos en el plano:

$$(1+2t)+(-t)+(-1+3t)=2\\ \\Rightarrow\\ 4t=2\\ \\Rightarrow\\ t=\\tfrac12.$$

Hay un único valor de $t$, luego la recta **corta al plano** en un punto. Sustituyendo:

$$P_{\\text{corte}}=\\left(2,\\ -\\tfrac12,\\ \\tfrac12\\right).$$

Comprobación alternativa: el vector director es $\\vec{v}=(2,-1,3)$ y el normal del plano $\\vec{n}=(1,1,1)$. Como $\\vec{v}\\cdot\\vec{n}=2-1+3=4\\ne0$, la recta no es paralela al plano.

**Distancia del punto $P(1,0,-1)$ al plano $x+y+z-2=0$:**

$$d=\\frac{|1+0-1-2|}{\\sqrt{1^2+1^2+1^2}}=\\frac{2}{\\sqrt3}=\\frac{2\\sqrt3}{3}\\approx\\mathbf{1{,}155}.$$

### Ejercicio 4

**Continuidad.** Para $x\\ne1$ simplificamos:

$$\\frac{x^2-1}{x-1}=\\frac{(x-1)(x+1)}{x-1}=x+1.$$

$$\\lim_{x\\to1}f(x)=1+1=2.$$

Para que $f$ sea continua en $x=1$ debe cumplirse $f(1)=\\lim_{x\\to1}f(x)$, es decir, $\\mathbf{k=2}$.

**Segundo límite.** Es una indeterminación $\\frac00$; aplicamos L'Hôpital dos veces:

$$\\lim_{x\\to0}\\frac{e^{x}-1-x}{x^{2}}=\\lim_{x\\to0}\\frac{e^{x}-1}{2x}=\\lim_{x\\to0}\\frac{e^{x}}{2}=\\mathbf{\\frac12}.$$

Hay que comprobar en cada paso que la indeterminación persiste antes de volver a derivar; tras la primera aplicación sigue siendo $\\frac00$, así que el segundo uso está justificado.

### Ejercicio 5

Sea $x$ la base del rectángulo. Del perímetro $2x+2y=20$ se obtiene $y=10-x$, con $0<x<10$. El área es:

$$A(x)=x(10-x)=10x-x^2.$$

$$A'(x)=10-2x=0\\ \\Rightarrow\\ x=5.$$

$$A''(x)=-2<0\\ \\Rightarrow\\ \\text{máximo}.$$

La solución es el **cuadrado de lado 5 cm**, con área máxima $\\mathbf{25\\ \\mathrm{cm^2}}$.

> En optimización la nota se reparte entre tres cosas: escribir la función a optimizar, reducirla a una sola variable con la condición del enunciado, y **justificar** que el punto crítico es máximo. Saltarse lo tercero cuesta puntos aunque el resultado sea correcto.

### Ejercicio 6

**a) Integración por partes** con $u=x$, $dv=e^{x}dx$, de donde $du=dx$ y $v=e^{x}$:

$$\\int_0^1 x\\,e^{x}\\,dx=\\Big[x\\,e^{x}\\Big]_0^1-\\int_0^1 e^{x}\\,dx=\\Big[x\\,e^{x}-e^{x}\\Big]_0^1.$$

$$=(e-e)-(0-1)=\\mathbf{1}.$$

**b) Área entre curvas.** Los puntos de corte salen de $x=x^2$, es decir, $x=0$ y $x=1$. En $(0,1)$ se cumple $x>x^2$, así que:

$$A=\\int_0^1\\big(x-x^2\\big)dx=\\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1=\\frac12-\\frac13=\\mathbf{\\frac16}.$$

### Ejercicio 7

- **$\\det(2A)$.** Multiplicar una matriz de orden $n$ por un escalar multiplica el determinante por $\\lambda^n$. Con $n=3$: $\\det(2A)=2^3\\cdot3=\\mathbf{24}$.
- **$\\det(A^{-1})$.** Como $A\\,A^{-1}=I$ y el determinante de un producto es el producto de los determinantes: $\\det(A^{-1})=\\dfrac{1}{\\det(A)}=\\mathbf{\\dfrac13}$.
- **$\\det(A^{t})$.** El determinante no cambia al trasponer: $\\det(A^{t})=\\mathbf{3}$.

> El primer apartado es el que más se falla: muchos responden 6, confundiendo multiplicar la matriz por 2 con multiplicar una sola fila por 2.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Matriz inversa y ecuación matricial | 1,5 |
| 2 | Discusión de sistemas con parámetro | 1,5 |
| 3 | Recta y plano en el espacio | 1,5 |
| 4 | Continuidad y límites | 1,5 |
| 5 | Optimización | 1,5 |
| 6 | Integrales y áreas | 1,5 |
| 7 | Propiedades de los determinantes | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicios 1, 2 y 7.** Vuelve a [matrices, determinantes y sistemas](/blog/matrices-determinantes-sistemas-ecuaciones-guia/). El teorema de Rouché-Frobenius se aprende discutiendo sistemas, no leyéndolo.
- **Ejercicio 3.** Repasa el esquema de posiciones relativas: casi todos los ejercicios de geometría salen del producto escalar entre el director de la recta y el normal del plano.
- **Ejercicio 4.** Repasa [límites e indeterminaciones](/blog/como-resolver-limites-indeterminaciones-ejercicios/) y [cuándo usar la regla de L'Hôpital](/blog/regla-lhopital-cuando-usarla-ejercicios/).
- **Ejercicio 5.** Vuelve a [derivadas y ejercicios de examen](/blog/derivadas-2-bachillerato-ejercicios-examen/).
- **Ejercicio 6.** Repasa [integración por partes](/blog/integracion-por-partes-formula-ejercicios-resueltos/) y el [teorema fundamental del cálculo](/blog/teorema-fundamental-calculo-ejemplos-ejercicios/).

## Siguiente paso

Si tienes la prueba de acceso este curso, lo útil ahora es saber en qué bloque pierdes puntos, no cuántos pierdes. En [clases particulares de Matemáticas de Bachillerato](/clases-particulares/matematicas-bachillerato/) el plan se construye sobre un modelo corregido y el calendario real de exámenes.
`;export{e as default};
