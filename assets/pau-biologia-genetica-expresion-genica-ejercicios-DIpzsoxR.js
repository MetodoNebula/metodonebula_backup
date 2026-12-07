const e=`---
title: "PAU Biología: genética y expresión génica con ejercicios de mutaciones y síntesis proteica"
seoTitle: "PAU Biología: genética, mutaciones y síntesis proteica"
date: "2026-11-24"
updated: "2026-12-07"
description: "Guía de PAU Biología para resolver ejercicios de ADN, transcripción, traducción y mutaciones sin confundir hebra molde, codón, anticodón y cambio proteico."
tag: "PAU Biología"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-biologia-enzimas-inhibicion-graficas,pau-quimica-estructura-atomica-configuracion,pau-quimica-laboratorio-rendimiento-pureza-errores,subir-nota-selectividad-2027-estrategia"
image: "/favicon.svg"
---

Los ejercicios de expresión génica no se resuelven de memoria: se resuelven con un orden fijo de pasos. Casi todos los puntos que se pierden en este bloque se pierden en el primer paso, antes de traducir nada.

> **Respuesta directa.** Identifica si la cadena de ADN que te dan es la codificante o la molde; escribe el ARNm siempre en sentido 5'→3'; agrupa en codones desde el AUG; traduce con la tabla del código genético que incluye el enunciado; y solo entonces clasifica la mutación. Escribe las cuatro filas (ADN, ARNm, codones, aminoácidos) aunque te parezcan obvias: son puntos de corrección parcial.

## Paso cero: qué cadena te han dado

Esta es la decisión que arrastra todo el ejercicio, y el enunciado no siempre lo dice con esas palabras.

| Lo que dice el enunciado | Qué es | Qué haces |
| --- | --- | --- |
| «cadena codificante», «cadena con sentido», «hebra 5'→3' del gen» | Tiene la misma secuencia que el ARNm | Copias la secuencia y cambias T por U |
| «cadena molde», «cadena plantilla», «hebra que se transcribe», «antisentido» | Es complementaria del ARNm | Construyes la complementaria y cuidas el sentido |
| Te dan las dos hebras del ADN | Hay que decidir | La molde es la que, al complementarla, da un ARNm que empieza por AUG |

La pista práctica cuando no lo dice: transcribe las dos opciones y quédate con la que produce un AUG al principio y un codón de parada al final. Solo una de las dos da una pauta de lectura con sentido.

## Ejercicio 1 · De la hebra molde al péptido

**Enunciado.** La hebra molde de un fragmento de ADN es \`3'-TAC CTT AAA GGG CCA ACT-5'\`. Escribe la hebra codificante, el ARNm y el péptido resultante.

**Solución.** La molde está escrita 3'→5', así que su complementaria se lee 5'→3' en la misma posición:

| Fila | Secuencia |
| --- | --- |
| ADN molde (3'→5') | \`TAC CTT AAA GGG CCA ACT\` |
| ADN codificante (5'→3') | \`ATG GAA TTT CCC GGT TGA\` |
| ARNm (5'→3') | \`AUG GAA UUU CCC GGU UGA\` |
| Aminoácidos | Met – Glu – Phe – Pro – Gly – *parada* |

El péptido tiene **cinco aminoácidos**: el sexto codón, UGA, es de parada y no codifica ninguno. Comprobación de coherencia: la hebra codificante y el ARNm deben coincidir letra a letra salvo T→U. Si no coinciden, has complementado una vez de más.

Los codones de este ejercicio, con el fragmento de tabla que necesitas:

| Codón | Aminoácido | Codón | Aminoácido |
| --- | --- | --- | --- |
| AUG | Met (inicio) | CCC, CCG | Pro |
| GAA, GAG | Glu | GGU, GGC, GGA, GGG | Gly |
| UUU, UUC | Phe | UCU, UCC | Ser |
| GCC | Ala | CGG | Arg |
| UUG | Leu | UAA, UAG, UGA | parada |

En el examen esta tabla te la dan. No la memorices: aprende a usarla sin equivocarte de sentido.

## Ejercicio 2 · Clasificar tres sustituciones

**Enunciado.** Sobre la hebra codificante \`5'-ATG GAA TTT CCC GGT TGA-3'\` se producen tres sustituciones independientes. Clasifica cada una.

**(a) El segundo codón pasa de GAA a GAG.** El ARNm pasa de GAA a GAG, y los dos codifican Glu. El péptido es idéntico: Met-Glu-Phe-Pro-Gly. Es una mutación **silenciosa** (sinónima), y es posible porque el código genético es degenerado: varios codones dan el mismo aminoácido.

**(b) El tercer codón pasa de TTT a TCT.** El ARNm pasa de UUU (Phe) a UCU (Ser). El péptido queda Met-Glu-**Ser**-Pro-Gly: misma longitud, un aminoácido distinto. Es una mutación **de sentido erróneo** (*missense*). Su efecto real depende de si ese aminoácido estaba en una posición crítica, y eso no se deduce de la secuencia.

**(c) El segundo codón pasa de GAA a TAA.** El ARNm pasa de GAA a UAA, que es un codón de parada. La traducción se detiene ahí y el péptido queda reducido a **Met**: un solo aminoácido. Es una mutación **sin sentido** (*nonsense*).

Fíjate en que (a) y (c) afectan al mismo codón. Lo que cambia el resultado es **qué base** se sustituye: la tercera base suele ser la más tolerante por la degeneración del código, y la primera, la que más veces cambia el aminoácido o introduce una parada. Por eso no se puede clasificar una mutación «a ojo»: hay que traducir.

## Ejercicio 3 · Inserciones, deleciones y marco de lectura

**Enunciado.** Sobre la misma hebra codificante, compara una inserción de una base y una deleción de tres.

**Inserción de una G después del tercer codón.** La secuencia pasa a \`ATG GAA TTT GCC CGG TTG A...\` y el ARNm a \`AUG GAA UUU GCC CGG UUG A...\`:

| | Original | Con la inserción |
| --- | --- | --- |
| Péptido | Met-Glu-Phe-Pro-Gly | Met-Glu-Phe-**Ala-Arg-Leu**… |
| Codón de parada | UGA, en posición 6 | **desaparece**: el UGA original queda partido |

Los tres primeros aminoácidos no cambian porque están **antes** del punto de inserción. A partir de ahí se altera todo: el marco de lectura se desplaza, los codones se reagrupan y el codón de parada deja de existir, así que el ribosoma sigue traduciendo hasta encontrar otra parada más adelante. Es el caso que suele tener el efecto más grave.

**Deleción del cuarto codón completo (CCC).** El ARNm queda \`AUG GAA UUU GGU UGA\` y el péptido Met-Glu-Phe-Gly: se pierde solo la prolina y la parada sigue en su sitio. Al eliminar un número de bases **múltiplo de tres**, el marco se conserva.

La regla que hay que escribir en la respuesta: una inserción o deleción desplaza el marco si el número de bases no es múltiplo de tres; si lo es, se añaden o se pierden aminoácidos completos y el resto de la proteína queda intacta.

## Ejercicio 4 · Anticodón, degeneración y longitud

Tres preguntas cortas que aparecen una y otra vez, con el razonamiento completo.

**(a) ¿Cuál es el anticodón del ARNt que lleva el Glu del codón GAA?** El anticodón es antiparalelo y complementario al codón: frente a \`5'-GAA-3'\` queda \`3'-CUU-5'\`, que **escrito en el sentido convencional 5'→3' es UUC**. Perder aquí el punto es casi siempre un problema de sentido, no de complementariedad: escribe siempre los extremos 5' y 3'.

**(b) ¿Cuántos ARNm distintos pueden codificar el péptido Met-Phe-Gly?** Met tiene 1 codón, Phe tiene 2 (UUU, UUC) y Gly tiene 4 (GGU, GGC, GGA, GGG):

$$1\\cdot 2\\cdot 4 = 8 \\text{ secuencias}$$

Si el enunciado pide incluir el codón de parada, hay 3 posibilidades más (UAA, UAG, UGA) y el total es $8\\cdot 3=24$. Este cálculo es la forma de demostrar que entiendes la degeneración, y el sentido de la implicación: del péptido no se puede deducir el ARNm, pero del ARNm sí se deduce el péptido.

**(c) Un ARNm maduro tiene 1 500 nucleótidos en su región codificante. ¿Cuántos aminoácidos tiene el péptido?** Son $1500/3=500$ codones, y uno de ellos es el de parada, que no codifica aminoácido: **499 aminoácidos**.

Con una advertencia que conviene escribir: en eucariotas la longitud del gen **no** coincide con la del ARNm maduro, porque el precursor pierde los intrones en la maduración. Si el enunciado da la longitud del gen y no la de la región codificante del ARNm maduro, el cálculo directo no es válido y hay que decirlo.

## Lo que más puntos cuesta en este bloque

| Error | Cómo se evita |
| --- | --- |
| Complementar la hebra codificante «por si acaso» | Decidir en el paso cero qué cadena te han dado y escribirlo |
| Escribir el ARNm de derecha a izquierda | Anotar los extremos 5' y 3' en cada fila, siempre |
| Dar el anticodón sin invertir el sentido | Escribirlo primero como 3'→5' y después pasarlo a 5'→3' |
| Clasificar la mutación sin traducir | Traducir original y mutante, y comparar los péptidos |
| Contar el codón de parada como aminoácido | Restar siempre uno al número de codones |
| Afirmar que una *missense* «inactiva la proteína» | Decir que el efecto depende de la posición y que la secuencia sola no lo determina |

El penúltimo y el último son los dos que más veces aparecen juntos: una respuesta que cuenta bien los codones pero afirma más de lo que los datos permiten pierde el punto de razonamiento aunque el cálculo esté bien.

## Cómo entrenar este bloque

Resuelve los ejercicios con las cuatro filas escritas (ADN, ARNm, codones, aminoácidos) hasta que el orden sea automático, y solo después intenta abreviar. Cuando falles, mira si el fallo fue de sentido, de complementariedad o de traducción: son tres errores distintos con tres arreglos distintos, y confundirlos es la razón por la que este bloque se atasca. El criterio general de corrección está en [cómo localizar tu modelo oficial y sus criterios](/blog/pau-ebau-evau-selectividad-modelo-oficial/).

Si trabajas el mismo bloque en un programa internacional, el enfoque equivalente está en [herencia y cruces con cuadros de Punnett para GCSE](/blog/gcse-biology-inheritance-punnett-genetic-crosses-en/) y en [la prueba de chi-cuadrado en A-Level Biology](/blog/a-level-biology-chi-square-genetics-en/).

La [preparación de Selectividad en Nebula](/clases-particulares/selectividad/) cubre Matemáticas II, Matemáticas aplicadas, Física y Química; lo que se traslada a Biología es el método de trabajo: diagnóstico con un examen completo, corrección por tipo de error y simulacros cronometrados. Si quieres aplicarlo a tu caso, [reserva un diagnóstico](/contacto/).
`;export{e as default};
