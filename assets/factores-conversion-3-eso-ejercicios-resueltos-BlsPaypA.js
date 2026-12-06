const e=`---
title: Factores de conversión en 3.º ESO: ejercicios resueltos
seoTitle: "Factores de conversión 3.º ESO: ejercicios resueltos"
date: 2026-11-05
updated: 2026-11-05
description: Aprende a usar factores de conversión en 3.º ESO para cambiar unidades sin perder magnitudes, con ejercicios resueltos paso a paso.
tag: Física y Química ESO
category: Física y Química
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: fisica-y-quimica-como-plantear-problemas,mru-eso-movimiento-rectilineo-uniforme-ejercicios,mrua-eso-movimiento-rectilineo-uniformemente-acelerado-ejercicios
image: /favicon.svg
---

Un factor de conversión es una fracción que vale uno porque el numerador y el denominador representan la misma cantidad con unidades diferentes. Sirve para cambiar unidades manteniendo el valor físico de la magnitud.

> **Respuesta directa.** Escribe la medida con su unidad y multiplica por una fracción equivalente a uno. Coloca la unidad que quieres eliminar en el denominador y la unidad final en el numerador. Al simplificar las unidades debe quedar exactamente la unidad pedida.

## Equivalencias básicas

Algunas conversiones frecuentes son

$$
1\\text{ km}=1000\\text{ m},
\\qquad
1\\text{ h}=3600\\text{ s},
\\qquad
1\\text{ g}=10^{-3}\\text{ kg}.
$$

De \\(1\\text{ km}=1000\\text{ m}\\) salen dos factores válidos:

$$
\\frac{1000\\text{ m}}{1\\text{ km}}
\\qquad\\text{y}\\qquad
\\frac{1\\text{ km}}{1000\\text{ m}}.
$$

No se elige por memoria: se elige el que cancela la unidad que no quieres conservar.

## Ejemplo 1 — kilómetros a metros

Convierte \\(3{,}6\\text{ km}\\) a metros:

$$
3{,}6\\text{ km}\\cdot\\frac{1000\\text{ m}}{1\\text{ km}}
=3600\\text{ m}.
$$

La unidad km se simplifica. El resultado es

$$
\\boxed{3600\\text{ m}}.
$$

## Ejemplo 2 — velocidad de km/h a m/s

Convierte \\(72\\text{ km/h}\\) a m/s:

$$
72\\frac{\\text{km}}{\\text{h}}
\\cdot\\frac{1000\\text{ m}}{1\\text{ km}}
\\cdot\\frac{1\\text{ h}}{3600\\text{ s}}.
$$

Se simplifican km y h:

$$
72\\cdot\\frac{1000}{3600}\\frac{\\text{m}}{\\text{s}}
=\\boxed{20\\text{ m/s}}.
$$

Este cambio es esencial en problemas de movimiento. Consulta las guías de [MRU](/blog/mru-eso-movimiento-rectilineo-uniforme-ejercicios/) y [MRUA](/blog/mrua-eso-movimiento-rectilineo-uniformemente-acelerado-ejercicios/) para aplicar unidades dentro de una ecuación física.

## Ejemplo 3 — unidades cuadradas

Convierte \\(2{,}5\\text{ m}^2\\) a cm². Como

$$
1\\text{ m}=100\\text{ cm},
$$

hay que elevar el factor completo al cuadrado:

$$
2{,}5\\text{ m}^2\\cdot
\\left(\\frac{100\\text{ cm}}{1\\text{ m}}\\right)^2
=2{,}5\\cdot10000\\text{ cm}^2.
$$

Por tanto,

$$
\\boxed{25000\\text{ cm}^2}.
$$

No basta multiplicar por 100: esa conversión sería correcta para longitud, no para superficie.

## Ejemplo 4 — densidad

Convierte \\(1{,}2\\text{ g/cm}^3\\) a kg/m³:

$$
1{,}2\\frac{\\text{g}}{\\text{cm}^3}
\\cdot\\frac{1\\text{ kg}}{1000\\text{ g}}
\\cdot\\left(\\frac{100\\text{ cm}}{1\\text{ m}}\\right)^3.
$$

Al simplificar,

$$
1{,}2\\cdot\\frac{100^3}{1000}\\frac{\\text{kg}}{\\text{m}^3}
=\\boxed{1200\\text{ kg/m}^3}.
$$

Las unidades cúbicas requieren especial cuidado porque el factor se eleva al cubo.

## Errores frecuentes

- **Colocar el factor al revés.** Si la unidad no se cancela, invierte la fracción.
- **Convertir el número sin escribir unidades.** Las unidades muestran si el procedimiento es correcto.
- **Olvidar cuadrados o cubos.** En áreas y volúmenes, eleva también el factor de conversión.
- **Mezclar magnitudes.** No se convierten metros en segundos: solo unidades de la misma magnitud.

## Ejercicios propuestos

1. Convierte \\(0{,}75\\text{ kg}\\) a gramos.
2. Convierte \\(15\\text{ m/s}\\) a km/h.
3. Convierte \\(4\\text{ cm}^3\\) a m³.
4. Convierte \\(250\\text{ mL}\\) a litros.

## Soluciones

1. \\(750\\text{ g}\\).
2. \\(54\\text{ km/h}\\).
3. \\(4\\cdot10^{-6}\\text{ m}^3\\).
4. \\(0{,}25\\text{ L}\\).

## Resumen práctico

Los factores de conversión funcionan porque las unidades se comportan como símbolos algebraicos: deben cancelarse hasta que solo quede la unidad buscada. Escribe siempre los pasos, especialmente en áreas, volúmenes y magnitudes compuestas.

Si quieres practicar problemas de Física y Química con unidades, modelos y comprobaciones, consulta las [clases particulares de Física](/clases-particulares/fisica-ingenieria/).
`;export{e as default};
