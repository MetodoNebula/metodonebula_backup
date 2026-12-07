const a=`---
title: "Biología PAU: enzimas, inhibición y gráficas de velocidad resueltas"
seoTitle: "Biología PAU: enzimas e inhibición con ejercicios"
date: "2026-12-05"
updated: "2026-12-07"
description: "Interpreta gráficas de actividad enzimática, saturación e inhibición competitiva y no competitiva con ejercicios resueltos para la PAU."
tag: "Biología PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-biologia-genetica-expresion-genica-ejercicios,gcse-biology-enzymes-required-practical-en,pau-quimica-cinetica-arrhenius-velocidad,pau-fisica-graficas-datos-incertidumbre"
image: "/favicon.svg"
---

Una gráfica de actividad enzimática se interpreta relacionando lo que se mide con el mecanismo propuesto. Antes de explicar una curva, comprueba los ejes, las unidades y qué variables se han mantenido constantes.

> **Respuesta directa.** Para identificar un tipo de inhibición necesitas dos datos, no uno: la **meseta** ($V_{\\max}$) y la **concentración de sustrato a la que se alcanza la mitad de esa meseta** ($K_m$). Si baja la meseta y el $K_m$ no cambia, es compatible con inhibición no competitiva pura; si la meseta se mantiene y el $K_m$ aumenta, con inhibición competitiva; si cambian las dos cosas, con una inhibición mixta.

## Sustrato y saturación

Si aumenta la concentración de sustrato y se mantiene fija la cantidad de enzima, la velocidad inicial suele aumentar y después aproximarse a una meseta. A concentraciones elevadas, una gran proporción de centros activos está ocupada: añadir sustrato produce cada vez menos incremento de velocidad.

En el modelo de Michaelis–Menten, bajo sus hipótesis,

$$v=\\frac{V_{\\max}[S]}{K_m+[S]}.$$

Cuando $[S]=K_m$, se obtiene $v=V_{\\max}/2$. Las concentraciones de $S$ y $K_m$ deben expresarse en las mismas unidades.

Conviene ver por qué la meseta nunca se alcanza del todo. Despejando $[S]$ para una fracción $f$ de la velocidad máxima:

$$[S]=K_m\\cdot\\frac{f}{1-f}$$

| Fracción de $V_{\\max}$ | Sustrato necesario |
| --- | --- |
| 50 % | $K_m$ |
| 90 % | $9\\,K_m$ |
| 99 % | $99\\,K_m$ |

La aproximación es **asintótica**: por eso en la respuesta hay que escribir «se aproxima a la meseta» y no «alcanza la velocidad máxima». Es un matiz que los criterios de corrección suelen recoger.

## Ejercicio 1 · Calcular la velocidad y el sustrato necesario

**Enunciado.** Una enzima tiene $V_{\\max}=60\\ \\mu\\text{mol/min}$ y $K_m=0{,}5\\ \\text{mmol/L}$. Calcula la velocidad inicial a $[S]=0{,}5$ y a $[S]=2{,}0\\ \\text{mmol/L}$, y la concentración de sustrato necesaria para alcanzar el 90 % de $V_{\\max}$.

**Solución.**

A $[S]=0{,}5\\ \\text{mmol/L}$, que coincide con el $K_m$:

$$v=\\frac{60\\cdot 0{,}5}{0{,}5+0{,}5}=30\\ \\mu\\text{mol/min}=\\frac{V_{\\max}}{2}$$

A $[S]=2{,}0\\ \\text{mmol/L}$:

$$v=\\frac{60\\cdot 2{,}0}{0{,}5+2{,}0}=\\frac{120}{2{,}5}=48\\ \\mu\\text{mol/min}$$

Para el 90 % de $V_{\\max}$, es decir $54\\ \\mu\\text{mol/min}$:

$$[S]=K_m\\cdot\\frac{0{,}9}{0{,}1}=9\\cdot 0{,}5=4{,}5\\ \\text{mmol/L}$$

Multiplicar el sustrato por cuatro (de 0,5 a 2,0) sube la velocidad de 30 a 48, un 60 %; multiplicarlo por nueve lo sube a 54. Esa es la saturación expresada en números, y es una forma sólida de justificar la forma de la curva en una respuesta de examen.

## Comparar inhibidores sin memorizar solo nombres

En el modelo reversible competitivo, el inhibidor compite con el sustrato por la enzima libre. La $V_{\\max}$ estimada no cambia y el $K_m$ aparente aumenta: se necesita más sustrato para alcanzar la mitad de esa velocidad máxima.

En la inhibición reversible no competitiva **pura**, el inhibidor se une con la misma afinidad a la enzima libre y al complejo enzima-sustrato. Disminuye $V_{\\max}$ y $K_m$ permanece constante. En una inhibición mixta general pueden cambiar ambos parámetros; no toda unión fuera del centro activo garantiza el caso puro.

| Modelo | $V_{\\max}$ aparente | $K_m$ aparente | Efecto de subir mucho el sustrato |
| --- | --- | --- | --- |
| Competitiva | igual | aumenta | Revierte la inhibición |
| No competitiva pura | disminuye | igual | No la revierte |
| Mixta | disminuye | aumenta o disminuye | La revierte solo en parte |

La columna de la derecha es la que da el razonamiento biológico, y no solo la etiqueta: en la competitiva el sustrato y el inhibidor se disputan el mismo sitio, así que un exceso de sustrato desplaza al inhibidor; en la no competitiva no hay nada que disputar, de modo que por mucho sustrato que se añada la meseta se queda baja.

## Ejercicio 2 · Identificar el tipo de inhibición desde una tabla

**Enunciado.** Se mide la velocidad inicial de una enzima sin inhibidor y en presencia de dos inhibidores reversibles, A y B, a la misma concentración de enzima. Velocidades en µmol/min, sustrato en mmol/L:

| $[S]$ | 0,25 | 0,50 | 1,00 | 2,00 | 4,00 | 10,0 |
| --- | --- | --- | --- | --- | --- | --- |
| Sin inhibidor | 20,0 | 33,3 | 50,0 | 66,7 | 80,0 | 90,9 |
| Inhibidor A | 7,7 | 14,3 | 25,0 | 40,0 | 57,1 | 76,9 |
| Inhibidor B | 10,0 | 16,7 | 25,0 | 33,3 | 40,0 | 45,5 |

Identifica el modelo compatible con cada inhibidor.

**Solución.** Primero, la enzima sin inhibidor. Las velocidades crecen hacia una meseta próxima a $100\\ \\mu\\text{mol/min}$, y la mitad de esa meseta, 50,0, se alcanza justo a $[S]=1{,}00$. Por tanto $V_{\\max}\\approx 100$ y $K_m\\approx 1{,}0\\ \\text{mmol/L}$.

**Inhibidor A.** A $[S]=10{,}0$ la velocidad ya es 76,9 y sigue subiendo: la meseta es compatible con los mismos $100\\ \\mu\\text{mol/min}$. La mitad de esa meseta, 50,0, se alcanza entre $[S]=2{,}00$ y $4{,}00$; con los datos, en torno a $[S]=3{,}0$. Es decir, **$V_{\\max}$ igual y $K_m$ aparente triplicado**: compatible con inhibición **competitiva**.

**Inhibidor B.** Las velocidades se estancan cerca de 45–50 por mucho que suba el sustrato: la meseta ha bajado a unos $50\\ \\mu\\text{mol/min}$. La mitad de esa nueva meseta, 25,0, se alcanza a $[S]=1{,}00$, el mismo valor que sin inhibidor. Es decir, **$V_{\\max}$ a la mitad y $K_m$ sin cambio**: compatible con inhibición **no competitiva pura**.

Fíjate en la trampa que tiene la tabla: a $[S]=1{,}00$ los dos inhibidores dan exactamente la misma velocidad, 25,0. Con ese único punto no se puede distinguir nada. Por eso la respuesta correcta nunca es «se ve en la gráfica», sino que hay que mirar la meseta a sustrato alto y el sustrato de semisaturación de cada curva por separado.

Una precisión de redacción que importa: con estos datos se dice «compatible con» y no «es». Atribuir un mecanismo exige más controles —reversibilidad, concentración del inhibidor, ensayos con exceso de sustrato— y los criterios de corrección valoran que se diga.

## Ejercicio 3 · Leer la representación de dobles recíprocos

**Enunciado.** Los mismos datos se representan como $1/v$ frente a $1/[S]$. ¿Qué se espera ver?

**Solución.** Invirtiendo la ecuación de Michaelis–Menten:

$$\\frac{1}{v}=\\frac{K_m}{V_{\\max}}\\cdot\\frac{1}{[S]}+\\frac{1}{V_{\\max}}$$

Es una recta cuya pendiente es $K_m/V_{\\max}$, cuya ordenada en el origen es $1/V_{\\max}$ y cuyo corte con el eje horizontal es $-1/K_m$. Con los valores del ejercicio anterior:

| Serie | Pendiente | Ordenada en el origen | Corte en $1/[S]$ |
| --- | --- | --- | --- |
| Sin inhibidor | 0,010 | 0,010 | $-1{,}00$ |
| Inhibidor A (competitivo) | 0,030 | 0,010 | $-0{,}33$ |
| Inhibidor B (no competitivo puro) | 0,020 | 0,020 | $-1{,}00$ |

De ahí sale el criterio visual que sí es fiable: las rectas del inhibidor **competitivo** cortan a la de control en el **eje vertical**, porque comparten $1/V_{\\max}$; las del **no competitivo puro** la cortan en el **eje horizontal**, porque comparten $-1/K_m$. La ventaja de esta representación es precisamente que convierte una meseta que nunca se alcanza en una ordenada en el origen que se lee directamente.

## Temperatura, pH y diseño experimental

La velocidad puede subir al aumentar la temperatura hasta un intervalo óptimo y caer después por pérdida de estructura funcional. El óptimo depende de la enzima y de las condiciones del ensayo: no existe una temperatura universal. El pH puede alterar cargas y estructura; explica cómo eso afecta a la unión o a la catálisis, sin afirmar que cualquier cambio destruye necesariamente la enzima.

En un experimento de pH, usa tampones, mantén temperatura, concentración de enzima y sustrato y tiempo de medida, y toma varias mediciones. La velocidad inicial se obtiene del cambio de producto por unidad de tiempo en el tramo inicial, no de la cantidad final aislada. Repite y compara la dispersión antes de atribuir pequeñas diferencias al tratamiento.

## Errores que restan puntos

| Error | Cómo se evita |
| --- | --- |
| Decir que la curva «alcanza» $V_{\\max}$ | Escribir que se aproxima de forma asintótica; al 90 % hacen falta $9\\,K_m$ |
| Clasificar la inhibición con un solo punto de la gráfica | Mirar la meseta a sustrato alto **y** el sustrato de semisaturación |
| Comparar $[S]$ y $K_m$ en unidades distintas | Pasar ambos a las mismas unidades antes de sustituir |
| Confundir $K_m$ con la afinidad sin matizar | Decir que un $K_m$ aparente mayor implica más sustrato para la semisaturación |
| Medir la velocidad a tiempo largo | Usar el tramo inicial, antes de que se agote el sustrato |
| Afirmar el mecanismo en lugar de la compatibilidad | Escribir «compatible con» y nombrar el control que faltaría |

## Cómo entrenar este bloque

Trabaja siempre con la pareja de parámetros, no con la forma de la curva: dado un conjunto de datos, estima primero la meseta, después el sustrato de semisaturación y solo entonces compara con el control. Cuando el enunciado dé una gráfica en vez de una tabla, haz lo mismo leyendo dos puntos concretos. El formato y los criterios de tu convocatoria están en [cómo localizar tu modelo oficial](/blog/pau-ebau-evau-selectividad-modelo-oficial/), y el mismo bloque en programa internacional está en [la práctica obligatoria de enzimas de GCSE Biology](/blog/gcse-biology-enzymes-required-practical-en/).

La cinética con la que se comparan estos resultados, ya en el lado de Química, está en [cinética, Arrhenius y velocidad de reacción para PAU](/blog/pau-quimica-cinetica-arrhenius-velocidad/).

La [preparación de Selectividad en Nebula](/clases-particulares/selectividad/) cubre Matemáticas II, Matemáticas aplicadas, Física y Química; en Biología lo que se traslada es el método: diagnóstico con examen completo, corrección por tipo de error y simulacros cronometrados. Si quieres aplicarlo, [reserva un diagnóstico](/contacto/).
`;export{a as default};
