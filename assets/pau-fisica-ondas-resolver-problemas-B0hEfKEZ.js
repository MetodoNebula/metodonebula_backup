const e=`---
title: "Física PAU: domina ondas desde cero y convierte las fórmulas en puntos de examen"
date: "2026-09-22"
updated: "2026-10-28"
description: "Guía completa de ondas para Física PAU: magnitudes, ecuación armónica, gráficas, fenómenos, ejemplo resuelto y errores típicos."
tag: "PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-fisica-electromagnetismo-estudiar,preparar-selectividad-con-calendario,fisica-y-quimica-como-plantear-problemas"
image: "/assets/latex/wave-anatomy.svg"
---

Ondas es uno de esos temas de Física PAU donde conocer todas las fórmulas puede no ser suficiente. Una gráfica mal leída cambia frecuencia por longitud de onda; un signo elegido sin criterio invierte el sentido de propagación; una respuesta numérica sin interpretación pierde parte del valor del ejercicio.

La forma de dominar el bloque es reconstruirlo alrededor de tres preguntas: **qué oscila, cómo se propaga la perturbación y qué información describe el dibujo o la ecuación.**

![Anatomía de una onda armónica con amplitud, longitud de onda y relaciones fundamentales](/assets/latex/wave-anatomy.svg)

## Las magnitudes que debes poder explicar

- **Amplitud $A$:** máxima separación respecto al equilibrio.
- **Longitud de onda $\\lambda$:** distancia entre dos puntos en el mismo estado de vibración.
- **Período $T$:** tiempo de una oscilación completa.
- **Frecuencia $f$:** oscilaciones por segundo, con $f=1/T$.
- **Velocidad $v$:** rapidez de propagación, $v=\\lambda f$.
- **Frecuencia angular $\\omega$:** $\\omega=2\\pi f$.
- **Número de onda $k$:** $k=2\\pi/\\lambda$.

No memorices la tabla sin unidades. $f$ se expresa en hertz, $T$ en segundos, $\\lambda$ en metros y $v$ en metros por segundo.

## Fotografía espacial frente a evolución temporal

Si el eje horizontal es posición, ves una fotografía de la onda en un instante: la distancia entre crestas es $\\lambda$. Si el eje horizontal es tiempo, observas cómo vibra un punto: la distancia temporal entre máximos es $T$.

Esta distinción resuelve muchas preguntas antes de calcular. Escribe qué representa cada eje antes de leer un valor.

## Construir una ecuación de onda

Una onda armónica que se propaga en sentido positivo puede escribirse como:

$$
y(x,t)=A\\sin(\\omega t-kx+\\varphi_0),
$$

con otras convenciones equivalentes. Lo importante es ser consistente. Para comprobar el signo, fija una fase constante y observa cómo debe cambiar $x$ cuando aumenta $t$.

La velocidad transversal de una partícula del medio se obtiene derivando respecto al tiempo; la velocidad de propagación de la onda es $\\omega/k$. No son la misma magnitud.

## Ejemplo resuelto

Una onda tiene frecuencia de 5 Hz y se propaga a 20 m/s. Su amplitud es 0,08 m.

La longitud de onda es:

$$
\\lambda=\\frac{v}{f}=\\frac{20}{5}=4\\ \\mathrm{m}.
$$

Además:

$$
\\omega=2\\pi f=10\\pi\\ \\mathrm{rad/s},
$$

$$
k=\\frac{2\\pi}{\\lambda}=\\frac{\\pi}{2}\\ \\mathrm{rad/m}.
$$

Una ecuación posible, con fase inicial nula y propagación en $+x$, es:

$$
y=0.08\\sin\\left(10\\pi t-\\frac{\\pi}{2}x\\right).
$$

Comprueba que $\\omega/k=20$ m/s. Esa verificación detecta errores de factor $2\\pi$.

## Fenómenos que deben explicarse con una idea física

En reflexión, parte de la energía regresa al medio original. En refracción cambia la velocidad y, por tanto, la longitud de onda; la frecuencia la fija la fuente. En interferencia se superponen desplazamientos. En una onda estacionaria aparecen nodos y vientres por superposición de ondas que viajan en sentidos opuestos.

Una respuesta de calidad indica qué se conserva, qué cambia y por qué.

## Método de resolución PAU

1. Dibuja o interpreta el esquema.
2. Anota datos con unidad y símbolo.
3. Decide si la información es espacial o temporal.
4. Escribe la relación física antes de sustituir.
5. Calcula sin redondear prematuramente.
6. Añade una frase que interprete el resultado.

## Errores frecuentes

- Confundir $T$ y $f$.
- Leer $\\lambda$ en una gráfica temporal.
- Usar grados dentro de una ecuación expresada en radianes.
- Confundir velocidad de propagación con velocidad de vibración.
- Cambiar la frecuencia al pasar una onda a otro medio.
- Elegir el signo de la fase sin comprobar el sentido.

## Qué practicar después

Resuelve una pregunta de lectura de gráfica, otra de ecuación de onda, una de interferencia y una de energía o intensidad. Dos días después mézclalas sin encabezado. Finalmente intégralas en un modelo cronometrado de tu comunidad y corrige con su criterio oficial.

El campus virtual de Método Nebula desarrolla fundamentos, movimiento armónico, ondas y óptica mediante teoría, ejemplos, ejercicios y preguntas de examen. Si quieres convertir este bloque en una fuente estable de puntos, utiliza el botón de contacto para diagnosticar el punto de partida y construir el recorrido.
`;export{e as default};
