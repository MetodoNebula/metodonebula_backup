const e=`---
title: Qué son las derivadas: explicación fácil y ejemplos resueltos
seoTitle: "Qué son las derivadas: explicación fácil + 7 ejemplos resueltos"
date: 2026-06-19
updated: 2026-11-30
description: Aprende qué es una derivada, cómo se interpreta y qué reglas usar con siete ejemplos resueltos paso a paso y aplicaciones reales.
tag: Cálculo
category: Matemáticas universitarias
relatedService: /clases-particulares/calculo-universitario/
relatedPosts: derivadas-2-bachillerato-ejercicios-examen,regla-cadena-ejercicios-resueltos,derivadas-producto-cociente-ejercicios
image: /favicon.svg
---

Una derivada mide **cómo cambia una magnitud cuando cambia otra**. En una gráfica, esa idea se ve como la pendiente de la curva en un punto concreto. En un problema real, puede representar velocidad, crecimiento, coste marginal, sensibilidad de un modelo o el punto donde una función deja de subir y empieza a bajar.

La dificultad no está solo en aplicar reglas. Está en entender qué pregunta responde la derivada.

> **Respuesta directa.** Una derivada es el ritmo de cambio instantáneo de una función. Sirve para calcular pendientes, velocidades, tasas de crecimiento y puntos máximos o mínimos. Su valor no solo se calcula: debe interpretarse dentro del problema y con las unidades correspondientes. Es una herramienta esencial de Cálculo I, optimización y Análisis Matemático.

## Definición de derivada

La derivada de una función en un punto es el límite de su tasa media de cambio cuando el incremento de la variable tiende a cero. Si existe, representa la pendiente de la recta tangente y la tasa de cambio instantánea de la magnitud estudiada.

$$
f'(x)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}
$$

| Estructura de la función | Regla que se aplica |
| --- | --- |
| $u(x)+v(x)$ | $(u+v)'=u'+v'$ |
| $u(x)v(x)$ | $(uv)'=u'v+uv'$ |
| $u(x)/v(x)$ | $(u/v)'=(u'v-uv')/v^2$ |
| $f(g(x))$ | $(f\\circ g)'=f'(g(x))g'(x)$ |

## Elige la regla según la estructura

Antes de derivar, identifica qué operación domina la función. Si una función está dentro de otra, consulta la [regla de la cadena con ejercicios resueltos](/blog/regla-cadena-ejercicios-resueltos/). Si aparecen dos funciones multiplicadas o divididas, utiliza la guía de [derivadas de producto y cociente](/blog/derivadas-producto-cociente-ejercicios/). Esta decisión inicial evita aplicar una fórmula correcta a una estructura equivocada.

## La idea básica y su interpretación

Si una función \\(f(x)\\) describe una relación entre dos variables, la derivada \\(f'(x)\\) mide el cambio instantáneo de \\(f\\) respecto a \\(x\\).

Ese cociente compara cuánto cambia la función cuando \\(x\\) aumenta una cantidad pequeña \\(h\\). El límite hace que esa cantidad sea cada vez más pequeña hasta capturar el cambio en un punto. La guía sobre [cómo resolver límites e indeterminaciones](/blog/como-resolver-limites-indeterminaciones-ejercicios/) desarrolla las técnicas algebraicas que sostienen este cálculo.

## Pendiente de la tangente

En una curva suave, la derivada en \\(x_0\\) coincide con la pendiente de la recta tangente:

$$
f'(x_0)=m_{\\text{tangente}}
$$

![Curva con recta tangente en un punto](/assets/latex/derivative-tangent.svg)

Si la pendiente es positiva, la función crece en ese punto. Si es negativa, decrece. Si vale cero, puede haber un máximo, un mínimo o una zona plana que conviene estudiar con más contexto.

## Para qué se utilizan

Las derivadas aparecen en muchos problemas porque permiten estudiar cambios:

1. **Velocidad.** Si \\(s(t)\\) es la posición, entonces \\(s'(t)\\) es la velocidad.
2. **Optimización.** Para maximizar beneficios, minimizar costes o encontrar el mejor diseño, se construye una función objetivo y se estudian sus candidatos; la guía de [problemas de optimización con derivadas](/blog/problemas-optimizacion-derivadas-ejercicios-resueltos/) desarrolla el proceso completo.
3. **Economía y empresa.** El coste marginal o ingreso marginal se interpreta como una derivada.
4. **Ciencia e ingeniería.** Cambios de temperatura, presión, carga, concentración o energía se modelan con derivadas.
5. **Datos e inteligencia artificial.** Muchos algoritmos ajustan parámetros siguiendo pendientes de una función de error.

## Reglas útiles, pero con sentido

Al estudiar derivadas conviene conocer reglas, pero no memorizarlas sin interpretación:

$$
\\frac{d}{dx}x^n=nx^{n-1}
$$

$$
\\begin{aligned}
(f+g)'&=f'+g'\\\\
(fg)'&=f'g+fg'
\\end{aligned}
$$

$$
(f\\circ g)'(x)=f'(g(x))\\,g'(x)
$$

La regla de la cadena, por ejemplo, no es un truco. Dice que si una variable depende de otra de forma indirecta, el cambio total combina los cambios intermedios.

Cuando una curva viene dada por una ecuación en $x$ e $y$ sin despejar, esa misma regla conduce a la [derivación implícita](/blog/derivacion-implicita-ejercicios-resueltos/). Si la función depende de varias variables independientes, la extensión natural son las [derivadas parciales y el gradiente](/blog/derivadas-parciales-gradiente-ejercicios/).

## Un ejemplo rápido

Para la función:

$$
f(x)=x^2-4x+3
$$

su derivada es:

$$
f'(x)=2x-4
$$

El punto crítico se obtiene con:

$$
2x-4=0 \\Rightarrow x=2
$$

Después no basta con decir "sale 2". Hay que interpretar qué representa ese punto en el problema: un mínimo, un máximo, un cambio de tendencia o una condición que debe compararse con el dominio.

Para integrar este cálculo con dominio, asíntotas, monotonía y curvatura, sigue el procedimiento de [estudio completo de una función](/blog/estudio-completo-funcion-paso-a-paso/).

## Cómo estudiarlas mejor

Para dominar derivadas, trabaja cada ejercicio en tres capas:

- Qué significa la función.
- Qué mide la derivada.
- Qué interpretación tiene el resultado.

Si solo practicas reglas, cualquier enunciado nuevo parece distinto. Si entiendes la derivada como ritmo de cambio, las reglas empiezan a tener dirección.

## Si estás preparando Selectividad

En Matemáticas II, una derivada suele ser el comienzo del razonamiento, no el final: hay que usarla para estudiar crecimiento, extremos, curvatura o una situación de optimización y justificar cada decisión. Cuando la técnica básica ya es segura, practica preguntas de modelo con tiempo y corrige el primer paso que te hizo desviarte. El [itinerario de Matemáticas para Selectividad 2027](/preparacion-examenes/matematicas-selectividad/) reúne esa práctica por bloques, simulacros y exámenes resueltos.

Puedes continuar con [qué son las integrales y para qué se utilizan](/blog/que-son-las-integrales-y-para-que-se-utilizan/) y entrenar la elección de método con un [simulacro de examen de Cálculo I para Ingeniería](/blog/examen-calculo-1-ingenieria-simulacro-resuelto/). Si estudias Cálculo I o Análisis Matemático y necesitas convertir reglas en resolución de problemas de examen, consulta las [clases particulares de Cálculo universitario](/clases-particulares/calculo-universitario/).
`;export{e as default};
