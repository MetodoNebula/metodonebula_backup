const a=`---
title: "Examen de Álgebra Lineal resuelto: modelo de primer curso"
seoTitle: "Examen de Álgebra Lineal resuelto paso a paso"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Álgebra Lineal resuelto: sistemas con parámetro, determinantes, diagonalización, núcleo e imagen, subespacios y Gram-Schmidt."
tag: "Universidad"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/algebra-lineal-universidad/"
relatedPosts: "examen-metodos-numericos-resuelto-universidad,algebra-lineal-nucleo-imagen-rango-ejercicios,diagonalizacion-matrices-autovalores-autovectores-ejercicios,matrices-determinantes-sistemas-ecuaciones-guia"
image: "/favicon.svg"
---

Álgebra Lineal tiene fama de asignatura fácil hasta el primer parcial. Lo que la complica no es el cálculo: es que casi todos los apartados piden una conclusión escrita —el sistema es compatible indeterminado, la matriz es diagonalizable, estos vectores forman base— y esa conclusión es la que puntúa. Este modelo recorre los bloques que entran en prácticamente cualquier examen de primer curso.

> **Respuesta directa.** El ejercicio que más nota reparte y más se falla es el sistema con parámetro. No por el cálculo del determinante, sino porque hay que discutir **todos** los casos, incluidos aquellos en los que el determinante se anula. Un ejercicio que solo resuelve el caso general rara vez pasa de la mitad de la puntuación.

## Cómo usar este modelo

Hazlo en dos horas, sin apuntes. Escribe las conclusiones con palabras, no solo con símbolos: en esta asignatura la frase «el sistema es compatible determinado» vale puntos y su ausencia los resta.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Discute y resuelve, según los valores del parámetro $a$, el sistema:

$$\\begin{cases} ax+y+z=1 \\\\ x+ay+z=1 \\\\ x+y+az=1 \\end{cases}$$

**Ejercicio 2 (1,5 puntos).** Calcula el determinante de $A$ y, si existe, su inversa:

$$A=\\begin{pmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{pmatrix}$$

**Ejercicio 3 (1,5 puntos).** Dada la aplicación lineal $f:\\mathbb{R}^4\\to\\mathbb{R}^3$ de matriz

$$M=\\begin{pmatrix}1&2&0&1\\\\2&4&1&3\\\\1&2&1&2\\end{pmatrix},$$

halla una base del núcleo, una base de la imagen y comprueba el teorema de las dimensiones.

**Ejercicio 4 (1,5 puntos).** Diagonaliza $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ y calcula $A^3$ usando la diagonalización.

**Ejercicio 5 (1,5 puntos).** Sean $U=\\langle(1,0,1,0),(0,1,0,1)\\rangle$ y $W=\\langle(1,1,1,1),(1,0,0,1)\\rangle$ subespacios de $\\mathbb{R}^4$. Halla la dimensión y una base de $U+W$ y de $U\\cap W$.

**Ejercicio 6 (1,5 puntos).** Aplica el método de Gram-Schmidt a la base $\\{(1,1,0),(1,0,1),(0,1,1)\\}$ de $\\mathbb{R}^3$ y obtén una base ortogonal.

**Ejercicio 7 (1 punto).** Demuestra que si $\\lambda$ es un autovalor de la matriz $A$, entonces $\\lambda^2$ es un autovalor de $A^2$.

---

## Soluciones paso a paso

### Ejercicio 1

Calculamos el determinante de la matriz de coeficientes. Sumando las filas segunda y tercera a la primera y sacando factor común:

$$\\det A=(a+2)(a-1)^2.$$

**Caso general: $a\\neq1$ y $a\\neq-2$.** El determinante no se anula, el rango es 3 y el sistema es **compatible determinado**. Por simetría, la solución cumple $x=y=z$, y sustituyendo en cualquier ecuación:

$$(a+2)x=1\\ \\Rightarrow\\ x=y=z=\\frac{1}{a+2}.$$

**Caso $a=1$.** Las tres ecuaciones se reducen a $x+y+z=1$. El rango de la matriz de coeficientes y el de la ampliada valen 1, así que el sistema es **compatible indeterminado** con dos grados de libertad:

$$(x,y,z)=(1-\\mu-\\nu,\\ \\mu,\\ \\nu),\\qquad \\mu,\\nu\\in\\mathbb{R}.$$

**Caso $a=-2$.** Sumando las tres ecuaciones se obtiene $0=3$, que es imposible. El sistema es **incompatible**.

> Discutir significa cerrar los tres casos con su nombre. Resolver solo el caso general y escribir «para los demás valores habría que estudiarlo» no puntúa.

### Ejercicio 2

Desarrollando por la primera fila:

$$\\det A = 1\\,(1\\cdot0-4\\cdot6) - 2\\,(0\\cdot0-4\\cdot5) + 3\\,(0\\cdot6-1\\cdot5) = -24+40-15=\\mathbf{1}.$$

Como $\\det A\\neq0$, la matriz es invertible. Calculando la matriz adjunta y trasponiendo:

$$A^{-1}=\\begin{pmatrix}-24&18&5\\\\20&-15&-4\\\\-5&4&1\\end{pmatrix}.$$

Comprobación de la primera fila de $A\\cdot A^{-1}$:

$$1(-24)+2(20)+3(-5)=1,\\qquad 1(18)+2(-15)+3(4)=0,\\qquad 1(5)+2(-4)+3(1)=0.$$

> Multiplicar una fila por una columna lleva veinte segundos y detecta casi cualquier error de signo en los adjuntos. Es la comprobación con mejor relación entre coste y puntos de toda la asignatura.

### Ejercicio 3

Escalonamos $M$ restando a la segunda fila el doble de la primera y a la tercera la primera:

$$\\begin{pmatrix}1&2&0&1\\\\0&0&1&1\\\\0&0&1&1\\end{pmatrix}\\ \\longrightarrow\\ \\begin{pmatrix}1&2&0&1\\\\0&0&1&1\\\\0&0&0&0\\end{pmatrix}.$$

El **rango es 2**, luego $\\dim(\\operatorname{Im} f)=2$. Una base de la imagen la forman las columnas correspondientes a los pivotes, la primera y la tercera:

$$\\{(1,2,1),\\ (0,1,1)\\}.$$

Para el núcleo resolvemos $Mx=0$, que equivale a $x_1+2x_2+x_4=0$ y $x_3+x_4=0$. Las variables libres son $x_2$ y $x_4$:

- $x_2=1,\\ x_4=0$ → $(-2,1,0,0)$.
- $x_2=0,\\ x_4=1$ → $(-1,0,-1,1)$.

Base del núcleo: $\\{(-2,1,0,0),\\ (-1,0,-1,1)\\}$, de dimensión 2.

**Teorema de las dimensiones:** $\\dim\\ker f+\\dim\\operatorname{Im} f=2+2=4=\\dim\\mathbb{R}^4$. Correcto.

### Ejercicio 4

Polinomio característico:

$$\\det(A-\\lambda I)=\\begin{vmatrix}2-\\lambda&1\\\\1&2-\\lambda\\end{vmatrix}=(2-\\lambda)^2-1=\\lambda^2-4\\lambda+3.$$

Autovalores: $\\lambda_1=3$ y $\\lambda_2=1$. Al ser distintos, la matriz es **diagonalizable**.

- Para $\\lambda=3$: $(A-3I)v=0$ da $-v_1+v_2=0$, luego $v=(1,1)$.
- Para $\\lambda=1$: $(A-I)v=0$ da $v_1+v_2=0$, luego $v=(1,-1)$.

$$P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix},\\qquad D=\\begin{pmatrix}3&0\\\\0&1\\end{pmatrix},\\qquad A=PDP^{-1}.$$

Para la potencia, $A^3=PD^3P^{-1}$ con $D^3=\\operatorname{diag}(27,1)$ y $P^{-1}=\\tfrac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$:

$$A^3=\\frac12\\begin{pmatrix}28&26\\\\26&28\\end{pmatrix}=\\begin{pmatrix}14&13\\\\13&14\\end{pmatrix}.$$

Comprobación directa: $A^2=\\begin{pmatrix}5&4\\\\4&5\\end{pmatrix}$ y $A^2\\cdot A=\\begin{pmatrix}14&13\\\\13&14\\end{pmatrix}$.

### Ejercicio 5

Observamos que $(1,1,1,1)=(1,0,1,0)+(0,1,0,1)$, así que ese vector ya pertenece a $U$.

En cambio $(1,0,0,1)$ no está en $U$: si $a(1,0,1,0)+b(0,1,0,1)=(a,b,a,b)$, haría falta $a=1$ y $a=0$ a la vez.

Por tanto:

$$U+W=\\langle(1,0,1,0),(0,1,0,1),(1,0,0,1)\\rangle,\\qquad \\dim(U+W)=3.$$

Por la fórmula de las dimensiones:

$$\\dim(U\\cap W)=\\dim U+\\dim W-\\dim(U+W)=2+2-3=1,$$

y como $(1,1,1,1)$ está en ambos subespacios, $U\\cap W=\\langle(1,1,1,1)\\rangle$.

> La fórmula de Grassmann ahorra el cálculo directo de la intersección, que es largo y propenso a errores. Basta encontrar un vector común y comprobar que la dimensión cuadra.

### Ejercicio 6

$$u_1=(1,1,0).$$

$$u_2=(1,0,1)-\\frac{(1,0,1)\\cdot u_1}{\\|u_1\\|^2}\\,u_1=(1,0,1)-\\frac12(1,1,0)=\\left(\\tfrac12,-\\tfrac12,1\\right).$$

Para el tercero, con $\\|u_2\\|^2=\\tfrac32$, $(0,1,1)\\cdot u_1=1$ y $(0,1,1)\\cdot u_2=\\tfrac12$:

$$u_3=(0,1,1)-\\frac12(1,1,0)-\\frac13\\left(\\tfrac12,-\\tfrac12,1\\right)=\\left(-\\tfrac23,\\tfrac23,\\tfrac23\\right).$$

Comprobación: $u_3\\cdot u_1=-\\tfrac23+\\tfrac23=0$ y $u_3\\cdot u_2=-\\tfrac13-\\tfrac13+\\tfrac23=0$. La base ortogonal es $\\{u_1,u_2,u_3\\}$.

### Ejercicio 7

Sea $\\lambda$ autovalor de $A$ con autovector asociado $v\\neq 0$, de modo que $Av=\\lambda v$. Entonces:

$$A^2v=A(Av)=A(\\lambda v)=\\lambda\\,(Av)=\\lambda\\,(\\lambda v)=\\lambda^2 v.$$

Como $v\\neq0$, la igualdad $A^2v=\\lambda^2v$ prueba que $\\lambda^2$ es autovalor de $A^2$, con el mismo autovector. $\\blacksquare$

> La condición $v\\neq 0$ no es un detalle: sin ella la demostración no prueba nada, porque $A^2\\cdot 0=\\lambda^2\\cdot 0$ se cumple siempre. Escribirla es lo que separa una demostración correcta de una que se queda a medias.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Discusión de sistemas con parámetro | 1,5 |
| 2 | Determinante y matriz inversa | 1,5 |
| 3 | Núcleo, imagen y teorema de las dimensiones | 1,5 |
| 4 | Diagonalización y potencias | 1,5 |
| 5 | Suma e intersección de subespacios | 1,5 |
| 6 | Ortogonalización de Gram-Schmidt | 1,5 |
| 7 | Demostración sobre autovalores | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Repasa [matrices, determinantes y sistemas](/blog/matrices-determinantes-sistemas-ecuaciones-guia/) y practica discusiones completas, con los tres casos escritos.
- **Ejercicio 3.** Vuelve a [núcleo, imagen y rango](/blog/algebra-lineal-nucleo-imagen-rango-ejercicios/): el escalonamiento da las tres respuestas de una vez.
- **Ejercicio 4.** Repasa [diagonalización, autovalores y autovectores](/blog/diagonalizacion-matrices-autovalores-autovectores-ejercicios/).
- **Ejercicio 6.** Si Gram-Schmidt se te hace largo, practica primero en $\\mathbb{R}^2$ hasta que la fórmula de la proyección salga sin mirarla.
- **Ejercicio 7.** Si no sabes por dónde empezar una demostración, vuelve a [qué estudiar primero en Álgebra Lineal](/blog/algebra-lineal-universidad-que-estudiar-primero-errores/).

## Siguiente paso

Si fallaste en los ejercicios 1, 3 y 5, el problema no es el cálculo: es el lenguaje de los subespacios y del rango, que es lo que sostiene toda la asignatura. En [clases particulares de Álgebra Lineal](/clases-particulares/algebra-lineal-universidad/) se parte de un examen corregido como este para decidir qué cerrar antes del siguiente parcial.
`;export{a as default};
