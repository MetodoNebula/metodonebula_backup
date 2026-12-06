const e=`---
title: "Electricidad y circuitos en ESO: entiende qué ocurre antes de usar la ley de Ohm"
seoTitle: "Electricidad y circuitos en ESO: ley de Ohm y ejercicios"
date: "2026-10-19"
updated: "2026-11-09"
description: "Electricidad y circuitos en ESO: corriente, voltaje, resistencia, serie, paralelo, ley de Ohm y ejercicios."
tag: "ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "ley-ohm-4-eso-ejercicios-resueltos,factores-conversion-3-eso-ejercicios-resueltos,gcse-physics-electricity-revision"
image: "/assets/latex/circuits-series-parallel.svg"
---

Un circuito no es un dibujo lleno de símbolos: es un camino cerrado en el que se transfiere energía. Si entiendes qué mide cada magnitud y qué cambia al conectar componentes, la ley de Ohm deja de ser una fórmula aislada.

![Circuitos en serie y paralelo con las magnitudes que permanecen iguales](/assets/latex/circuits-series-parallel.svg)

## Corriente, voltaje y resistencia

La corriente $I$ mide la carga que atraviesa un punto por unidad de tiempo y se expresa en amperios. La diferencia de potencial $V$ mide energía transferida por unidad de carga y se expresa en voltios. La resistencia $R$ mide oposición al paso de corriente y se expresa en ohmios.

La ley de Ohm es:

$$
V=IR.
$$

No indica automáticamente qué valor usar: primero debes saber entre qué puntos se mide el voltaje y por qué rama circula la corriente.

## Serie: un solo camino

En serie, la corriente es la misma en todos los componentes. El voltaje total se reparte y las resistencias se suman. Si una lámpara abre el circuito, deja de circular corriente por todo el montaje.

## Paralelo: varias ramas

En paralelo, cada rama conecta los mismos dos puntos y tiene el mismo voltaje. La corriente total se divide. Si una rama se abre, las otras pueden seguir funcionando.

Esta es la razón por la que las instalaciones domésticas no se conectan como una larga cadena de aparatos en serie.

## Ejemplo resuelto

Una pila de 9 V se conecta a una resistencia de $3\\,\\Omega$:

$$
I=\\frac{V}{R}=\\frac{9}{3}=3\\ \\mathrm{A}.
$$

Si añadimos otra resistencia de $6\\,\\Omega$ en serie:

$$
R_{eq}=3+6=9\\,\\Omega,
$$

y la corriente total pasa a:

$$
I=\\frac{9}{9}=1\\ \\mathrm{A}.
$$

La corriente disminuye porque la resistencia total aumenta manteniendo el mismo voltaje.

## Amperímetro y voltímetro

El amperímetro se coloca en serie para que lo atraviese la corriente de la rama. El voltímetro se conecta en paralelo entre los extremos del componente. Dibujar mal el instrumento revela que aún no está claro qué mide.

## Potencia y energía

La potencia eléctrica es:

$$
P=VI.
$$

La energía transferida durante un tiempo es:

$$
E=Pt.
$$

Comprueba las unidades: vatios, segundos y julios en el SI. Si se habla de consumo doméstico pueden aparecer kilovatios y horas.

## Seguridad y uso cotidiano

Un fusible o interruptor automático interrumpe el circuito cuando la corriente supera un valor seguro. La toma de tierra proporciona un camino de baja resistencia en caso de fallo. No memorices su nombre: explica qué riesgo reduce cada elemento.

## Errores frecuentes

- Confundir corriente con “cantidad almacenada”.
- Sumar resistencias en paralelo como si estuvieran en serie.
- Colocar el voltímetro en serie.
- No convertir miliamperios a amperios.
- Dar un resultado sin unidad.
- Explicar una lámpara más brillante solo con “tiene más electricidad”.

## Preguntas para comprobar comprensión

¿Qué ocurre con la corriente si duplicas la resistencia manteniendo $V$? Se reduce a la mitad en un componente óhmico. ¿Por qué dos ramas en paralelo tienen el mismo voltaje? Porque sus extremos están conectados a los mismos nodos. ¿Qué se conserva en una unión? La corriente total que entra es la que sale.

El campus virtual de Método Nebula desarrolla electricidad con conceptos, circuitos, ejemplos guiados, ejercicios y preguntas de examen. Si quieres saber si el bloqueo está en el dibujo, la fórmula o la interpretación, utiliza el botón de contacto.
`;export{e as default};
