const e=`---
title: "Relatividad especial en Física PAU: dilatación temporal, contracción y energía sin paradojas"
seoTitle: "Relatividad especial PAU: tiempo, longitud y energía"
date: "2026-09-27"
updated: "2026-09-27"
description: "Resuelve relatividad especial en Física PAU: factor de Lorentz, tiempo propio, contracción de longitud, energía y razonamiento físico."
tag: "PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-fisica-cuantica-efecto-fotoelectrico,pau-fisica-nuclear-defecto-masa,pau-corregir-simulacros-plan-estudio"
image: "/assets/latex/spacetime-dilation.svg"
---

La relatividad especial no afirma que “todo sea relativo”. Afirma que las leyes físicas y la velocidad de la luz son las mismas en todos los sistemas inerciales, y obliga a revisar cómo medimos tiempo, longitud, energía y simultaneidad.

> **Respuesta directa.** Primero identifica en qué sistema dos sucesos ocurren en el mismo lugar: ese sistema mide el tiempo propio $\\Delta t_0$. Para cualquier observador que vea moverse el reloj, $\\Delta t=\\gamma\\Delta t_0$. La longitud propia se mide en reposo y el observador que ve moverse el objeto mide $L=L_0/\\gamma$.

![Relojes de luz y triángulo geométrico de la dilatación temporal](/assets/latex/spacetime-dilation.svg)

## Los dos postulados

1. Las leyes de la física tienen la misma forma en todos los sistemas de referencia inerciales.
2. La luz en el vacío se mide con velocidad $c$ por cualquier observador inercial, independientemente del movimiento de la fuente.

No se suman velocidades clásicamente cuando el resultado podría acercarse a $c$. Las transformaciones de Lorentz sustituyen a las de Galileo en ese régimen.

## Factor de Lorentz

$$
\\gamma=\\frac1{\\sqrt{1-v^2/c^2}}.
$$

Siempre cumple $\\gamma\\geq1$. Si $v\\ll c$, entonces $\\gamma\\approx1$ y reaparece la física clásica. Antes de calcular, esta desigualdad permite detectar una raíz o un cociente invertidos.

## Tiempo propio y dilatación

El tiempo propio se mide con un único reloj situado donde ocurren ambos sucesos. Otro sistema ve ese reloj en movimiento y mide:

$$
\\Delta t=\\gamma\\Delta t_0.
$$

Por ejemplo, una partícula inestable tiene vida propia $2.2\\ \\mu\\mathrm{s}$ y se mueve a $0.98c$:

$$
\\gamma=\\frac1{\\sqrt{1-0.98^2}}\\approx5.03,
$$

$$
\\Delta t\\approx11.1\\ \\mu\\mathrm{s}.
$$

En el laboratorio recorre aproximadamente $v\\Delta t\\approx3.26$ km. Usar la vida propia directamente daría una distancia incompatible con la observación.

## Longitud propia y contracción

La longitud propia $L_0$ se mide en el sistema donde el objeto está en reposo. Quien lo ve moverse paralelamente a su longitud mide:

$$
L=\\frac{L_0}{\\gamma}.
$$

Solo se contrae la componente paralela al movimiento. Además, medir los dos extremos exige registrar sus posiciones simultáneamente en el sistema del observador; por eso longitud y simultaneidad están conectadas.

## Momento y energía relativistas

$$
p=\\gamma mv,
\\qquad
E=\\gamma mc^2,
\\qquad
E_0=mc^2.
$$

La energía cinética es:

$$
K=(\\gamma-1)mc^2.
$$

La relación general:

$$
E^2=p^2c^2+m^2c^4
$$

también sirve para partículas sin masa: si $m=0$, entonces $E=pc$. Una partícula con masa no alcanza $c$ porque $\\gamma$ y la energía requerida crecerían sin límite.

## Cómo evitar la falsa paradoja

Dos observadores pueden afirmar que el reloj del otro marcha más despacio porque las comparaciones no son simétricas cuando uno cambia de sistema o cuando se comparan sucesos distintos. En el problema de los gemelos, el viajero acelera para regresar y no permanece en un único sistema inercial durante todo el recorrido.

La respuesta PAU debe especificar observador, sucesos y magnitud propia. Frases como “para él el tiempo se para” sustituyen el razonamiento por una intuición imprecisa.

## Errores frecuentes

- Elegir como propio el intervalo medido por quien ve moverse el reloj.
- Multiplicar por $\\gamma$ en la contracción de longitudes.
- Usar $K=\\gamma mc^2$ y olvidar restar la energía en reposo.
- Introducir $v$ en km/h junto a $c$ en m/s.
- Redondear $v/c$ demasiado pronto cuando está cerca de 1.

## Entrenar el bloque, no una sola fórmula

En el campus virtual de Método Nebula, relatividad se trabaja junto con cuántica y nuclear mediante teoría conectada, ejemplos progresivos y problemas PAU completos. El objetivo es decidir el sistema de referencia antes de sustituir. El botón de contacto permite acceder a una ruta que combina diagnóstico, práctica y exámenes resueltos.
`;export{e as default};
