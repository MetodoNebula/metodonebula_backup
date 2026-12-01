const e=`---
title: "Física GCSE: el método de 5 pasos para dominar fuerzas y diagramas"
date: "2026-09-20"
updated: "2026-10-28"
description: "Domina fuerzas en Física GCSE con diagramas, resultante, masa, peso, presión, un ejemplo resuelto y práctica de examen."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-electricity-revision,diagramas-cuerpo-libre-metodo-errores-frecuentes,ib-gcse-como-preparar-examenes-internacionales"
image: "/assets/latex/forces-free-body.svg"
language: "es"
translation: "gcse-physics-forces-exam-questions-en"
---

Un objeto puede moverse hacia la derecha y tener fuerza resultante cero. También puede estar desplazándose hacia arriba mientras su aceleración apunta hacia abajo. Estas situaciones parecen contradictorias solo cuando se confunden tres ideas: movimiento, velocidad y fuerza resultante.

Para dominar las fuerzas en Física GCSE necesitas una rutina que empiece antes de la fórmula. El método más fiable tiene cinco pasos: **aislar, dibujar, sumar, relacionar y comprobar.**

![Diagrama de cuerpo libre de un bloque con peso, normal, fuerza aplicada y rozamiento](/assets/latex/forces-free-body.svg)

## Paso 1: aísla el objeto correcto

Decide qué cuerpo estás analizando. Si el problema habla de una caja empujada por una persona, el diagrama de la caja no incluye las fuerzas que actúan sobre la persona. Dibujar todo el escenario a la vez suele introducir fuerzas que no pertenecen al sistema elegido.

## Paso 2: dibuja solo fuerzas reales

Representa peso, fuerza normal de contacto, rozamiento, resistencia del fluido, tensión o empuje según proceda. La flecha del movimiento no es una fuerza. Una fuerza debe tener un agente o interacción: Tierra, superficie, cuerda, motor o fluido.

Etiqueta cada flecha y utiliza su longitud solo como indicación cualitativa cuando el problema lo permita.

## Paso 3: calcula la resultante por ejes

Elige sentidos positivos. En una superficie horizontal, trata por separado:

$$
\\sum F_x=F-f,
$$

$$
\\sum F_y=N-W.
$$

Si no hay aceleración vertical, $N=W$ en ese modelo. Pero no memorices siempre esa igualdad: en una pendiente o con una fuerza vertical adicional puede cambiar.

## Paso 4: relaciona fuerza y aceleración

La segunda ley de Newton se expresa como:

$$
F_{resultante}=ma.
$$

La aceleración tiene la dirección de la resultante. Resultante cero significa aceleración cero: el objeto puede estar en reposo o moverse con velocidad constante.

## Paso 5: comprueba unidades y sentido

La fuerza se mide en newtons, la masa en kilogramos y la aceleración en $\\mathrm{m/s^2}$. Si el signo de la aceleración contradice el diagrama, revisa la convención elegida. Un signo negativo no es automáticamente un error: puede indicar dirección opuesta al eje positivo.

## Ejemplo completo

Una caja de 12 kg recibe una fuerza horizontal de 50 N. El rozamiento es 14 N.

La resultante horizontal es:

$$
F_R=50-14=36\\ \\mathrm{N}.
$$

Por tanto:

$$
a=\\frac{F_R}{m}=\\frac{36}{12}=3.0\\ \\mathrm{m/s^2}.
$$

Si usamos $g=9.8\\,\\mathrm{N/kg}$, el peso es:

$$
W=mg=12\\cdot9.8=117.6\\ \\mathrm{N}.
$$

En una superficie horizontal sin aceleración vertical, la normal tiene la misma magnitud y sentido opuesto.

## Masa y peso: la confusión más costosa

La masa mide inercia y se expresa en kg. El peso es la fuerza gravitatoria y se expresa en N. Al cambiar de planeta, la masa permanece y el peso cambia porque cambia $g$.

Una frase como “el objeto pesa 12 kg” mezcla magnitudes. En lenguaje cotidiano se tolera; en física de examen, no.

## Presión y área de contacto

La presión se define mediante:

$$
p=\\frac{F}{A}.
$$

Con la misma fuerza, reducir el área aumenta la presión. Por eso un tacón fino ejerce mayor presión que un zapato plano. La explicación debe mantener constante la fuerza si esa es la comparación propuesta.

## Preguntas que revelan comprensión

- ¿Por qué un paracaidista puede alcanzar la velocidad terminal?
- ¿Qué cambia en el diagrama cuando empieza a caer?
- ¿Cómo puede un coche moverse a velocidad constante si el motor ejerce fuerza?
- ¿Por qué una fuerza perpendicular puede cambiar dirección sin aumentar rapidez?

Para la velocidad terminal, el peso y la resistencia del aire se equilibran: la resultante se hace cero y deja de haber aceleración.

## Errores frecuentes

- Dibujar “movimiento” como fuerza.
- Olvidar que fuerzas iguales y opuestas pueden actuar sobre cuerpos diferentes.
- Usar masa en kg como si fuera peso en N.
- Aplicar $F=ma$ a una fuerza individual en vez de a la resultante.
- Omitir dirección y unidad en la respuesta.

## Del diagrama a una preparación completa

El campus virtual de Método Nebula organiza medida y movimiento, fuerzas y presión, energía y práctica de examen con teoría, diagramas, ejemplos y ejercicios graduados. Si un examen revela que sabes las fórmulas pero no decides qué fuerzas incluir, el botón de contacto permite convertir ese patrón en una ruta específica de Física GCSE.
`;export{e as default};
