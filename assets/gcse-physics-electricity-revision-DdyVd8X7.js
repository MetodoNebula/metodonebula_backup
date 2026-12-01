const e=`---
title: "Física GCSE: domina electricidad y circuitos sin perder puntos por una fórmula"
date: "2026-09-15"
updated: "2026-10-28"
description: "Una guía completa de electricidad para Física GCSE: serie, paralelo, V=IR, potencia, gráficas, ejemplo y errores de examen."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-forces-exam-questions,ib-gcse-como-preparar-examenes-internacionales,circuitos-corriente-continua-problemas-resueltos-universidad"
image: "/assets/latex/circuits-series-parallel.svg"
language: "es"
translation: "gcse-physics-electricity-revision-en"
---

Aprender \`V = IR\` no equivale a entender electricidad. En Física GCSE los puntos se pierden antes de sustituir números: al confundir qué se conserva en serie y en paralelo, al colocar mal un instrumento o al no explicar por qué cambia la corriente.

La solución es estudiar el circuito como un sistema. **Primero se interpreta; después se elige la relación; al final se calcula y se comprueba.**

![Comparación entre un circuito en serie y uno en paralelo](/assets/latex/circuits-series-parallel.svg)

## Cinco magnitudes que no deben mezclarse

| Magnitud | Símbolo | Unidad | Idea física |
|---|---|---|---|
| Carga | $Q$ | culombio (C) | cantidad de carga transferida |
| Corriente | $I$ | amperio (A) | carga por unidad de tiempo |
| Diferencia de potencial | $V$ | voltio (V) | energía transferida por culombio |
| Resistencia | $R$ | ohmio ($\\Omega$) | oposición al paso de corriente |
| Potencia | $P$ | vatio (W) | energía transferida por segundo |

Si una respuesta usa el nombre correcto con la unidad equivocada, hay una confusión conceptual, no un simple despiste.

## Serie y paralelo: qué permanece igual

En un circuito **en serie** hay un solo camino. La corriente es la misma en todos los componentes y la diferencia de potencial total se reparte. Las resistencias se suman:

$$
R_{eq}=R_1+R_2+\\cdots.
$$

En **paralelo**, cada rama conecta los mismos dos nodos y tiene la misma diferencia de potencial. La corriente total se reparte entre las ramas. Para dos resistencias:

$$
\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}.
$$

Añadir una rama en paralelo reduce la resistencia equivalente y puede aumentar la corriente total suministrada por la fuente.

## Ejemplo resuelto: dos resistencias en serie

Una batería de 12 V alimenta resistencias de $2\\,\\Omega$ y $4\\,\\Omega$ en serie.

La resistencia equivalente es:

$$
R_{eq}=2+4=6\\,\\Omega.
$$

Por la ley de Ohm:

$$
I=\\frac{V}{R}=\\frac{12}{6}=2\\ \\mathrm{A}.
$$

La misma corriente atraviesa ambas resistencias. Las caídas de potencial son:

$$
V_1=IR_1=4\\ \\mathrm{V},\\qquad V_2=IR_2=8\\ \\mathrm{V}.
$$

La comprobación es $V_1+V_2=12$ V. Esa igualdad no solo valida la cuenta: muestra cómo se distribuye la energía por unidad de carga.

## Potencia y energía: la parte que suele quedar desconectada

La potencia eléctrica puede calcularse mediante:

$$
P=IV.
$$

También se relaciona con energía y tiempo:

$$
E=Pt.
$$

En una pregunta de coste energético, revisa si el tiempo está en segundos u horas y si la energía se expresa en julios o kWh. No mezcles unidades porque la fórmula “se parezca”.

## Cómo leer una gráfica corriente–voltaje

Antes de hablar de resistencia, observa si la relación es lineal. Un resistor óhmico a temperatura constante produce una recta; una lámpara de filamento muestra curvatura porque su temperatura y resistencia cambian; un diodo conduce principalmente en una dirección después de superar una zona característica.

Una descripción de examen debe vincular forma y causa: no basta con escribir “es curva”.

## Instrumentos y errores de montaje

El amperímetro se coloca en serie con el componente cuya corriente se mide. El voltímetro se conecta en paralelo entre sus extremos. Explica por qué: uno mide el flujo que atraviesa la rama; el otro compara energía por carga entre dos puntos.

## Pregunta de razonamiento

Dos lámparas idénticas están en paralelo. Una se rompe y abre su rama. ¿Qué ocurre con la otra? En el modelo ideal, sigue conectada a la misma diferencia de potencial y permanece encendida. La clave no es recordar la frase, sino reconocer que la otra rama continúa cerrada.

## Errores frecuentes y su antídoto

- **Miliamperios tratados como amperios:** escribe la conversión antes de sustituir.
- **Resistencias en paralelo sumadas directamente:** identifica nodos, no la apariencia del dibujo.
- **Voltaje y corriente intercambiados:** escribe la unidad junto a cada dato.
- **Gráfica descrita sin causa:** relaciona forma, temperatura o dirección de conducción.
- **Resultado sin comprobación:** verifica conservación de corriente o suma de voltajes según el montaje.

## Entrenamiento de examen en tres capas

Empieza con símbolos y unidades; continúa con problemas de una ecuación; termina con cuestiones de varios pasos que mezclen circuitos, potencia, energía y explicación. Después haz práctica por tema, una mezcla aleatoria y finalmente un examen cronometrado.

El campus virtual de Método Nebula organiza electricidad y magnetismo con teoría, ejemplos trabajados, ejercicios, preguntas de examen y revisión. Si quieres detectar si el bloqueo está en el concepto, el montaje o el cálculo, utiliza el botón de contacto y lo convertimos en un plan concreto.
`;export{e as default};
