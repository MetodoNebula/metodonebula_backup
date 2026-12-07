const e=`---
title: "Examen de Matemática Discreta resuelto paso a paso"
seoTitle: "Examen de Matemática Discreta resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Matemática Discreta resuelto: lógica, contrarrecíproco, inducción, combinatoria, relaciones de equivalencia, grafos y aritmética modular."
tag: "Universidad"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/matematica-discreta-universidad/"
relatedPosts: "examen-estructuras-datos-algoritmos-resuelto,probabilidad-condicionada-bayes-problemas-resueltos,algebra-lineal-nucleo-imagen-rango-ejercicios,como-estudiar-matematicas-sin-memorizar"
image: "/favicon.svg"
---

Matemática Discreta es la primera asignatura de la carrera en la que la nota depende de lo que escribes, no de lo que calculas. Un resultado correcto sin justificación puntúa poco; una justificación completa con un desliz aritmético puntúa casi todo. Este modelo recorre los siete bloques que entran en prácticamente cualquier examen de la asignatura.

> **Respuesta directa.** En una demostración por inducción hay cuatro partes que el corrector busca de forma explícita: el caso base comprobado con números, el enunciado de la hipótesis de inducción, el desarrollo del paso $n\\to n+1$ usando esa hipótesis, y la conclusión. Faltando cualquiera de las cuatro, el ejercicio se queda a medias aunque el álgebra sea perfecta.

## Cómo usar este modelo

Hazlo en dos horas, escribiendo con frases completas. Cuando termines, repasa cada demostración preguntándote: ¿he dicho dónde uso la hipótesis? Es el punto que más se penaliza y el más fácil de corregir.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Demuestra, mediante tabla de verdad, la equivalencia $\\neg(p\\rightarrow q)\\equiv p\\wedge\\neg q$. Escribe después la negación del enunciado «todo número par mayor que 2 es suma de dos primos».

**Ejercicio 2 (1,5 puntos).** Demuestra por contrarrecíproco que, si $n^2$ es par, entonces $n$ es par.

**Ejercicio 3 (1,5 puntos).** Demuestra por inducción que, para todo $n\\ge1$:

$$\\sum_{i=1}^{n} i^2=\\frac{n(n+1)(2n+1)}{6}.$$

**Ejercicio 4 (1,5 puntos).** Responde justificando:

$$a)\\ \\text{Cadenas de 8 bits con exactamente tres unos.}$$
$$b)\\ \\text{Cadenas de 8 bits con al menos un uno.}$$
$$c)\\ \\text{Formas de sentar a 5 personas en fila si dos concretas van juntas.}$$

**Ejercicio 5 (1,5 puntos).** En $\\mathbb{Z}$ se define $a\\,R\\,b \\iff a\\equiv b \\pmod 5$. Demuestra que $R$ es una relación de equivalencia y describe el conjunto cociente.

**Ejercicio 6 (1,5 puntos).** Demuestra que en todo grafo la suma de los grados de los vértices es el doble del número de aristas. Deduce si existe un grafo con 5 vértices, todos de grado 3.

**Ejercicio 7 (1 punto).** Calcula el inverso de 7 módulo 26 usando el algoritmo de Euclides extendido.

---

## Soluciones paso a paso

### Ejercicio 1

| $p$ | $q$ | $p\\rightarrow q$ | $\\neg(p\\rightarrow q)$ | $\\neg q$ | $p\\wedge\\neg q$ |
|---|---|---|---|---|---|
| V | V | V | F | F | F |
| V | F | F | **V** | V | **V** |
| F | V | V | F | F | F |
| F | F | V | F | V | F |

Las columnas cuarta y sexta coinciden fila a fila, luego las dos fórmulas son **lógicamente equivalentes**.

**Negación del enunciado.** El original es $\\forall n\\,\\big((n\\text{ par}\\wedge n>2)\\rightarrow \\exists p,q \\text{ primos}: n=p+q\\big)$. Al negar, el cuantificador universal pasa a existencial y la implicación se convierte en conjunción:

> Existe un número par mayor que 2 que **no** es suma de dos primos.

> Negar una implicación no da otra implicación: da una conjunción. Es el error más repetido del bloque de lógica y aparece en casi todos los exámenes.

### Ejercicio 2

El enunciado directo es «si $n^2$ es par, entonces $n$ es par». Su contrarrecíproco es «si $n$ es impar, entonces $n^2$ es impar», y ambos son lógicamente equivalentes, así que basta demostrar el segundo.

Supongamos que $n$ es impar. Entonces existe $k\\in\\mathbb{Z}$ tal que $n=2k+1$. Elevando al cuadrado:

$$n^2=(2k+1)^2=4k^2+4k+1=2\\,(2k^2+2k)+1.$$

Como $2k^2+2k$ es un entero, $n^2$ tiene la forma $2m+1$ y por tanto es impar.

Hemos demostrado el contrarrecíproco, luego el enunciado original es cierto. $\\blacksquare$

> El contrarrecíproco se usa cuando la hipótesis directa da poca información con la que trabajar. «$n^2$ es par» apenas permite escribir nada; «$n$ es impar» permite escribir $n=2k+1$ de inmediato. Esa es la señal para cambiar de técnica.

### Ejercicio 3

**Caso base ($n=1$).** El miembro izquierdo vale $1^2=1$ y el derecho $\\dfrac{1\\cdot2\\cdot3}{6}=1$. Se cumple.

**Hipótesis de inducción.** Supongamos que la fórmula es cierta para un $n\\ge1$ arbitrario, es decir:

$$\\sum_{i=1}^{n} i^2=\\frac{n(n+1)(2n+1)}{6}.$$

**Paso inductivo.** Veamos que entonces se cumple para $n+1$:

$$\\sum_{i=1}^{n+1} i^2=\\underbrace{\\sum_{i=1}^{n} i^2}_{\\text{hipótesis}}+(n+1)^2=\\frac{n(n+1)(2n+1)}{6}+(n+1)^2.$$

Sacando factor común $\\dfrac{n+1}{6}$:

$$=\\frac{n+1}{6}\\Big(n(2n+1)+6(n+1)\\Big)=\\frac{n+1}{6}\\left(2n^2+7n+6\\right)=\\frac{(n+1)(n+2)(2n+3)}{6},$$

que es exactamente la fórmula para $n+1$, puesto que $2(n+1)+1=2n+3$.

**Conclusión.** Por el principio de inducción, la igualdad se cumple para todo $n\\ge1$. $\\blacksquare$

### Ejercicio 4

**a)** Elegir qué tres de las ocho posiciones llevan un uno, sin que importe el orden:

$$\\binom{8}{3}=\\mathbf{56}.$$

**b)** Por el suceso contrario: hay $2^8=256$ cadenas en total y solo una sin ningún uno.

$$256-1=\\mathbf{255}.$$

**c)** Tratamos a las dos personas que van juntas como un único bloque: quedan 4 elementos que ordenar, y dentro del bloque las dos personas pueden intercambiarse.

$$4!\\cdot2=24\\cdot2=\\mathbf{48}.$$

> Las dos preguntas que resuelven casi toda la combinatoria son: ¿importa el orden? y ¿se puede repetir? Escribir la respuesta a ambas antes de elegir fórmula evita la mitad de los errores.

### Ejercicio 5

**Reflexiva.** Para todo $a$, $a-a=0=5\\cdot0$, luego $a\\equiv a \\pmod 5$.

**Simétrica.** Si $a\\equiv b$, existe $k$ con $a-b=5k$. Entonces $b-a=5(-k)$, luego $b\\equiv a$.

**Transitiva.** Si $a-b=5k$ y $b-c=5m$, sumando: $a-c=5(k+m)$, luego $a\\equiv c$.

Al cumplir las tres propiedades, $R$ **es una relación de equivalencia**.

**Conjunto cociente.** La clase de $a$ es $[a]=\\{a+5k: k\\in\\mathbb{Z}\\}$. Como todo entero deja al dividir entre 5 un resto en $\\{0,1,2,3,4\\}$, hay exactamente cinco clases:

$$\\mathbb{Z}/5\\mathbb{Z}=\\{[0],[1],[2],[3],[4]\\}.$$

Las clases son disjuntas dos a dos y su unión es $\\mathbb{Z}$: forman una partición, que es justo lo que garantiza toda relación de equivalencia.

### Ejercicio 6

**Demostración (lema del apretón de manos).** Cada arista tiene exactamente dos extremos. Al recorrer todos los vértices sumando sus grados, cada arista se cuenta una vez por cada extremo, es decir, dos veces. Por tanto:

$$\\sum_{v\\in V}\\deg(v)=2\\,|E|.\\qquad\\blacksquare$$

**Aplicación.** Si existiera un grafo con 5 vértices todos de grado 3, la suma de grados sería $5\\cdot3=15$, un número **impar**. Pero acabamos de demostrar que esa suma siempre es $2|E|$, que es par. Contradicción: **tal grafo no existe**.

> Este lema resuelve muchas preguntas de existencia en una línea. Cuando un enunciado pregunta si existe un grafo con ciertos grados, lo primero es sumar.

### Ejercicio 7

Aplicamos el algoritmo de Euclides a 26 y 7:

$$26=3\\cdot7+5,\\qquad 7=1\\cdot5+2,\\qquad 5=2\\cdot2+1.$$

El último resto no nulo es 1, luego $\\gcd(26,7)=1$ y el inverso existe. Deshacemos las divisiones hacia atrás:

$$1=5-2\\cdot2=5-2\\,(7-5)=3\\cdot5-2\\cdot7=3\\,(26-3\\cdot7)-2\\cdot7=3\\cdot26-11\\cdot7.$$

Tomando módulo 26:

$$-11\\cdot7\\equiv1\\pmod{26}\\ \\Rightarrow\\ 7^{-1}\\equiv-11\\equiv\\mathbf{15}\\pmod{26}.$$

**Comprobación:** $7\\cdot15=105=4\\cdot26+1$. Correcto.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Lógica, equivalencias y negación de cuantificadores | 1,5 |
| 2 | Demostración por contrarrecíproco | 1,5 |
| 3 | Inducción | 1,5 |
| 4 | Combinatoria | 1,5 |
| 5 | Relaciones de equivalencia | 1,5 |
| 6 | Grafos y lema del apretón de manos | 1,5 |
| 7 | Euclides extendido e inversos modulares | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Si la negación de cuantificadores te cuesta, escríbela siempre en dos pasos: primero cambia el cuantificador, después niega el interior.
- **Ejercicios 2 y 3.** El problema casi nunca es la idea: es la redacción. Escribe la estructura vacía de la demostración antes de rellenarla.
- **Ejercicio 4.** Repasa [probabilidad condicionada y conteo](/blog/probabilidad-condicionada-bayes-problemas-resueltos/) y haz combinatoria con ejercicios mezclados, nunca por bloques.
- **Ejercicio 5.** Si fallas aquí, repasa cómo se demuestra una propiedad «para todo $a$»: hay que partir de un elemento arbitrario, no de un ejemplo.
- **Ejercicio 7.** Practica Euclides extendido en los dos sentidos hasta que la sustitución hacia atrás salga sin pensar.

## Siguiente paso

Si los fallos se concentran en los ejercicios 2, 3 y 5, el bloque a cerrar es la redacción de demostraciones, y conviene hacerlo cuanto antes porque se arrastra a Algoritmia y a Estructuras de Datos. En [clases particulares de Matemática Discreta](/clases-particulares/matematica-discreta-universidad/) se trabaja escribiendo en la sesión y corrigiendo la redacción del alumno, no mostrando soluciones modelo.
`;export{e as default};
