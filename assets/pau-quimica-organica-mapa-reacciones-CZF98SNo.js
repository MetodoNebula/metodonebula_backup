const a=`---
title: "Química orgánica PAU: ejercicios resueltos de reacciones, isomería y síntesis"
seoTitle: "Química orgánica PAU: ejercicios resueltos"
date: "2026-10-17"
updated: "2026-10-31"
description: "Organiza las reacciones orgánicas de PAU por grupo funcional, enlace que cambia, reactivo y tipo de reacción con ejemplos razonados."
tag: "PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-quimica-equilibrio-quimico-estudiar,bachillerato-fisica-quimica-mol-estequiometria"
image: "/assets/latex/organic-reaction-map.svg"
---

La química orgánica de PAU se vuelve inabarcable cuando se memoriza como una lista de flechas independientes. En realidad, casi todas las preguntas se ordenan con tres decisiones: **qué grupo funcional tengo, qué enlace debe cambiar y qué reactivo permite ese cambio**.

![Mapa minimalista de transformaciones de un alqueno hacia alcano, halogenoalcano, alcohol y polímero](/assets/latex/organic-reaction-map.svg)

## Leer primero la estructura

Antes de nombrar una reacción, localiza el grupo funcional:

- $\\mathrm{C=C}$: alqueno.
- $\\mathrm{-OH}$: alcohol.
- $\\mathrm{-CHO}$: aldehído.
- $\\mathrm{>C=O}$: cetona.
- $\\mathrm{-COOH}$: ácido carboxílico.
- $\\mathrm{-COO-}$: éster.
- $\\mathrm{C-X}$: derivado halogenado.

Después compara reactivo y producto. Si desaparece un doble enlace y aparecen dos enlaces simples, probablemente hay una adición. Si una molécula elimina un grupo pequeño y forma un doble enlace, es una eliminación.

## Adiciones al doble enlace

El enlace $\\pi$ de un alqueno puede romperse para formar dos enlaces nuevos.

Hidrogenación:

$$
\\mathrm{CH_2=CH_2+H_2\\rightarrow CH_3-CH_3}.
$$

Hidratación:

$$
\\mathrm{CH_2=CH_2+H_2O\\rightarrow CH_3-CH_2OH}.
$$

Adición de haluro de hidrógeno:

$$
\\mathrm{CH_3-CH=CH_2+HBr\\rightarrow productos\\ de\\ adición}.
$$

En alquenos asimétricos, la orientación puede justificarse con la regla de Markovnikov en el nivel donde se exija: el hidrógeno se incorpora preferentemente al carbono que ya tiene más hidrógenos.

## Eliminación: el camino inverso

Un alcohol puede deshidratarse y formar un alqueno:

$$
\\mathrm{CH_3-CH_2OH\\rightarrow CH_2=CH_2+H_2O}.
$$

No basta con escribir el producto: hay que comprobar que el carbono conserva cuatro enlaces y que la ecuación mantiene todos los átomos.

## Oxidación de alcoholes

Un alcohol primario se oxida primero a aldehído y después a ácido carboxílico:

$$
\\mathrm{R-CH_2OH\\rightarrow R-CHO\\rightarrow R-COOH}.
$$

Un alcohol secundario se oxida a cetona:

$$
\\mathrm{R-CHOH-R'\\rightarrow R-CO-R'}.
$$

Un alcohol terciario no tiene el hidrógeno necesario en el carbono funcional para esta oxidación sencilla. Esta conclusión debe salir de la estructura, no de contar carbonos totales.

## Esterificación

Ácido carboxílico y alcohol forman éster y agua:

$$
\\mathrm{R-COOH+R'-OH\\rightleftharpoons R-COO-R'+H_2O}.
$$

Es una reacción de condensación y reversible. Para nombrar el éster, identifica la parte procedente del ácido y el grupo alquilo procedente del alcohol.

## Polimerización por adición

Muchos monómeros de alqueno se unen al abrir su doble enlace:

$$
n\\,\\mathrm{CH_2=CHX}\\rightarrow[-\\mathrm{CH_2-CHX}-]_n.
$$

La unidad repetitiva debe mostrar enlaces abiertos a ambos lados y conservar todos los sustituyentes del monómero.

## Ejercicio de ruta sintética

Una ruta representativa conecta el eteno con el etanoato de etilo.

La primera etapa es la hidratación del eteno para obtener etanol. La oxidación de una parte de ese alcohol produce ácido etanoico. Finalmente, la esterificación entre el ácido y el etanol restante conduce al etanoato de etilo.

La ruta no se memoriza completa: se construye conectando grupos funcionales compatibles.

## Segundo ejercicio resuelto: isómeros de posición

Escribe dos alcoholes de fórmula molecular $\\mathrm{C_3H_8O}$ que sean isómeros de posición.

El esqueleto de tres carbonos puede situar el grupo $-OH$ en el carbono 1 o en el 2:

$$
\\mathrm{CH_3CH_2CH_2OH}\\quad\\text{propan-1-ol},
$$

$$
\\mathrm{CH_3CHOHCH_3}\\quad\\text{propan-2-ol}.
$$

Comparten fórmula molecular y grupo funcional, pero cambia la posición del grupo hidroxilo.

## Tercer ejercicio resuelto: identificar la transformación

El propan-1-ol se calienta con un agente oxidante acidificado. Al controlar la oxidación puede obtenerse propanal; con oxidación posterior se forma ácido propanoico:

$$
\\mathrm{CH_3CH_2CH_2OH\\rightarrow CH_3CH_2CHO\\rightarrow CH_3CH_2COOH}.
$$

El alcohol primario pasa primero a aldehído y después a ácido carboxílico. La longitud de la cadena permanece constante; cualquier producto con dos o cuatro carbonos indicaría una transformación no justificada.

## Cómo justificar una respuesta

Una respuesta rigurosa incluye:

1. Nombre o fórmula del reactivo orgánico inicial.
2. Reactivo inorgánico o condición relevante.
3. Fórmula del producto principal.
4. Tipo de reacción.
5. Comprobación de átomos y valencias.

## Errores frecuentes

- Cambiar la longitud de la cadena sin que la reacción lo permita.
- Dibujar un carbono con cinco enlaces.
- Confundir sustitución con adición.
- Oxidar un alcohol secundario hasta ácido carboxílico sin ruptura de cadena.
- Olvidar el agua en una esterificación.
- Escribir el polímero conservando el doble enlace del monómero.

El campus virtual de Método Nebula desarrolla nomenclatura, isomería y un mapa completo de adición, eliminación, sustitución, oxidación, esterificación y polimerización con problemas PAU. El botón de contacto permite solicitar una ruta para reconstruir transformaciones a partir de la estructura.
`;export{a as default};
