const e=`---
title: "Física GCSE: reflexión y refracción sin confundir frecuencia, velocidad y longitud de onda"
seoTitle: "Física GCSE: reflexión y refracción paso a paso"
date: "2026-10-29"
updated: "2026-10-29"
description: "Domina reflexión y refracción en Física GCSE: normales, ángulos, velocidad, frecuencia, longitud de onda y preguntas de examen."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-energy-work-power-efficiency,gcse-physics-radioactivity-half-life,gcse-physics-electricity-revision"
image: "/assets/latex/gcse-wave-refraction.svg"
language: "es"
translation: "gcse-physics-waves-refraction-en"
---

Una onda no “gira porque sí” al llegar a una frontera. En la reflexión permanece en el medio original; en la refracción entra en otro medio y cambia su velocidad. El dibujo solo se entiende si se traza primero la normal y se miden los ángulos respecto a ella.

> **Respuesta directa.** Al refractarse una onda, su frecuencia no cambia porque la fija la fuente. Sí pueden cambiar la velocidad y la longitud de onda, relacionadas por $v=f\\lambda$. Si la onda disminuye su velocidad, se acerca a la normal; si aumenta, se aleja.

![Rayo incidente, reflejado y refractado con normal y ángulos](/assets/latex/gcse-wave-refraction.svg)

## La normal organiza todo el diagrama

La normal es una línea perpendicular a la frontera en el punto de incidencia. Los ángulos de incidencia, reflexión y refracción se miden entre el rayo y la normal, nunca entre el rayo y la superficie.

En reflexión:

$$
i=r_{\\text{reflexión}}.
$$

La igualdad no depende de la forma del espejo. Lo importante es construir la normal localmente.

## Qué cambia en la refracción

La fuente sigue oscilando al mismo ritmo, por lo que:

$$
f_1=f_2.
$$

Como $v=f\\lambda$, un cambio de velocidad obliga a cambiar $\\lambda$. Si $v_2<v_1$, entonces $\\lambda_2<\\lambda_1$. La separación entre frentes de onda disminuye.

Para dos medios puede usarse:

$$
\\frac{\\sin i}{\\sin r}=\\frac{v_1}{v_2}.
$$

No necesitas memorizar “hacia” o “lejos” de la normal si comparas velocidades.

## Ejemplo resuelto

Una onda pasa de un medio donde viaja a $12\\ \\mathrm{m\\,s^{-1}}$ a otro donde viaja a $8\\ \\mathrm{m\\,s^{-1}}$. Su frecuencia es $4\\ \\mathrm{Hz}$.

$$
\\lambda_1=\\frac{12}{4}=3\\ \\mathrm{m},
\\qquad
\\lambda_2=\\frac{8}{4}=2\\ \\mathrm{m}.
$$

La frecuencia permanece en $4$ Hz y la longitud de onda disminuye. El rayo refractado se acerca a la normal.

## Agua, luz y sonido

La idea física es la misma, pero no conviene aprender una regla universal sobre qué medio es “más denso”. La luz suele viajar más despacio en vidrio que en aire; el sonido puede viajar más deprisa en sólidos que en gases. Compara siempre la velocidad relevante.

## Pregunta de explicación completa

Una respuesta de tres puntos debería enlazar:

1. La velocidad cambia al entrar en otro medio.
2. La frecuencia permanece constante.
3. La longitud de onda cambia porque $v=f\\lambda$, y eso produce el cambio de dirección.

## Ángulo crítico y reflexión interna total

Cuando la luz intenta pasar de un medio donde viaja más despacio a otro donde viaja más deprisa, el ángulo refractado aumenta. Para un ángulo de incidencia concreto, llamado **ángulo crítico**, el rayo refractado sale justo por la frontera: $r=90^\\circ$. Si el ángulo de incidencia supera ese valor, ya no hay rayo transmitido y se produce reflexión interna total.

Las dos condiciones deben citarse juntas: la luz debe dirigirse hacia el medio de mayor velocidad y el ángulo de incidencia debe ser mayor que el crítico. En fibras ópticas, esta reflexión repetida mantiene la señal dentro del núcleo. No basta con escribir que “la luz rebota”; hay que relacionar el fenómeno con la frontera y el ángulo.

## Cómo leer un experimento con un bloque transparente

Marca la posición del bloque, dibuja un rayo fino y señala dos puntos antes y después de atravesarlo. Retira el bloque y une los puntos con regla. Después construye las normales y mide los ángulos con el centro del transportador exactamente en cada punto de incidencia. Repetir para varios ángulos permite comparar $\\sin i$ con $\\sin r$.

Una línea gruesa, una normal inclinada o medir desde la cara del bloque introducen un error sistemático. En una pregunta de evaluación experimental conviene mencionar líneas finas, más repeticiones y un intervalo amplio de ángulos.

## Errores que cuestan puntos

- Medir el ángulo desde la superficie.
- Cambiar la frecuencia al cruzar la frontera.
- Confundir reflexión con refracción.
- Afirmar que la amplitud y la frecuencia son lo mismo.
- Dibujar el rayo refractado sin comparar velocidades.

## Comprobación de examen

Antes de terminar, revisa normal, unidades, dirección y relación $v=f\\lambda$. Si el medio reduce la velocidad pero tu longitud de onda aumenta, hay una incoherencia.

El campus de Método Nebula conecta ondas, luz y sonido con teoría, ejercicios graduados y preguntas de examen GCSE. Si quieres practicar dibujos y explicaciones con corrección, utiliza el botón de contacto para construir un plan.
`;export{e as default};
