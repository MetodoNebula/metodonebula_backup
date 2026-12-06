const e=`---
title: "Funciones lineales y afines de 3º ESO: gráficas y ejercicios"
seoTitle: "Funciones lineales y afines 3º ESO: ejercicios"
date: 2026-11-03
updated: 2026-11-05
description: "Aprende funciones lineales y afines en 3º ESO: pendiente, ordenada en el origen, tablas de valores, gráficas y ejercicios resueltos."
tag: "ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-eso/"
relatedPosts: "bachillerato-matematicas-funciones-representacion,sistemas-ecuaciones-3-eso-problemas-resueltos,eso-matematicas-porcentajes-interes-compuesto"
image: "/favicon.svg"
---

Una función afín se entiende leyendo dos datos de su expresión: la pendiente indica cuánto cambia \\(y\\) cuando \\(x\\) aumenta una unidad, y la ordenada en el origen indica dónde corta al eje vertical.

> **Respuesta directa.** En \\(y=mx+n\\), \\(m\\) es la pendiente y \\(n\\) la ordenada en el origen. Marca \\((0,n)\\) y usa la pendiente para encontrar otro punto. Si \\(n=0\\), la función es lineal y pasa por el origen.

## Función lineal y función afín

Una función lineal tiene forma \\(y=mx\\) y pasa por \\((0,0)\\). Una función afín tiene forma:

$$
y=mx+n.
$$

El término \\(n\\) desplaza la recta. Por ejemplo, \\(y=3x\\) y \\(y=3x-2\\) tienen la misma pendiente y sus rectas son paralelas.

## Cómo leer la pendiente

Entre dos puntos, la pendiente es:

$$
m=\\frac{y_2-y_1}{x_2-x_1}.
$$

- Si \\(m>0\\), la recta sube de izquierda a derecha.
- Si \\(m<0\\), baja.
- Si \\(m=0\\), es horizontal.

En \\(y=-2x+5\\), cada vez que \\(x\\) aumenta una unidad, \\(y\\) baja dos unidades. El punto \\((0,5)\\) pertenece a la recta.

## Ejemplo 1 — representar desde la ecuación

Representa \\(y=2x-3\\). Cuando \\(x=0\\), \\(y=-3\\), así que marcamos \\((0,-3)\\). La pendiente es \\(2=2/1\\): avanzamos una unidad y subimos dos, hasta \\((1,-1)\\). Una recta por ambos puntos es la gráfica buscada.

## Ejemplo 2 — obtener la ecuación desde dos puntos

Una recta pasa por \\(A(1,4)\\) y \\(B(3,8)\\):

$$
m=\\frac{8-4}{3-1}=2.
$$

Usamos \\(y=2x+n\\) y el punto \\(A\\):

$$
4=2\\cdot1+n.
$$

De aquí \\(n=2\\), por tanto la ecuación es \\(y=2x+2\\). Comprobamos con \\(B\\): \\(2\\cdot3+2=8\\).

## Cortes con los ejes

Para el eje \\(y\\), hacemos \\(x=0\\) y obtenemos \\((0,n)\\). Para el eje \\(x\\), hacemos \\(y=0\\). En \\(y=3x-6\\):

$$
0=3x-6 \\quad\\Rightarrow\\quad x=2.
$$

El corte es \\((2,0)\\). Resolverlo conecta directamente con las [ecuaciones y sistemas](/blog/eso-matematicas-ecuaciones-sistemas-estudiar/).

## Problema resuelto: tarifa con cuota fija

Una plataforma cobra \\(8\\) euros al mes más \\(2\\) euros por cada contenido premium. Si \\(x\\) es el número de contenidos y \\(y\\) el coste:

$$
y=2x+8.
$$

La cuota fija es la ordenada y el precio por contenido es la pendiente. Con \\(5\\) contenidos, el coste es \\(18\\) euros.

## Errores frecuentes

- Intercambiar pendiente y ordenada en \\(y=mx+n\\).
- Marcar \\((m,n)\\) como si fuese siempre un punto.
- Calcular pendiente con órdenes distintos arriba y abajo.
- Dibujar solo un punto.
- Llamar lineal a cualquier recta: \\(y=mx\\) es lineal y \\(y=mx+n\\) es afín.

## Ejercicios propuestos

1. Indica pendiente y ordenada de \\(y=-4x+1\\).
2. Representa \\(y=\\frac12x-2\\) usando dos puntos.
3. Halla la ecuación de la recta que pasa por \\((0,3)\\) y \\((2,7)\\).
4. Calcula el corte con el eje \\(x\\) de \\(y=-3x+9\\).

## Soluciones

1. \\(m=-4\\), \\(n=1\\).
2. Por ejemplo, \\((0,-2)\\) y \\((4,0)\\).
3. La pendiente es \\(2\\), luego \\(y=2x+3\\).
4. El corte es \\((3,0)\\).

En el [Campus de Método Nebula](/campus/) las funciones se conectan con tablas, gráficas, ecuaciones y problemas contextualizados. Así puedes practicar cada representación antes de ejercicios de examen más largos.
`;export{e as default};
