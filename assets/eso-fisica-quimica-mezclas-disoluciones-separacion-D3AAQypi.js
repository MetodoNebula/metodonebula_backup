const e=`---
title: "Mezclas y disoluciones en ESO: cómo elegir filtración, destilación o cromatografía con criterio"
seoTitle: "Mezclas y disoluciones en ESO: métodos de separación"
date: "2026-10-27"
updated: "2026-11-09"
description: "Mezclas y disoluciones en ESO: filtración, decantación, destilación y cromatografía explicadas con ejercicios."
tag: "ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "eso-fisica-quimica-formulacion-inorganica,bachillerato-fisica-quimica-mol-estequiometria"
image: "/assets/latex/separation-method-map.svg"
---

Elegir un método de separación no consiste en asociar “arena” con filtración o “tinta” con cromatografía. La pregunta científica es: **¿qué propiedad física distingue a los componentes de la mezcla?** Tamaño de partícula, punto de ebullición, densidad, solubilidad o afinidad permiten justificar el procedimiento.

![Mapa de elección de métodos de separación según tamaño, ebullición o afinidad](/assets/latex/separation-method-map.svg)

## Sustancia pura y mezcla

Una sustancia pura tiene composición definida y propiedades características. Una mezcla contiene dos o más sustancias en proporciones variables.

- Mezcla heterogénea: se distinguen fases o regiones diferentes.
- Mezcla homogénea o disolución: presenta aspecto y composición uniformes a escala macroscópica.

Que una mezcla sea transparente no significa que sea una sustancia pura. El agua salada puede ser transparente y seguir conteniendo dos componentes.

## Filtración: diferencia de tamaño y fase

La filtración separa un sólido insoluble de un líquido. El filtro permite pasar al líquido y a partículas suficientemente pequeñas; retiene el residuo sólido.

Arena y agua pueden separarse así. Sal disuelta y agua no, porque los iones hidratados atraviesan el papel con el disolvente. “Sólido” no basta: debe ser insoluble y formar una fase separada.

## Decantación y separación por densidad

La decantación aprovecha que dos fases inmiscibles o un sólido sedimentado tienen densidades distintas. Un embudo de decantación separa líquidos inmiscibles, como aceite y agua, controlando la salida de la fase inferior.

No funciona bien para dos líquidos miscibles, porque no forman capas estables.

## Evaporación y cristalización

Evaporar el disolvente permite recuperar un soluto sólido. Si se quiere obtener cristales más puros y bien formados, se concentra la disolución y se deja enfriar o evaporar lentamente.

La evaporación a sequedad puede degradar sustancias sensibles al calor y no recupera el disolvente. La elección depende del objetivo experimental.

## Destilación: diferencia de volatilidad

La destilación simple calienta una mezcla y condensa el vapor del componente más volátil. Puede recuperar un disolvente de una disolución o separar líquidos con puntos de ebullición suficientemente diferentes.

La destilación fraccionada añade una columna que permite múltiples ciclos de vaporización y condensación, mejorando la separación de líquidos con puntos de ebullición cercanos.

El termómetro debe medir la temperatura del vapor que entra en el condensador, no la del líquido del matraz sin más.

## Cromatografía: afinidad entre dos fases

En paper chromatography, los componentes se reparten entre una fase estacionaria y una fase móvil. Los que tienen mayor afinidad por el disolvente avanzan más; los que interaccionan más con el papel avanzan menos.

$$
R_f=\\frac{\\text{distancia recorrida por la sustancia}}{\\text{distancia recorrida por el frente del disolvente}}.
$$

$R_f$ está entre 0 y 1 si ambas distancias se miden desde la misma línea de origen. Se comparan valores solo bajo condiciones equivalentes.

## Concentración de una disolución

En concentración en masa:

$$
c=\\frac{m_{\\text{soluto}}}{V_{\\text{disolución}}}.
$$

Si se disuelven 12 g de sal hasta obtener 300 mL de disolución:

$$
c=\\frac{12}{0,300}=40\\ \\mathrm{g/L}.
$$

El volumen es el de la disolución final, no necesariamente el volumen inicial de disolvente.

## Diseñar una separación completa

Para una mezcla de limaduras de hierro, arena y sal:

La separación comienza retirando el hierro mediante magnetismo. El agua disuelve después la sal, pero no la arena. La filtración retiene la arena como residuo y deja pasar la disolución salina. Por último, la evaporación o cristalización del filtrado permite recuperar la sal.

Cada etapa elimina un componente aprovechando una propiedad distinta. El orden importa: filtrar antes de disolver la sal no separaría sal y arena.

## Errores frecuentes

- Llamar sustancia pura a cualquier material transparente.
- Intentar filtrar un soluto disuelto.
- Confundir evaporación con ebullición obligatoria.
- Colocar la mancha de cromatografía dentro del disolvente.
- Calcular $R_f$ con distancias desde puntos diferentes.
- Elegir un método sin nombrar la propiedad física que lo hace funcionar.

El campus virtual de Método Nebula desarrolla materia, mezclas, disoluciones, concentración y técnicas de separación con teoría, experimentos razonados, ejercicios y preguntas competenciales. El botón de contacto permite solicitar una ruta centrada en el diseño y la justificación del procedimiento.
`;export{e as default};
