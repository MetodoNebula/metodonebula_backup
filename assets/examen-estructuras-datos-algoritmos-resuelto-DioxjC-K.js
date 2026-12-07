const e=`---
title: "Examen de Estructuras de Datos y Algoritmos resuelto"
seoTitle: "Examen de Estructuras de Datos y Algoritmos resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Estructuras de Datos resuelto: complejidad, árboles binarios, tablas hash, montículos, grafos, programación dinámica y código probado."
tag: "Universidad"
category: "Programación y datos"
relatedService: "/clases-particulares/estructuras-datos-algoritmos-universidad/"
relatedPosts: "examen-fundamentos-programacion-resuelto-universidad,examen-matematica-discreta-resuelto-universidad,python-listas-diccionarios-funciones-ejercicios-universidad"
image: "/assets/latex/dijkstra-shortest-paths.svg"
---

En Fundamentos de Programación se corrige si el programa funciona. En Estructuras de Datos se corrige la decisión: qué estructura, con qué coste y por qué. Mucha gente llega a esta asignatura programando bien y suspende el primer parcial sin entender qué ha pasado.

> **Respuesta directa.** Este modelo cubre los siete bloques que casi siempre entran: análisis de complejidad, árboles binarios de búsqueda, tablas hash, montículos, grafos, programación dinámica frente a algoritmos voraces e implementación. Todo el código de este artículo se ha ejecutado y las salidas son las reales. Hazlo en 2 horas, con papel para la parte de diseño.

## Enunciado

1. Da la complejidad asintótica de los cuatro fragmentos del apartado 1 y resuelve la recurrencia $T(n) = 2T(n/2) + n$.
2. Inserta en un árbol binario de búsqueda vacío las claves 50, 30, 70, 20, 40, 60, 80. Da el recorrido en orden y la altura. Después elimina el 30 y explica qué nodo ocupa su lugar.
3. Inserta las claves 15, 11, 27, 8, 12 en una tabla hash de tamaño 7 con $h(k) = k \\bmod 7$ y sondeo lineal. Muestra la tabla final.
4. Inserta 9, 4, 7, 1, 8, 3 en un montículo de mínimos y extrae los tres primeros elementos. ¿Qué coste tiene cada operación?
5. Sobre el grafo del apartado 5, da el recorrido en amplitud y en profundidad desde A, y las distancias mínimas desde A con Dijkstra sobre su versión ponderada.
6. Con monedas de 1, 3 y 4, calcula el número mínimo de monedas para 6. Compara con lo que daría un algoritmo voraz.
7. Implementa una función que devuelva la suma máxima de un subarreglo contiguo y justifica su coste.

## Ejercicio 1: complejidad

**Fragmento (a).**

\`\`\`python
for i in range(n):
    for j in range(i, n):
        total += 1
\`\`\`

El bucle interno ejecuta $n - i$ veces, así que el total es $\\sum_{i=0}^{n-1}(n-i) = n(n+1)/2$. Es $\\Theta(n^2)$.

**Fragmento (b).**

\`\`\`python
while n > 1:
    n //= 2
\`\`\`

El valor se divide por dos en cada paso, así que el número de iteraciones es $\\lfloor\\log_2 n\\rfloor$. Es $\\Theta(\\log n)$.

**Fragmento (c).**

\`\`\`python
for i in range(n):
    j = 1
    while j < n:
        j *= 2
\`\`\`

El bucle externo es lineal y el interno logarítmico, e **independiente** de $i$. Es $\\Theta(n\\log n)$.

**Fragmento (d).** El bucle externo es $\\Theta(n)$ y el interno $\\Theta(\\log i)$:

\`\`\`python
for i in range(1, n + 1):
    j = i
    while j > 1:
        j //= 2
\`\`\`

Aquí el coste total es $\\sum_{i=1}^{n}\\log_2 i = \\log_2(n!)$, que por la fórmula de Stirling es $\\Theta(n\\log n)$. Es el mismo orden que (c), y conviene saber justificarlo de las dos formas.

**Recurrencia.** $T(n) = 2T(n/2) + n$ con $a = 2$, $b = 2$, $f(n) = n$. Como $n^{\\log_b a} = n^1 = n$, estamos en el caso en que $f(n)$ y $n^{\\log_b a}$ tienen el mismo orden, y el teorema maestro da:

$$T(n) = \\Theta(n\\log n)$$

Es la recurrencia de **mergesort**, y conviene reconocerla de memoria: aparece en casi todos los exámenes de la asignatura.

## Ejercicio 2: árbol binario de búsqueda

Insertando 50, 30, 70, 20, 40, 60, 80 se obtiene un árbol perfectamente equilibrado: 50 en la raíz, 30 y 70 en el primer nivel, y 20, 40, 60, 80 como hojas.

\`\`\`python
class Nodo:
    def __init__(self, clave):
        self.clave = clave
        self.izq = None
        self.der = None

def insertar(raiz, clave):
    if raiz is None:
        return Nodo(clave)
    if clave < raiz.clave:
        raiz.izq = insertar(raiz.izq, clave)
    elif clave > raiz.clave:
        raiz.der = insertar(raiz.der, clave)
    return raiz

def inorden(nodo):
    if nodo is None:
        return []
    return inorden(nodo.izq) + [nodo.clave] + inorden(nodo.der)

def altura(nodo):
    if nodo is None:
        return -1
    return 1 + max(altura(nodo.izq), altura(nodo.der))

raiz = None
for c in [50, 30, 70, 20, 40, 60, 80]:
    raiz = insertar(raiz, c)

print(inorden(raiz))
print(altura(raiz))
\`\`\`

\`\`\`output
[20, 30, 40, 50, 60, 70, 80]
2
\`\`\`

**El recorrido en orden de un BST siempre sale ordenado.** Esa es la propiedad que lo define y la comprobación más rápida de que una implementación está bien.

**Eliminación del 30.** Tiene dos hijos (20 y 40), así que no se puede simplemente desengancharlo. Hay dos opciones válidas: sustituirlo por su **predecesor** en orden (el máximo del subárbol izquierdo, 20) o por su **sucesor** (el mínimo del subárbol derecho, 40). Tomando el sucesor, el 40 pasa a ocupar la posición del 30 con el 20 como hijo izquierdo, y el recorrido queda 20, 40, 50, 60, 70, 80.

**La pregunta teórica que acompaña siempre a este ejercicio.** Las operaciones son $O(h)$, no $O(\\log n)$. Solo coinciden si el árbol está equilibrado. Si las claves se insertan ya ordenadas, el árbol degenera en una lista y todo pasa a $O(n)$: eso es exactamente lo que resuelven los árboles AVL y rojo-negro.

## Ejercicio 3: tabla hash con sondeo lineal

Posiciones iniciales: $15 \\bmod 7 = 1$, $11 \\bmod 7 = 4$, $27 \\bmod 7 = 6$, $8 \\bmod 7 = 1$, $12 \\bmod 7 = 5$.

La clave 8 encuentra la posición 1 ocupada por el 15 y, con sondeo lineal, prueba la 2, que está libre.

\`\`\`python
M = 7
tabla = [None] * M
for clave in [15, 11, 27, 8, 12]:
    i = clave % M
    while tabla[i] is not None:
        i = (i + 1) % M
    tabla[i] = clave

print(tabla)
\`\`\`

\`\`\`output
[None, 15, 8, None, 11, 12, 27]
\`\`\`

**Lo que suele preguntarse después.** El coste medio de búsqueda es $O(1)$ solo si el factor de carga se mantiene bajo; con la tabla casi llena, el sondeo lineal degrada a $O(n)$ por el agrupamiento primario. Y el borrado no puede dejar un hueco \`None\`, porque rompería las cadenas de sondeo: hay que marcar la casilla como borrada.

## Ejercicio 4: montículo de mínimos

Insertando 9, 4, 7, 1, 8, 3 y extrayendo tres veces:

\`\`\`python
import heapq

h = []
for v in [9, 4, 7, 1, 8, 3]:
    heapq.heappush(h, v)
print(h)
print([heapq.heappop(h) for _ in range(3)])
\`\`\`

\`\`\`output
[1, 4, 3, 9, 8, 7]
[1, 3, 4]
\`\`\`

El vector interno \`[1, 4, 3, 9, 8, 7]\` **no está ordenado**, y eso es correcto: un montículo solo garantiza que cada padre sea menor o igual que sus hijos, no un orden total. Confundir las dos cosas es el error conceptual más repetido del bloque.

**Costes que hay que saber decir:** inserción y extracción del mínimo en $O(\\log n)$, consulta del mínimo en $O(1)$, y construcción de un montículo a partir de un vector en $O(n)$ con el algoritmo de hundido, no en $O(n\\log n)$ insertando uno a uno. Esa diferencia es una pregunta corta clásica.

## Ejercicio 5: grafos

**Grafo no ponderado.** Aristas: A-B, A-C, A-D, B-E, C-E, D-F, E-F.

\`\`\`python
from collections import deque

G = {"A": ["B", "C", "D"], "B": ["A", "E"], "C": ["A", "E"],
     "D": ["A", "F"], "E": ["B", "C", "F"], "F": ["D", "E"]}

def bfs(G, origen):
    visitados = {origen}
    orden = []
    cola = deque([origen])
    while cola:
        u = cola.popleft()
        orden.append(u)
        for v in G[u]:
            if v not in visitados:
                visitados.add(v)
                cola.append(v)
    return orden

def dfs(G, u, visitados=None, orden=None):
    if visitados is None:
        visitados, orden = set(), []
    visitados.add(u)
    orden.append(u)
    for v in G[u]:
        if v not in visitados:
            dfs(G, v, visitados, orden)
    return orden

print(bfs(G, "A"))
print(dfs(G, "A"))
\`\`\`

\`\`\`output
['A', 'B', 'C', 'D', 'E', 'F']
['A', 'B', 'E', 'C', 'F', 'D']
\`\`\`

La diferencia es toda la estructura: BFS usa una **cola** y explora por niveles, por lo que en un grafo no ponderado da caminos mínimos en número de aristas. DFS usa una **pila** (aquí implícita en la recursión) y baja hasta el fondo antes de retroceder.

![Grafo ponderado del examen con el árbol de caminos mínimos desde A y las distancias definitivas](/assets/latex/dijkstra-shortest-paths.svg)

**Dijkstra.** Sobre la versión ponderada con A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3, las distancias mínimas desde A son:

| Vértice | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Distancia | 0 | 3 | 2 | 8 | 10 | 13 |

El orden en que se fijan definitivamente los vértices es A(0), C(2), B(3), D(8), E(10), F(13).

**Los dos detalles que deciden el apartado.** El camino hasta B no es la arista directa A-B de peso 4, sino A-C-B con peso 3: por eso Dijkstra no es un recorrido voraz ingenuo sobre las aristas salientes. Y el camino hasta F no es A-C-B-D-F (14) sino A-C-B-D-E-F (13). Si en el examen se escribe directamente el peso de la arista, el apartado se pierde entero.

Conviene además poder decir el coste: $O((V + E)\\log V)$ con cola de prioridad, y que Dijkstra **no es válido con pesos negativos**, caso en el que hay que usar Bellman-Ford.

## Ejercicio 6: programación dinámica frente a voraz

Monedas de 1, 3 y 4; objetivo 6.

\`\`\`python
def cambio_minimo(monedas, n):
    INF = float("inf")
    dp = [0] + [INF] * n
    for i in range(1, n + 1):
        for m in monedas:
            if m <= i:
                dp[i] = min(dp[i], dp[i - m] + 1)
    return dp

print(cambio_minimo([1, 3, 4], 6))
\`\`\`

\`\`\`output
[0, 1, 2, 1, 1, 2, 2]
\`\`\`

El mínimo para 6 es **2 monedas**: 3 + 3.

**El contraste es el ejercicio.** Un algoritmo voraz que tome siempre la moneda mayor posible daría 4 + 1 + 1 = **3 monedas**. El voraz falla porque este sistema de monedas no tiene la propiedad que lo haría correcto; con monedas de 1, 2, 5, 10, 20, 50 sí la tiene, y por eso el voraz funciona con euros y despista a mucha gente.

**Lo que se corrige aquí** no es la tabla, es la frase: un algoritmo voraz solo es correcto si se demuestra que la elección localmente óptima lleva al óptimo global. La programación dinámica no necesita esa demostración porque explora todas las descomposiciones, a cambio de coste $O(n \\cdot |\\text{monedas}|)$ en tiempo y $O(n)$ en memoria.

## Ejercicio 7: suma máxima de un subarreglo

\`\`\`python
def suma_maxima(a):
    mejor = actual = a[0]
    for x in a[1:]:
        actual = max(x, actual + x)
        mejor = max(mejor, actual)
    return mejor

print(suma_maxima([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
print(suma_maxima([-3, -1, -7]))
\`\`\`

\`\`\`output
6
-1
\`\`\`

Es el algoritmo de Kadane: $O(n)$ en tiempo y $O(1)$ en memoria, frente al $O(n^2)$ de probar todos los subarreglos o el $O(n\\log n)$ de divide y vencerás.

**El invariante, que es lo que hay que escribir.** Al terminar cada iteración, \`actual\` es la suma máxima de un subarreglo que **termina en la posición actual**, y \`mejor\` es la máxima vista hasta ahora. La línea \`actual = max(x, actual + x)\` codifica la única decisión del problema: extender el subarreglo anterior o empezar uno nuevo aquí.

**El caso límite que distingue una implementación correcta.** Con todos los elementos negativos, el resultado es $-1$, el mayor de ellos, y no 0. Inicializar \`mejor = 0\` es el error clásico y se detecta exactamente con este caso de prueba.

## Cómo corregirte

Puntuación orientativa sobre 10: en esta asignatura la justificación y el análisis de coste pesan tanto como el código. Reparte en cada apartado la mitad al diseño y al análisis, y la mitad a la implementación.

Clasifica tus fallos:

- **Análisis de complejidad ausente o mal justificado.** Ejercicio 1 y las preguntas teóricas del resto. Si el código sale y el coste no, lo que falta es la mitad de la asignatura.
- **Confundir la propiedad de una estructura con el orden total.** Ejercicio 4. Un montículo no está ordenado; un BST recorrido en orden, sí.
- **Costes expresados sobre el parámetro equivocado.** Ejercicio 2: $O(h)$ no es $O(\\log n)$ salvo con equilibrado.
- **Casos límite sin probar.** Ejercicio 7. Estructura vacía, un solo elemento, todos negativos. Es donde se cae la mayoría de las implementaciones.
- **Voraz usado sin justificar.** Ejercicio 6. Cualquier solución voraz exige la frase que explique por qué es correcta en ese caso.
- **Recurrencias no reconocidas.** $2T(n/2) + n$, $2T(n/2) + 1$ y $T(n-1) + n$ salen una y otra vez. Conviene tenerlas resueltas de antemano.

Si quieres preparar esta asignatura con tus exámenes anteriores y tu lenguaje, puedes ver las [clases de Estructuras de Datos y Algoritmos](/clases-particulares/estructuras-datos-algoritmos-universidad/). La asignatura previa la tienes en el [examen de Fundamentos de Programación resuelto](/blog/examen-fundamentos-programacion-resuelto-universidad/) y la base teórica de grafos e inducción, en el [examen de Matemática Discreta resuelto](/blog/examen-matematica-discreta-resuelto-universidad/).
`;export{e as default};
