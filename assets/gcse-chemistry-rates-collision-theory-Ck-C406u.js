const e=`---
title: "Química GCSE: velocidad de reacción y teoría de colisiones para explicar cualquier gráfica"
seoTitle: "Química GCSE: velocidad de reacción y colisiones"
date: "2026-09-23"
updated: "2026-09-23"
description: "Domina velocidad de reacción en Química GCSE: teoría de colisiones, temperatura, concentración, superficie, catalizadores y gráficas."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-equations-moles-revision,gcse-chemistry-acids-bases-salts,gcse-chemistry-electrolysis-electrode-products"
image: "/assets/latex/collision-theory-rate.svg"
language: "es"
translation: "gcse-chemistry-rates-collision-theory-en"
---

Decir que una reacción ocurre “más rápido porque las partículas se mueven más” solo explica una parte. La teoría de colisiones exige dos condiciones: las partículas deben chocar y el choque debe tener energía suficiente para superar la energía de activación.

> **Respuesta directa.** La velocidad aumenta si crece el número de colisiones eficaces por segundo. Temperatura, concentración, presión y superficie modifican las colisiones; un catalizador proporciona una ruta alternativa con menor energía de activación y no se consume globalmente.

![Distribución de energías y energías de activación con y sin catalizador](/assets/latex/collision-theory-rate.svg)

## Qué mide la velocidad

Puede expresarse mediante desaparición de reactivo o formación de producto:

$$
\\text{velocidad}=\\frac{\\text{cambio de cantidad}}{\\text{tiempo}}.
$$

En un experimento puede medirse volumen de gas, pérdida de masa, cambio de color o concentración. La unidad depende de la magnitud: por ejemplo, $\\mathrm{cm^3/s}$ o $\\mathrm{mol\\,dm^{-3}\\,s^{-1}}$.

## Concentración y presión

Una concentración mayor coloca más partículas por unidad de volumen. La frecuencia de colisión aumenta y, si la distribución de energías no cambia, también aumenta el número de colisiones eficaces por segundo.

En gases, elevar la presión reduciendo el volumen produce el mismo efecto: las partículas quedan más próximas. No conviene decir que cada partícula “tiene más energía”, porque presión o concentración por sí solas no aumentan necesariamente la energía cinética media.

## Superficie de contacto

Un sólido pulverizado expone más partículas al reactivo que un bloque de la misma masa. Por eso aumenta la frecuencia de colisión en la interfaz.

La cantidad final de producto no cambia si la masa y el reactivo limitante son iguales. Cambia el tiempo necesario. En una gráfica de volumen de gas frente a tiempo, la curva con polvo tiene mayor pendiente inicial, pero alcanza la misma meseta.

## Temperatura: la explicación completa

Al aumentar la temperatura:

1. las partículas se mueven más deprisa y chocan más frecuentemente;
2. una fracción mucho mayor posee energía $E\\geq E_a$.

El segundo efecto suele ser decisivo. La distribución se ensancha y desplaza, por lo que el área a la derecha de $E_a$ aumenta. Una respuesta que solo menciona más colisiones puede perder el punto referido a energía.

## Catalizadores

Un catalizador reduce $E_a$ mediante una ruta alternativa. A una temperatura dada, aumenta la fracción de colisiones que pueden reaccionar. No modifica la energía de reactivos y productos ni la cantidad final determinada por la estequiometría.

En una reacción reversible, acelera ambos sentidos. El equilibrio se alcanza antes, pero su posición no cambia por añadir catalizador.

## Leer una gráfica de reacción

La pendiente instantánea representa la velocidad. Al principio suele ser mayor porque la concentración de reactivos es alta. La curva se aplana cuando el reactivo limitante se agota.

Si se obtienen 60 $\\mathrm{cm^3}$ de gas en 40 s, la velocidad media es:

$$
\\frac{60}{40}=1.5\\ \\mathrm{cm^3/s}.
$$

La velocidad inicial no se calcula necesariamente con esos dos extremos: se traza una tangente cerca de $t=0$ y se calcula su gradiente.

## Diseñar un experimento válido

Para estudiar concentración con ácido y carbonato:

- cambia solo la concentración;
- mantén volumen total, masa y superficie del sólido, y temperatura;
- recoge el gas con jeringa o mide pérdida de masa;
- repite cada condición y calcula una media;
- decide un criterio común, como tiempo para producir 30 $\\mathrm{cm^3}$.

Si se utiliza tiempo para alcanzar una cantidad fija, una medida sencilla de velocidad relativa es $1/t$. Debe explicarse por qué un tiempo menor significa mayor velocidad.

## Errores frecuentes

- Confundir velocidad con cantidad final de producto.
- Afirmar que un catalizador aumenta el rendimiento.
- Decir que la concentración aumenta la energía de las partículas.
- Comparar experimentos cambiando dos variables a la vez.
- Calcular una pendiente sin unidades.

## Practicar explicaciones que sí puntúan

El campus virtual de Método Nebula combina teoría de partículas, gráficas, prácticas y preguntas GCSE graduadas. Cada factor se trabaja con la cadena causa–colisión–resultado y con modelos de respuesta. Utiliza el botón de contacto si quieres acceder a este entrenamiento junto con moles, energía química y equilibrio.
`;export{e as default};
