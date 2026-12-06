const e=`---
title: "Pitágoras y Tales en ESO: cómo elegir el teorema correcto y resolver longitudes indirectas"
seoTitle: "Pitágoras y Tales en ESO: problemas de geometría"
date: "2026-07-08"
updated: "2026-11-05"
description: "Aprende Pitágoras y Tales en ESO: triángulos rectángulos, semejanza, proporcionalidad, escalas, alturas y distancias indirectas."
tag: "Matemáticas ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-eso/"
relatedPosts: "semejanza-escalas-2-eso-problemas-resueltos,bachillerato-matematicas-trigonometria-triangulos,eso-matematicas-ecuaciones-sistemas-estudiar"
image: "/assets/latex/pythagoras-thales.svg"
---

Pitágoras y Tales aparecen juntos en muchos problemas, pero responden a preguntas distintas. Pitágoras relaciona los tres lados de un triángulo rectángulo; Tales relaciona segmentos proporcionales creados por paralelas o por figuras semejantes.

> **Respuesta directa.** Busca primero un ángulo recto: si lo hay y conoces dos lados, usa Pitágoras. Busca después paralelas o triángulos con los mismos ángulos: si los hay, plantea proporciones de Tales. En problemas compuestos puede ser necesario aplicar ambos en orden.

![Triángulo rectángulo con relación de Pitágoras y segmentos proporcionales de Tales](/assets/latex/pythagoras-thales.svg)

## Teorema de Pitágoras

En un triángulo rectángulo con catetos $a$ y $b$ e hipotenusa $c$:

$$
a^2+b^2=c^2.
$$

La hipotenusa está enfrente del ángulo recto y es el lado más largo. Si se busca un cateto:

$$
a=\\sqrt{c^2-b^2}.
$$

Sumar siempre los cuadrados, incluso al buscar un cateto, produce resultados mayores que la hipotenusa y revela el error.

## Ejemplo de distancia

Una escalera de $6.5\\ \\mathrm m$ se apoya en una pared y su pie queda a $2.5\\ \\mathrm m$ de ella. La altura alcanzada es:

$$
h^2+2.5^2=6.5^2,
$$

$$
h=\\sqrt{42.25-6.25}=6\\ \\mathrm m.
$$

El resultado es menor que la hipotenusa, como exige la geometría.

## Teorema de Tales

Si varias rectas paralelas cortan dos transversales, los segmentos correspondientes son proporcionales. En un triángulo, una recta paralela a un lado crea un triángulo menor semejante al original.

Si $DE\\parallel BC$:

$$
\\frac{AD}{AB}=\\frac{AE}{AC}=\\frac{DE}{BC}.
$$

Hay que mantener el mismo orden: pequeño con grande o izquierda con derecha. Mezclar correspondencias invalida la proporción.

## Medir una altura con sombras

Un poste de $1.5\\ \\mathrm m$ proyecta una sombra de $2\\ \\mathrm m$. En el mismo instante, un árbol proyecta $8\\ \\mathrm m$. Los rayos solares generan triángulos semejantes:

$$
\\frac{1.5}{2}=\\frac{h}{8}.
$$

Entonces:

$$
h=8\\cdot\\frac{1.5}{2}=6\\ \\mathrm m.
$$

La condición “en el mismo instante” garantiza el mismo ángulo solar.

## Semejanza y escalas

Si el factor lineal entre dos figuras es $k$, las longitudes se multiplican por $k$, las áreas por $k^2$ y los volúmenes por $k^3$.

En un plano a escala $1:500$, un centímetro representa $500\\ \\mathrm{cm}=5\\ \\mathrm m$. Antes de aplicar la escala, todas las longitudes deben usar la misma unidad.

## Problemas que combinan ambos

En una figura con triángulos semejantes puede hallarse primero un segmento mediante Tales y después usarlo como cateto en Pitágoras. Un procedimiento estable es:

1. Redibujar cada triángulo por separado.
2. Marcar ángulos rectos y paralelas.
3. Identificar lados correspondientes.
4. Resolver la proporción.
5. Aplicar Pitágoras sólo en el triángulo rectángulo.

## Justificar semejanza

No basta afirmar que dos triángulos “se parecen”. Se justifica mediante:

- Dos ángulos iguales.
- Dos lados proporcionales y el ángulo comprendido igual.
- Tres pares de lados proporcionales.

Las paralelas producen ángulos correspondientes o alternos iguales, que suelen demostrar la semejanza.

## Errores frecuentes

- Usar Pitágoras sin ángulo recto.
- Confundir un cateto con la hipotenusa.
- Emparejar lados no correspondientes en Tales.
- Aplicar el factor lineal directamente a áreas.
- Mezclar centímetros y metros.
- Redondear antes del último paso.

## Convertir el dibujo en una estrategia

El campus virtual de Método Nebula conecta proporcionalidad, semejanza, Pitágoras, trigonometría y geometría analítica mediante teoría visual y problemas graduados. El botón de contacto permite acceder a una ruta desde ESO con ejercicios resueltos que entrenan la elección del teorema antes del cálculo.
`;export{e as default};
