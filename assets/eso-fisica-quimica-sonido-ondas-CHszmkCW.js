const e=`---
title: "Sonido y ondas en ESO: frecuencia, amplitud y velocidad sin confundir tono con volumen"
seoTitle: "Sonido y ondas en ESO: fórmulas, frecuencia y ejercicios"
date: "2026-10-08"
updated: "2026-11-09"
description: "Sonido y ondas en ESO: frecuencia, amplitud, velocidad, tono, eco, fórmulas y ejercicios resueltos."
tag: "Física ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "pau-fisica-ondas-resolver-problemas,eso-fisica-quimica-electricidad-circuitos,gravitacion-eso-ley-universal-peso-ejercicios"
image: "/assets/latex/wave-anatomy.svg"
---

Una gráfica de onda puede mostrar distancia o tiempo. Si no lees los ejes, es fácil llamar período a una longitud de onda o confundir amplitud con frecuencia.

> **Respuesta directa.** La frecuencia determina el tono; la amplitud se relaciona con la intensidad y el volumen percibido. La velocidad depende del medio y cumple $v=f\\lambda$. El sonido necesita un medio material para propagarse.

![Onda armónica con amplitud y longitud de onda](/assets/latex/wave-anatomy.svg)

## Magnitudes básicas

- Amplitud $A$: máxima separación del equilibrio.
- Longitud de onda $\\lambda$: distancia entre puntos en fase.
- Período $T$: tiempo de una oscilación.
- Frecuencia $f$: oscilaciones por segundo.

$$
f=\\frac1T,
\\qquad
v=f\\lambda.
$$

## Gráfica espacial y temporal

En una gráfica posición–desplazamiento, la separación entre crestas es $\\lambda$. En una gráfica tiempo–desplazamiento de un punto, la separación temporal entre máximos es $T$.

Escribe la unidad del eje horizontal antes de interpretar.

## Tono y volumen

Una frecuencia mayor produce un tono más agudo. Una amplitud mayor suele producir mayor intensidad. Duplicar amplitud no significa simplemente “doble volumen percibido”, porque intensidad y percepción no son lineales.

## Ejemplo

Una onda sonora de frecuencia 680 Hz se propaga a 340 m/s:

$$
\\lambda=\\frac vf=\\frac{340}{680}=0.50\\ \\mathrm{m}.
$$

Si pasa a otro medio, la fuente mantiene la frecuencia, pero velocidad y longitud de onda pueden cambiar.

## Eco y distancia

Si el sonido tarda $t$ en ir y volver:

$$
d=\\frac{vt}{2}.
$$

El factor 2 aparece porque el tiempo incluye ida y regreso.

### Ejemplo

Para un eco recibido tras $0.40$ s:

$$
d=\\frac{340(0.40)}2=68\\ \\mathrm{m}.
$$

## El sonido como onda mecánica

En aire, el sonido se propaga mediante compresiones y rarefacciones. Las partículas vibran alrededor de su posición; no viajan desde la fuente hasta el oído.

No hay sonido en el vacío, aunque sí pueden propagarse ondas electromagnéticas.

## Intensidad, distancia y decibelios

La energía emitida por una fuente puntual se reparte sobre superficies cada vez mayores. En un modelo ideal:

$$
I=\\frac{P}{4\\pi r^2}.
$$

Al duplicar la distancia, la intensidad se reduce a la cuarta parte. Esto no implica que el oído perciba exactamente “cuatro veces menos volumen”, porque la percepción sonora es aproximadamente logarítmica. El nivel sonoro se expresa en decibelios y una diferencia de nivel representa una razón de intensidades, no una resta directa de potencias.

## Medir la velocidad del sonido

Con dos micrófonos separados una distancia conocida $d$, puede medirse el retraso $\\Delta t$ con que llega un pulso:

$$
v=\\frac d{\\Delta t}.
$$

Una separación mayor reduce el porcentaje de incertidumbre asociado al tiempo, siempre que la señal siga siendo clara. Repetir, invertir la posición de los micrófonos y evitar ecos de paredes mejora el resultado.

También puede utilizarse resonancia en un tubo: las posiciones de resonancias consecutivas están separadas aproximadamente $\\lambda/2$. Con una frecuencia conocida, $v=f\\lambda$. Esta técnica enlaza una observación acústica con el modelo de onda estacionaria.

Comparar el resultado con 340 m/s solo tiene sentido indicando la temperatura, porque la velocidad del sonido en aire cambia con ella. Una discrepancia debe analizarse mediante incertidumbre y condiciones, no corrigiendo el número a mano.

## Errores frecuentes

- Identificar amplitud con tono.
- Leer $\\lambda$ en una gráfica temporal.
- Olvidar dividir entre dos en un eco.
- Cambiar frecuencia al cambiar de medio.
- Decir que las partículas avanzan con la onda.

## Método de comprobación

Revisa unidades: Hz para frecuencia, s para período, m para longitud y m/s para velocidad. Además, una frecuencia alta debe corresponder a un período pequeño.

El campus de Método Nebula reúne ondas, sonido y óptica con teoría, simulaciones conceptuales y ejercicios de ESO. Contacta para organizar el tema desde lectura de gráficas hasta problemas.
`;export{e as default};
