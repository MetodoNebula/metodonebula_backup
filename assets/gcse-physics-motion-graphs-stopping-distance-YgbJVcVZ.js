const e=`---
title: "Física GCSE: gráficas de movimiento y distancia de frenado sin confundir pendiente y área"
seoTitle: "Física GCSE: gráficas y distancia de frenado"
date: "2026-08-29"
updated: "2026-08-29"
description: "Domina gráficas distancia-tiempo y velocidad-tiempo en Física GCSE, aceleración, distancia de detención, reacción y frenado."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-forces-exam-questions,gcse-physics-energy-work-power-efficiency,gcse-physics-waves-refraction"
image: "/assets/latex/motion-graphs-stopping.svg"
language: "es"
translation: "gcse-physics-motion-graphs-stopping-distance-en"
---

En una gráfica de movimiento, la pendiente y el área responden a preguntas distintas. Memorizar que “la pendiente es velocidad” sin mirar los ejes lleva a errores: depende de qué magnitud está representada en cada eje.

> **Respuesta directa.** En una gráfica distancia–tiempo, la pendiente es la velocidad. En una gráfica velocidad–tiempo, la pendiente es la aceleración y el área es el desplazamiento. La distancia de detención es la suma de distancia de reacción y distancia de frenado.

![Gráfica velocidad-tiempo con distancia de reacción y frenado como áreas](/assets/latex/motion-graphs-stopping.svg)

## Distancia–tiempo

La velocidad media es:

$$
v=\\frac{\\Delta s}{\\Delta t}.
$$

Por eso la pendiente de una gráfica distancia–tiempo da velocidad. Una recta horizontal significa que la distancia no cambia: el objeto está detenido. Una recta más inclinada representa mayor rapidez.

En una curva, la pendiente cambia. Para estimar velocidad instantánea se traza una tangente y se calcula su gradiente. Una curva cada vez más inclinada indica que la rapidez aumenta.

## Velocidad–tiempo

La aceleración es:

$$
a=\\frac{\\Delta v}{\\Delta t}.
$$

Una línea horizontal por encima del eje representa velocidad constante, no reposo. Una pendiente negativa indica aceleración negativa; puede significar que el objeto frena o que aumenta velocidad en sentido negativo, según los signos.

El desplazamiento se obtiene mediante el área entre la gráfica y el eje temporal. Para un tramo triangular:

$$
s=\\frac12\\times\\text{base}\\times\\text{altura}.
$$

## Ejemplo de lectura completa

Un coche acelera uniformemente desde 0 hasta 20 m/s en 5 s:

$$
a=\\frac{20-0}{5}=4\\ \\mathrm{m/s^2}.
$$

La distancia recorrida es el área triangular:

$$
s=\\frac12(5)(20)=50\\ \\mathrm m.
$$

La misma gráfica proporciona aceleración mediante pendiente y desplazamiento mediante área; las unidades permiten distinguirlos.

## Distancia de reacción

Durante el tiempo de reacción, el conductor aún no frena. Si la velocidad inicial es $v$ y el tiempo de reacción $t_r$:

$$
d_r=vt_r.
$$

Aumentan el tiempo de reacción el cansancio, alcohol, drogas, distracciones y algunos medicamentos. La velocidad también aumenta directamente la distancia recorrida antes de tocar el freno.

## Distancia de frenado

Al frenar, la energía cinética debe transferirse:

$$
E_c=\\frac12mv^2.
$$

Como depende de $v^2$, duplicar la velocidad puede multiplicar aproximadamente por cuatro la distancia de frenado si la fuerza de frenado es semejante. Carretera mojada o helada, neumáticos desgastados, frenos deficientes y mayor masa pueden aumentar la distancia.

La distancia total es:

$$
d_{\\rm detención}=d_r+d_b.
$$

## Cálculo desde una gráfica

Si un coche circula a 18 m/s durante 0.8 s de reacción y después frena uniformemente hasta cero en 3.2 s:

$$
d_r=18(0.8)=14.4\\ \\mathrm m,
$$

$$
d_b=\\frac12(3.2)(18)=28.8\\ \\mathrm m.
$$

Por tanto, la distancia de detención es 43.2 m. En la figura, ambos resultados son áreas: rectángulo y triángulo.

## Errores frecuentes

- Usar área en una gráfica distancia–tiempo.
- Llamar velocidad a la pendiente de una gráfica velocidad–tiempo.
- Olvidar sumar reacción y frenado.
- Suponer que duplicar velocidad solo duplica la energía cinética.
- Describir una pendiente negativa como “siempre frena” sin mirar el signo de $v$.

## Del gráfico a un plan de examen

El campus virtual de Método Nebula conecta movimiento, fuerzas, energía y seguridad vial mediante teoría, gráficas interactivas conceptuales y preguntas GCSE graduadas. El botón de contacto permite acceder a un itinerario bilingüe con ejercicios y modelos de respuesta, para que pendiente, área y unidades se conviertan en un método estable.
`;export{e as default};
