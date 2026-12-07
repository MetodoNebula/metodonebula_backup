const n=`---
title: "Examen de Fundamentos de Programación resuelto: C y Python"
seoTitle: "Examen de Fundamentos de Programación resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Fundamentos de Programación resuelto en C y Python: trazas, bucles, funciones, recursividad, vectores, cadenas, matrices y complejidad."
tag: "Universidad"
category: "Programación y datos"
relatedService: "/clases-particulares/programacion-universidad/"
relatedPosts: "examen-estructuras-datos-algoritmos-resuelto,python-listas-diccionarios-funciones-ejercicios-universidad,primer-proyecto-python-principiantes-datos,python-y-sql-para-empezar-en-datos"
image: "/favicon.svg"
---

El examen de Fundamentos de Programación de primero casi nunca pide programas largos. Pide dos cosas: seguir con el dedo lo que hace un trozo de código ajeno y escribir funciones cortas sin errores de borde. Quien practica ejecutando mentalmente aprueba; quien solo lee soluciones hechas, no.

> **Respuesta directa.** La mitad de los puntos perdidos en este examen no son de lógica: son de casos límite. El vector vacío, el primer y el último índice, el cero, el número negativo. Antes de entregar cualquier función, pruébala mentalmente con el caso más pequeño posible y con el más grande.

## Cómo usar este modelo

Hazlo en dos horas, en papel y sin ordenador, porque así es como se examina casi siempre. Todas las soluciones están en **C** y en **Python**: usa la versión del lenguaje de tu asignatura y mira la otra solo después, porque comparar las dos ayuda a ver qué es lógica y qué es sintaxis.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Indica exactamente qué imprime este fragmento y justifica la traza.

\`\`\`c
int n = 0;
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    n += i;
    printf("%d ", n);
}
printf("\\n%d\\n", n);
\`\`\`

**Ejercicio 2 (1,5 puntos).** Escribe una función que determine si un número entero es primo. Indica su complejidad y justifica por qué basta con probar divisores hasta la raíz cuadrada.

**Ejercicio 3 (1,5 puntos).** Escribe de forma recursiva el factorial de un número y una función que sume los dígitos de un entero positivo. Traza la segunda para el valor 4729.

**Ejercicio 4 (1,5 puntos).** Dado un vector de enteros, escribe el código que encuentre el valor máximo y su posición, e invierta el vector sin usar un vector auxiliar.

**Ejercicio 5 (1,5 puntos).** Escribe una función que determine si una cadena es un palíndromo, ignorando mayúsculas, espacios y signos de puntuación.

**Ejercicio 6 (1,5 puntos).** Dada una matriz cuadrada, calcula la suma de su diagonal principal y determina si la matriz es simétrica.

**Ejercicio 7 (1 punto).** Ordena de menor a mayor crecimiento las complejidades $O(n\\log n)$, $O(1)$, $O(2^n)$, $O(n)$, $O(\\log n)$ y $O(n^2)$, e indica un algoritmo típico de cada una.

---

## Soluciones paso a paso

### Ejercicio 1

La clave es \`continue\`: cuando \`i\` es par, salta el resto del cuerpo del bucle y pasa a la siguiente iteración, de modo que ni se suma ni se imprime nada.

| \`i\` | ¿par? | \`n\` tras la suma | ¿imprime? |
|---|---|---|---|
| 1 | no | 1 | sí |
| 2 | sí | 1 | no |
| 3 | no | 4 | sí |
| 4 | sí | 4 | no |
| 5 | no | 9 | sí |

\`\`\`output
1 4 9 
9
\`\`\`

Los valores impresos son $1$, $1+3=4$ y $1+3+5=9$: las sumas parciales de los impares, que son los cuadrados perfectos.

> En las preguntas de traza, dibuja la tabla de variables siempre. Intentar seguir el bucle mentalmente es la forma más rápida de perder un punto y medio.

### Ejercicio 2

\`\`\`c
int es_primo(int n) {
    if (n < 2) return 0;
    if (n % 2 == 0) return n == 2;
    for (int d = 3; (long)d * d <= n; d += 2)
        if (n % d == 0) return 0;
    return 1;
}
\`\`\`

\`\`\`python
def es_primo(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True
\`\`\`

Comprobación con $1$, $2$, $91$ y $97$ (ojo con 91, que es $7\\cdot13$ y parece primo):

\`\`\`output
False True False True
\`\`\`

**Por qué basta con llegar a $\\sqrt{n}$.** Si $n=a\\cdot b$ con $a\\le b$, entonces $a\\le\\sqrt n$. Es decir, cualquier divisor por encima de la raíz tiene forzosamente una pareja por debajo, que ya habríamos encontrado antes. La **complejidad es $O(\\sqrt n)$**.

El caso $n<2$ y el caso $n=2$ son los dos puntos donde se pierde el ejercicio: casi nadie los escribe a la primera.

### Ejercicio 3

\`\`\`c
long factorial(int n) {
    return (n <= 1) ? 1 : n * factorial(n - 1);
}

int suma_digitos(int n) {
    return (n < 10) ? n : n % 10 + suma_digitos(n / 10);
}
\`\`\`

\`\`\`python
def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)

def suma_digitos(n):
    return n if n < 10 else n % 10 + suma_digitos(n // 10)
\`\`\`

**Traza de \`suma_digitos(4729)\`:**

| Llamada | \`n % 10\` | Llamada pendiente |
|---|---|---|
| \`suma_digitos(4729)\` | 9 | \`suma_digitos(472)\` |
| \`suma_digitos(472)\` | 2 | \`suma_digitos(47)\` |
| \`suma_digitos(47)\` | 7 | \`suma_digitos(4)\` |
| \`suma_digitos(4)\` | — | caso base: devuelve 4 |

Al deshacer las llamadas: $4$, luego $7+4=11$, luego $2+11=13$, luego $9+13=22$.

\`\`\`output
120 22
\`\`\`

> Toda función recursiva necesita un caso base que se alcance *siempre*. En \`suma_digitos\`, la división entera garantiza que el número decrece en cada llamada; sin esa garantía, la recursión no termina.

### Ejercicio 4

\`\`\`c
int pos = 0;
for (int i = 1; i < n; i++)
    if (v[i] > v[pos]) pos = i;
/* v[pos] es el máximo y pos su posición */

void invertir(int v[], int n) {
    for (int i = 0, j = n - 1; i < j; i++, j--) {
        int t = v[i];
        v[i] = v[j];
        v[j] = t;
    }
}
\`\`\`

\`\`\`python
pos = max(range(len(v)), key=lambda i: v[i])
v.reverse()        # o bien v[:] = v[::-1]
\`\`\`

Con \`v = [3, 9, 4, 9, 1]\`:

\`\`\`output
max = 9 pos = 1
[1, 9, 4, 9, 3]
\`\`\`

Dos detalles que se corrigen: el bucle del máximo empieza en $1$, no en $0$, porque la posición $0$ ya es la candidata inicial. Y la condición de la inversión es \`i < j\`, no \`i <= j\`: con \`<=\` se intercambia el elemento central consigo mismo, lo cual no rompe nada, pero con \`i != j\` sí se entra en bucle infinito si el vector tiene longitud par.

### Ejercicio 5

\`\`\`c
int es_palindromo(const char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        while (i < j && !isalnum((unsigned char)s[i])) i++;
        while (i < j && !isalnum((unsigned char)s[j])) j--;
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j])) return 0;
        i++; j--;
    }
    return 1;
}
\`\`\`

\`\`\`python
def es_palindromo(s):
    limpio = [c.lower() for c in s if c.isalnum()]
    return limpio == limpio[::-1]
\`\`\`

Con \`"Dabale arroz a la zorra el abad"\` y con \`"discreta"\`:

\`\`\`output
True False
\`\`\`

El patrón de **dos índices que avanzan en sentidos opuestos** resuelve media docena de ejercicios clásicos: palíndromos, invertir, comprobar si un vector está ordenado simétricamente o buscar un par con suma dada en un vector ordenado. Conviene reconocerlo.

### Ejercicio 6

\`\`\`c
int traza = 0, simetrica = 1;
for (int i = 0; i < n; i++) traza += m[i][i];
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        if (m[i][j] != m[j][i]) simetrica = 0;
\`\`\`

\`\`\`python
traza = sum(m[i][i] for i in range(n))
simetrica = all(m[i][j] == m[j][i] for i in range(n) for j in range(i + 1, n))
\`\`\`

Con la matriz $\\begin{pmatrix}1&2&3\\\\2&5&6\\\\3&6&9\\end{pmatrix}$:

\`\`\`output
15
True
\`\`\`

El bucle interior empieza en \`i + 1\`, no en \`0\`: comparar también el triángulo inferior duplica el trabajo y comparar la diagonal consigo misma no aporta nada. Es un detalle que los correctores suelen valorar.

### Ejercicio 7

$$O(1)\\ <\\ O(\\log n)\\ <\\ O(n)\\ <\\ O(n\\log n)\\ <\\ O(n^2)\\ <\\ O(2^n).$$

| Complejidad | Algoritmo típico |
|---|---|
| $O(1)$ | Acceso a una posición de un vector |
| $O(\\log n)$ | Búsqueda binaria en un vector ordenado |
| $O(n)$ | Recorrido lineal, búsqueda del máximo |
| $O(n\\log n)$ | Mergesort, quicksort en caso medio |
| $O(n^2)$ | Ordenación por burbuja o por inserción |
| $O(2^n)$ | Generar todos los subconjuntos de un conjunto |

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Traza de bucles y \`continue\` | 1,5 |
| 2 | Funciones, condiciones y complejidad | 1,5 |
| 3 | Recursividad y caso base | 1,5 |
| 4 | Vectores e intercambio en sitio | 1,5 |
| 5 | Cadenas y dos índices | 1,5 |
| 6 | Matrices y recorrido por triángulos | 1,5 |
| 7 | Órdenes de complejidad | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Si la traza se te atraganta, practica solo trazas: diez fragmentos cortos con tabla de variables, sin escribir código propio.
- **Ejercicios 2 y 4.** Los fallos son casi siempre de caso límite. Haz una lista fija: vector vacío, un solo elemento, primer índice, último índice.
- **Ejercicio 3.** Si la recursividad no te entra, repasa [listas, diccionarios y funciones en Python](/blog/python-listas-diccionarios-funciones-ejercicios-universidad/) y escribe siempre el caso base antes que el recursivo.
- **Ejercicio 5.** El patrón de dos índices merece una sesión entera: aparece en muchos más ejercicios de los que parece.
- **Si quieres practicar con proyectos pequeños**, empieza por [tu primer proyecto en Python](/blog/primer-proyecto-python-principiantes-datos/).

## Siguiente paso

Si has resuelto la teoría y has fallado las trazas, el problema no es que no sepas programar: es que no estás ejecutando el código con el dedo, y eso en un examen en papel es la mitad de la nota. En [clases particulares de Programación universitaria](/clases-particulares/programacion-universidad/) se trabaja con el lenguaje concreto de tu asignatura y con los exámenes anteriores de tu grupo.
`;export{n as default};
