const e=`---
title: "Teoremas de la circunferencia GCSE: cómo reconocer la figura y justificar cada ángulo"
seoTitle: "Teoremas de la circunferencia GCSE: guía y pruebas"
date: "2026-07-25"
updated: "2026-07-25"
description: "Domina los teoremas de la circunferencia GCSE: ángulo central, mismo segmento, diámetro, tangentes, cuadriláteros cíclicos y pruebas."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-maths-trigonometry-bearings,gcse-maths-similarity-area-volume-scale-factors,gcse-maths-transformations-vectors"
image: "/assets/latex/circle-theorems.svg"
language: "es"
translation: "gcse-maths-circle-theorems-proof-en"
---

Los teoremas de la circunferencia no se dominan memorizando siete dibujos aislados. Una pregunta difícil cambia la orientación, añade líneas auxiliares y combina dos resultados. La estrategia eficaz es localizar centro, radios, cuerdas, diámetros y tangentes antes de calcular.

> **Respuesta directa.** Marca primero qué puntos están en la circunferencia. Después identifica la misma cuerda o el mismo arco y escribe una razón geométrica en cada paso. Un valor sin justificación suele perder puntos aunque sea correcto.

![Relación entre el ángulo central y el ángulo inscrito que abarcan el mismo arco](/assets/latex/circle-theorems.svg)

## Ángulo central y ángulo inscrito

El ángulo en el centro es el doble del ángulo en la circunferencia que abarca el mismo arco:

$$
\\angle AOB=2\\angle ACB.
$$

La frase “mismo arco” es esencial. No basta con que los ángulos estén dentro del mismo círculo. Traza radios hacia los extremos de la cuerda si la relación no se ve inmediatamente.

## Ángulos en el mismo segmento

Dos ángulos inscritos que abarcan la misma cuerda son iguales. Ambos observan el mismo arco desde puntos de la misma región de la circunferencia.

Si están en segmentos opuestos, la relación cambia: juntos forman ángulos opuestos de un cuadrilátero cíclico y suman $180^\\circ$.

## Ángulo en un semicírculo

Si una cuerda es un diámetro, el ángulo que subtiende en la circunferencia es recto:

$$
\\angle ACB=90^\\circ.
$$

Antes de aplicarlo debe existir evidencia de que la línea pasa por el centro. Una cuerda que parece larga en un dibujo no es necesariamente un diámetro.

## Cuadrilátero cíclico

En un cuadrilátero cuyos cuatro vértices están sobre la circunferencia, los ángulos opuestos suman:

$$
\\alpha+\\gamma=180^\\circ.
$$

También puede usarse el ángulo exterior: es igual al interior opuesto. Comprueba que los cuatro puntos estén realmente en el círculo antes de citar el teorema.

## Radio, tangente y teorema alterno

El radio es perpendicular a la tangente en el punto de contacto. Esto crea un ángulo de $90^\\circ$ que suele abrir la solución.

El ángulo entre una tangente y una cuerda es igual al ángulo en el segmento alterno subtendido por esa cuerda. Para evitar escoger el ángulo equivocado, marca primero la cuerda común.

Desde un mismo punto exterior, las dos tangentes tienen la misma longitud. El resultado permite formar triángulos isósceles y relacionar sus ángulos.

## Ejemplo encadenado

Supón que $AB$ es diámetro y una tangente toca la circunferencia en $B$. Si $\\angle BAC=34^\\circ$, entonces:

$$
\\angle ACB=90^\\circ
$$

por el ángulo en un semicírculo. Por suma de un triángulo:

$$
\\angle ABC=180^\\circ-90^\\circ-34^\\circ=56^\\circ.
$$

El ángulo entre la tangente en $B$ y $BC$ también es $34^\\circ$ por el teorema del segmento alterno. Cada línea de cálculo tiene una razón distinta.

## Cómo redactar una prueba

Una prueba clara alterna afirmación y justificación:

1. Añade radios cuando produzcan triángulos isósceles.
2. Nombra ángulos con tres letras para evitar ambigüedad.
3. Usa propiedades básicas de triángulos y rectas paralelas cuando sea necesario.
4. Cita el teorema exacto de la circunferencia.
5. Comprueba que el resultado sea compatible con el dibujo, sin usar el dibujo como medida.

## Practicar reconocimiento y razonamiento

El campus virtual de Método Nebula conecta teoremas de la circunferencia, semejanza, trigonometría y geometría analítica con teoría visual y preguntas GCSE graduadas. El botón de contacto permite acceder a una ruta bilingüe con ejercicios de identificación, cálculo y prueba completamente resueltos.
`;export{e as default};
