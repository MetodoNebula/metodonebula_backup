const e=`---
title: "Física GCSE: curvas de calentamiento, calor específico y cambios de estado sin mezclar fórmulas"
seoTitle: "Física GCSE: curvas de calentamiento y cambios de estado"
date: "2026-10-12"
updated: "2026-10-12"
description: "Entiende curvas de calentamiento GCSE, capacidad térmica específica, calor latente, partículas y conservación de la energía."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-energy-work-power-efficiency,gcse-physics-waves-refraction,gcse-physics-forces-exam-questions"
image: "/assets/latex/gcse-heating-curve.svg"
language: "es"
translation: "gcse-physics-thermal-heating-curves-en"
---

En una curva de calentamiento, una línea horizontal no significa que haya dejado de entrar energía. Significa que esa energía está cambiando la organización de las partículas en lugar de aumentar su temperatura.

> **Respuesta directa.** Usa $Q=mc\\Delta T$ cuando cambia la temperatura dentro de un mismo estado y $Q=mL$ durante un cambio de estado. En una meseta, la temperatura permanece constante aunque la energía interna aumente.

![Curva de calentamiento con tramos inclinados y mesetas de cambio de estado](/assets/latex/gcse-heating-curve.svg)

## Temperatura y energía interna

La temperatura se relaciona con la energía cinética media de las partículas. La energía interna incluye energía cinética y energía potencial asociada a sus interacciones.

Calentar un sólido suele aumentar la vibración de sus partículas. Durante la fusión, la energía se emplea en vencer parcialmente las fuerzas que mantienen la estructura.

## Tramos inclinados

Si no cambia el estado:

$$
Q=mc\\Delta T.
$$

$m$ es masa, $c$ capacidad térmica específica y $\\Delta T$ cambio de temperatura.

### Ejemplo

Calentar $0.50$ kg de agua $20^\\circ$C con $c=4200\\ \\mathrm{J\\,kg^{-1}\\,^\\circ C^{-1}}$ requiere:

$$
Q=0.50\\times4200\\times20=42000\\ \\mathrm{J}.
$$

## Mesetas

Durante fusión o ebullición:

$$
Q=mL.
$$

$L$ es el calor latente específico. La energía cambia la separación y energía potencial de las partículas, no su energía cinética media; por eso la temperatura permanece constante.

## Potencia y tiempo

Para un calentador de potencia $P$:

$$
E=Pt.
$$

Si se transfieren $42000$ J con un calentador de 700 W, el tiempo ideal es:

$$
t=\\frac{42000}{700}=60\\ \\mathrm{s}.
$$

En la práctica será mayor si hay pérdidas al entorno.

## Pendiente de la gráfica

Con potencia constante, una pendiente grande significa que la temperatura cambia rápidamente. Para la misma masa y potencia, una sustancia con menor $c$ presenta mayor pendiente.

La longitud de una meseta depende de la energía requerida para el cambio de estado y de la potencia suministrada.

## Eficiencia y energía que no llega a la muestra

Si el calentador consume energía eléctrica $E_{\\rm in}=Pt$ pero solo una fracción calienta la muestra:

$$
\\eta=\\frac{E_{\\rm útil}}{E_{\\rm in}}.
$$

Para suministrar 42 000 J útiles con una eficiencia del 70 %, se necesitan:

$$
E_{\\rm in}=\\frac{42000}{0.70}=60000\\ \\mathrm J.
$$

Con 700 W, el tiempo sería $60000/700\\approx86$ s, no 60 s. La energía restante calienta el recipiente y el entorno; no desaparece.

## Experimento para determinar $c$

Mide la masa del bloque, introduce un calentador y un termómetro en contacto térmico y registra la temperatura mientras se conoce la potencia eléctrica. Si el calentamiento dura $t$:

$$
c=\\frac{Pt}{m\\Delta T}.
$$

El aislamiento y una tapa reducen pérdidas. El bloque debe estar seco y los sensores bien ajustados; un espacio de aire aumenta la resistencia térmica. Tomar muchas medidas permite representar energía transferida frente a temperatura: el gradiente es $mc$.

El valor experimental suele salir demasiado alto si se atribuye al bloque toda la energía eléctrica cuando parte se escapa. Una evaluación completa identifica la dirección del efecto, no solo enumera “pérdidas de calor”.

## Errores frecuentes

- Usar $Q=mc\\Delta T$ durante una meseta.
- Afirmar que la energía interna es constante porque la temperatura no cambia.
- Confundir $c$ con $L$.
- Introducir masa en gramos.
- Suponer eficiencia del 100 % cuando el enunciado menciona pérdidas.

## Respuesta de partículas

Una explicación completa nombra energía, movimiento, separación y fuerzas. “Las partículas se expanden” es impreciso: normalmente aumenta su separación; las partículas no crecen.

El campus de Método Nebula desarrolla energía térmica, partículas, cambios de estado y transferencia de calor con teoría y preguntas GCSE. Contacta para practicar cálculos y explicaciones científicas en un mismo plan.
`;export{e as default};
