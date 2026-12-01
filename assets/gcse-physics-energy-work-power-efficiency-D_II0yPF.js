const e=`---
title: "Física GCSE: energía, trabajo y potencia sin confundir julios, vatios y eficiencia"
date: "2026-09-22"
updated: "2026-09-22"
description: "Domina energía, trabajo, potencia y eficiencia en Física GCSE con conservación, fórmulas, un problema resuelto y errores de examen."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-forces-exam-questions,gcse-physics-electricity-revision"
image: "/assets/latex/energy-flow.svg"
language: "es"
translation: "gcse-physics-energy-work-power-efficiency-en"
---

En Física GCSE muchas respuestas fallan antes de empezar a calcular: el estudiante trata **energía**, **trabajo** y **potencia** como si fueran nombres distintos de lo mismo. No lo son. La energía es una cantidad que se almacena y se transfiere; el trabajo mide una transferencia producida por una fuerza; la potencia mide la rapidez con la que ocurre esa transferencia.

La pregunta que ordena todo el tema es: **¿cuánta energía cambia de almacén y en cuánto tiempo?**

![Diagrama de conservación de energía con transferencia útil, energía disipada y eficiencia](/assets/latex/energy-flow.svg)

## El balance que nunca debe romperse

En un sistema cerrado, la energía total se conserva. Puede pasar de un almacén químico a uno cinético, o terminar repartida en el entorno como energía interna, pero no desaparece:

$$
E_{\\text{entrada}}=E_{\\text{útil}}+E_{\\text{disipada}}.
$$

“Disipada” no significa destruida. Significa que la energía se ha distribuido en el entorno y resulta menos útil para el propósito que estudiamos.

## Trabajo: fuerza que produce desplazamiento

Si una fuerza constante actúa en la dirección del movimiento:

$$
W=Fd.
$$

$W$ se mide en julios, $F$ en newtons y $d$ en metros. Si fuerza y desplazamiento forman un ángulo, el nivel más alto exige reconocer la componente eficaz:

$$
W=Fd\\cos\\theta.
$$

Levantar una caja transfiere energía al almacén gravitatorio. Empujar una pared que no se desplaza puede cansarte, pero el trabajo mecánico sobre la pared es cero porque $d=0$.

## Potencia: misma energía, distinto ritmo

$$
P=\\frac{E}{t}=\\frac{W}{t}.
$$

Un motor de 500 W transfiere 500 J cada segundo. Dos máquinas pueden realizar el mismo trabajo; la más potente tarda menos. El vatio no es una cantidad de energía: es un julio por segundo.

## Eficiencia: compara salida útil y entrada

$$
\\eta=\\frac{E_{\\text{útil}}}{E_{\\text{entrada}}}
$$

o, en porcentaje,

$$
\\eta(\\%)=\\frac{E_{\\text{útil}}}{E_{\\text{entrada}}}\\times100.
$$

La eficiencia no puede superar el 100 %. Si obtienes 140 %, has invertido el cociente o mezclado unidades.

## Problema resuelto de examen

Un elevador sube una masa de 120 kg una altura de 6,0 m en 8,0 s. Consume 12 kJ. Toma $g=9,8\\,\\mathrm{N/kg}$.

La energía útil es el aumento de energía potencial:

$$
E_p=mgh=120\\cdot9,8\\cdot6,0=7056\\ \\mathrm{J}.
$$

La potencia útil vale:

$$
P_{\\text{útil}}=\\frac{7056}{8,0}=882\\ \\mathrm{W}.
$$

Como la entrada es $12\\,000$ J:

$$
\\eta=\\frac{7056}{12000}\\times100=58,8\\%.
$$

El resto, $4944$ J, se transfiere principalmente al entorno por calentamiento y sonido. Esa última frase completa la interpretación física.

## Cómo reconocer la fórmula sin adivinar

| Datos del enunciado | Pregunta física | Relación |
|---|---|---|
| Fuerza y distancia | Energía transferida por una fuerza | $W=Fd$ |
| Energía y tiempo | Ritmo de transferencia | $P=E/t$ |
| Masa, velocidad | Almacén cinético | $E_k=mv^2/2$ |
| Masa, altura | Almacén gravitatorio | $E_p=mgh$ |
| Entrada y salida útil | Fracción aprovechada | $\\eta=E_u/E_i$ |

Buscar una fórmula que contenga todos los números suele ocultar la física. Un planteamiento más sólido parte del flujo de energía, identifica la magnitud representada por cada dato y solo entonces introduce las ecuaciones.

## Errores que cuestan marcas

- Llamar “potencia” a una energía expresada en julios.
- Usar gramos en $E_k$ o $E_p$ sin convertir a kilogramos.
- Introducir un porcentaje como 75 en vez de 0,75 dentro de un cálculo.
- Afirmar que la energía “se pierde” sin indicar dónde se transfiere.
- Redondear en cada paso y arrastrar error numérico.
- Dar un valor sin unidad ni interpretación final.

## Una respuesta de calidad

Una solución sólida deja visible la cadena **modelo → ecuación → sustitución con unidades → resultado → comprobación**. Si la eficiencia queda entre 0 y 1, la potencia tiene unidades de W y el balance de energía cierra, hay tres comprobaciones independientes de que el razonamiento es coherente.

El campus virtual de Método Nebula trabaja energía, trabajo y potencia con teoría visual, ejemplos guiados, bancos de ejercicios y preguntas de examen corregibles paso a paso. Para quienes necesitan que las fórmulas formen un sistema y no una lista para memorizar, el botón de contacto permite solicitar una ruta de estudio.
`;export{e as default};
