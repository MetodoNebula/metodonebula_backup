const e=`---
title: "Enlace químico PAU: geometría molecular, polaridad y fuerzas intermoleculares con una sola lógica"
seoTitle: "Geometría molecular y polaridad PAU: VSEPR, Lewis y ejercicios"
date: "2026-09-25"
updated: "2026-11-09"
description: "Geometría molecular y polaridad PAU: Lewis, VSEPR, hibridación, fuerzas intermoleculares y ejercicios."
tag: "PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-quimica-estructura-atomica-configuracion,bachillerato-quimica-periodicidad-configuracion,pau-quimica-organica-mapa-reacciones"
image: "/assets/latex/molecular-geometry-vsepr.svg"
---

Los ejercicios de enlace químico parecen una lista de excepciones cuando se intenta adivinar la polaridad o el punto de ebullición. En realidad, existe una cadena de razonamiento: electrones de valencia, estructura de Lewis, geometría, polaridad, fuerzas y propiedad macroscópica.

> **Respuesta directa.** Dibuja Lewis, cuenta regiones electrónicas alrededor del átomo central, aplica repulsión de pares y analiza si los dipolos de enlace se cancelan. Después identifica las fuerzas entre partículas; no confundas un enlace covalente dentro de una molécula con una fuerza intermolecular.

![Geometrías ideales AX2, AX3 y AX4 con sus ángulos](/assets/latex/molecular-geometry-vsepr.svg)

## Primero: estructura de Lewis

1. Suma electrones de valencia y ajusta por la carga.
2. Elige átomo central, normalmente el menos electronegativo salvo hidrógeno.
3. Une con enlaces sencillos.
4. Completa octetos externos.
5. Coloca electrones restantes en el átomo central.
6. Si falta octeto, forma enlaces múltiples y compara cargas formales.

La carga formal puede calcularse como:

$$
CF=V-N-\\frac{B}{2},
$$

donde $V$ son electrones de valencia, $N$ no enlazantes y $B$ electrones compartidos.

## Geometría mediante VSEPR

Cada enlace sencillo, doble o triple cuenta como una región electrónica. Los pares libres también cuentan y repelen con mayor intensidad:

$$
\\text{par libre–par libre}>\\text{par libre–enlace}>\\text{enlace–enlace}.
$$

- $AX_2$: lineal, $180^\\circ$.
- $AX_3$: trigonal plana, $120^\\circ$.
- $AX_4$: tetraédrica, aproximadamente $109.5^\\circ$.

En $NH_3$ hay cuatro regiones, pero una es un par libre: la geometría molecular es piramidal trigonal y el ángulo disminuye respecto al tetraédrico ideal. En $H_2O$, dos pares libres producen geometría angular.

## Polaridad: enlace y molécula no son lo mismo

Un enlace es polar si existe diferencia de electronegatividad. La molécula será polar solo si la suma vectorial de sus dipolos no se cancela.

$CO_2$ contiene enlaces polares, pero su geometría lineal y simétrica cancela los dipolos. $H_2O$ es angular y los dipolos no se cancelan, por lo que es polar. La frase “tiene enlaces polares, luego es polar” está incompleta.

## Fuerzas intermoleculares

- **Dispersión de London:** existe entre todas las partículas y aumenta con polarizabilidad y superficie de contacto.
- **Dipolo–dipolo:** aparece entre moléculas polares.
- **Puente de hidrógeno:** requiere H enlazado a N, O o F y un par libre disponible en otra partícula.

Romper fuerzas intermoleculares cambia el estado físico; romper enlaces intramoleculares cambia la identidad química. Al hervir agua no se rompen enlaces O–H, se vencen interacciones entre moléculas.

## Ejemplo comparativo

$CH_4$ y $NH_3$ tienen masas molares próximas. $CH_4$ es tetraédrico y apolar; solo presenta dispersión. $NH_3$ es piramidal, polar y forma puentes de hidrógeno. Por eso cabe esperar un punto de ebullición mayor para el amoniaco.

Una comparación completa menciona tipo de partícula, fuerza dominante y energía necesaria para separarlas. Decir únicamente “es más polar” no conecta con la propiedad.

## Sólidos y conductividad

- Los metales conducen por electrones deslocalizados.
- Los sólidos iónicos no conducen porque los iones están fijos; fundidos o disueltos sí pueden hacerlo.
- Las sustancias moleculares suelen tener puntos de fusión bajos y no conducen.
- Las redes covalentes presentan enlaces fuertes extendidos y puntos de fusión altos; grafito es una excepción conductora por sus electrones deslocalizados.

## Errores frecuentes

- Contar un doble enlace como dos regiones VSEPR.
- Omitir pares libres al decidir geometría.
- Confundir geometría electrónica y molecular.
- Asignar puente de hidrógeno a cualquier molécula con hidrógeno.
- Explicar un punto de ebullición rompiendo enlaces covalentes.

## Convertir el mapa en respuestas PAU

El campus virtual de Método Nebula enlaza estructura atómica, enlace, periodicidad y orgánica en una secuencia común. Incluye teoría, ejercicios de Lewis, comparaciones de propiedades y modelos PAU resueltos con el nivel de justificación exigido. El botón de contacto permite entrar en una ruta donde cada respuesta se corrige por razonamiento, no solo por resultado.
`;export{e as default};
