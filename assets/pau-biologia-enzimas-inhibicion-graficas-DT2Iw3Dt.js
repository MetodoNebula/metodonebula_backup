const a=`---
title: "Biología PAU: enzimas, inhibición y gráficas de velocidad resueltas"
seoTitle: "Biología PAU: enzimas e inhibición con ejercicios"
date: "2026-12-05"
updated: "2026-12-05"
description: "Interpreta gráficas de actividad enzimática, saturación e inhibición competitiva y no competitiva con ejemplos para la PAU."
tag: "Biología PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-biologia-genetica-expresion-genica-ejercicios,gcse-biology-enzymes-required-practical-en,pau-quimica-cinetica-arrhenius-velocidad"
image: "/favicon.svg"
---

Una gráfica de actividad enzimática se interpreta relacionando lo que se mide con el mecanismo propuesto. Antes de explicar una curva, comprueba los ejes, las unidades y qué variables se han mantenido constantes.

## Sustrato y saturación

Si aumenta la concentración de sustrato y se mantiene fija la cantidad de enzima, la velocidad inicial suele aumentar y después aproximarse a una meseta. A concentraciones elevadas, una gran proporción de centros activos está ocupada: añadir sustrato produce cada vez menos incremento de velocidad.

En el modelo de Michaelis–Menten, bajo sus hipótesis,

$$v=\\frac{V_{\\max}[S]}{K_m+[S]}.$$

Cuando $[S]=K_m$, se obtiene $v=V_{\\max}/2$. Por ejemplo, si $V_{\\max}=80\\,\\mu\\text{mol/min}$ y $K_m=2\\,\\text{mmol/L}$, con $[S]=6\\,\\text{mmol/L}$ la velocidad prevista es $80\\cdot6/(2+6)=60\\,\\mu\\text{mol/min}$. Las concentraciones de $S$ y $K_m$ deben expresarse en las mismas unidades.

## Comparar inhibidores sin memorizar solo nombres

En el modelo reversible competitivo, el inhibidor compite con el sustrato por la enzima libre. La $V_{\\max}$ estimada no cambia y el $K_m$ aparente aumenta: se necesita más sustrato para alcanzar la mitad de esa velocidad máxima.

En la inhibición reversible no competitiva **pura**, el inhibidor se une con la misma afinidad a la enzima libre y al complejo enzima-sustrato. Disminuye $V_{\\max}$ y $K_m$ permanece constante. En una inhibición mixta general pueden cambiar ambos parámetros; no toda unión fuera del centro activo garantiza el caso puro.

Supón una enzima con $V_{\\max}=80$ y $K_m=2$. Si con un inhibidor la meseta sigue en 80 pero la mitad se alcanza a $[S]=4$, el resultado es compatible con inhibición competitiva. Si la meseta baja a 40 y la mitad se alcanza a $[S]=2$, es compatible con el modelo no competitivo puro. Para atribuir un mecanismo hacen falta datos y controles suficientes.

## Temperatura, pH y diseño experimental

La velocidad puede subir al aumentar la temperatura hasta un intervalo óptimo y caer después por pérdida de estructura funcional. El óptimo depende de la enzima y de las condiciones del ensayo: no existe una temperatura universal. El pH puede alterar cargas y estructura; explica cómo eso afecta a la unión o a la catálisis, sin afirmar que cualquier cambio destruye necesariamente la enzima.

En un experimento de pH, usa tampones, mantén temperatura, concentración de enzima y sustrato y tiempo de medida, y toma varias mediciones. La velocidad inicial se obtiene del cambio de producto por unidad de tiempo en el tramo inicial, no de la cantidad final aislada. Repite y compara la dispersión antes de atribuir pequeñas diferencias al tratamiento.
`;export{a as default};
