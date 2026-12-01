const e=`---
title: "Estructura atómica PAU: configuraciones electrónicas, números cuánticos y periodicidad sin contradicciones"
seoTitle: "Estructura atómica PAU: configuración y números cuánticos"
date: "2026-10-04"
updated: "2026-10-04"
description: "Domina estructura atómica PAU: niveles, orbitales, configuraciones electrónicas, iones, números cuánticos y propiedades periódicas."
tag: "PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-quimica-equilibrio-quimico-estudiar,pau-quimica-organica-mapa-reacciones,bachillerato-quimica-periodicidad-configuracion"
image: "/assets/latex/atomic-energy-levels.svg"
---

Una configuración electrónica no es una cadena que se recita: debe respetar capacidad de orbitales, energía, exclusión de Pauli y máxima multiplicidad de Hund.

> **Respuesta directa.** Cada electrón se describe por cuatro números cuánticos. La configuración fundamental llena orbitales por energía; los iones se forman retirando o añadiendo electrones en los orbitales adecuados, no copiando mecánicamente el último término escrito.

![Niveles de energía y transiciones electrónicas discretas](/assets/latex/atomic-energy-levels.svg)

## Capacidad de niveles y subniveles

- Subnivel $s$: 1 orbital, 2 electrones.
- $p$: 3 orbitales, 6 electrones.
- $d$: 5 orbitales, 10 electrones.
- $f$: 7 orbitales, 14 electrones.

Cada orbital admite dos electrones con espines opuestos.

## Reglas de llenado

1. **Aufbau:** se ocupan primero orbitales de menor energía.
2. **Pauli:** no existen dos electrones con los cuatro números cuánticos iguales.
3. **Hund:** en orbitales degenerados, se maximiza el número de electrones desapareados antes de aparearlos.

Por ejemplo, el nitrógeno:

$$
\\mathrm{N}:1s^2\\,2s^2\\,2p^3
$$

tiene tres electrones desapareados en $2p$.

## Números cuánticos

$$
n=1,2,3,\\ldots
$$

$$
\\ell=0,\\ldots,n-1,
\\qquad
m_\\ell=-\\ell,\\ldots,\\ell,
\\qquad
m_s=\\pm\\frac12.
$$

Para un electrón $3p$, $n=3$ y $\\ell=1$; $m_\\ell$ puede ser $-1,0,1$.

## Formación de iones

En metales de transición se retiran primero los electrones del nivel con mayor $n$. Por ejemplo:

$$
\\mathrm{Fe}:[Ar]\\,4s^2\\,3d^6,
$$

$$
\\mathrm{Fe^{2+}}:[Ar]\\,3d^6.
$$

El orden de escritura no sustituye al criterio energético del ion.

## Espectros y transiciones

Un fotón emitido o absorbido cumple:

$$
\\Delta E=h\\nu=\\frac{hc}{\\lambda}.
$$

Los espectros son discretos porque las energías permitidas también lo son.

## Ejemplo de transición y longitud de onda

Si un electrón desciende entre dos niveles cuya diferencia es $3.0\\times10^{-19}$ J, el fotón emitido tiene:

$$
\\nu=\\frac{\\Delta E}{h}
=\\frac{3.0\\times10^{-19}}{6.626\\times10^{-34}}
=4.53\\times10^{14}\\ \\mathrm{Hz},
$$

$$
\\lambda=\\frac c\\nu
\\approx6.62\\times10^{-7}\\ \\mathrm m=662\\ \\mathrm{nm}.
$$

Una absorción requiere un fotón con la diferencia exacta entre niveles dentro del modelo; una emisión parte de un estado más energético y libera esa diferencia. Conviene indicar el sentido antes de decidir el signo de $\\Delta E$.

## Electrones desapareados y magnetismo

Un átomo o ion con electrones desapareados presenta comportamiento paramagnético; si todos están apareados, es diamagnético. Para decidirlo, no basta la configuración abreviada: hay que distribuir los electrones entre los orbitales degenerados aplicando Hund.

Por ejemplo, en $2p^4$ se ocupan primero los tres orbitales con espines paralelos y después se aparea uno. Quedan dos electrones desapareados. Dibujar cajas y flechas es una comprobación pequeña que evita afirmar erróneamente que cuatro electrones forman dos parejas.

## Configuraciones especialmente estables

Algunos elementos de transición presentan excepciones al orden de llenado elemental porque subniveles semillenos o llenos pueden resultar energéticamente favorables. Estas excepciones no invalidan Aufbau: recuerdan que los orbitales $4s$ y $3d$ tienen energías próximas y que el modelo de flechas diagonales es una aproximación operativa.

En examen, utiliza la configuración aceptada en el temario y razona la formación del ion a partir del nivel de mayor $n$ ocupado.

## Periodicidad

La carga nuclear efectiva y el apantallamiento explican tendencias de radio, energía de ionización y electronegatividad. Una explicación PAU debe indicar qué atracción cambia y si el electrón externo pertenece al mismo nivel.

## Errores frecuentes

- Escribir más de dos electrones en un orbital.
- Aparear electrones $p$ antes de ocupar los tres orbitales.
- Proponer $\\ell=n$.
- Retirar electrones $3d$ antes de $4s$ al formar cationes comunes.
- Explicar tendencias solo con “hay más protones”, ignorando distancia y apantallamiento.

El campus de Método Nebula desarrolla estructura atómica, enlace y periodicidad mediante teoría y problemas PAU. Contacta para convertir configuraciones y justificaciones en un procedimiento coherente.
`;export{e as default};
