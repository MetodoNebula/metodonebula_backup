const e=`---
title: "Calor y temperatura en ESO: cómo interpretar cambios de estado y curvas de calentamiento"
seoTitle: "Calor, temperatura y cambios de estado en ESO"
date: "2026-07-06"
updated: "2026-07-06"
description: "Comprende calor y temperatura en ESO: equilibrio térmico, calor específico, cambios de estado, calor latente y curvas de calentamiento."
tag: "Física y Química ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "eso-fisica-quimica-energia-mecanica,eso-fisica-quimica-mezclas-disoluciones-separacion,gcse-physics-thermal-heating-curves"
image: "/assets/latex/gcse-heating-curve.svg"
---

Calor y temperatura no son sinónimos. La temperatura describe el estado térmico de un sistema; el calor es energía que se transfiere por una diferencia de temperatura. Un cuerpo no “contiene calor”: contiene energía interna.

> **Respuesta directa.** Si una sustancia permanece en el mismo estado, usa $Q=mc\\Delta T$. Durante un cambio de estado ideal, la temperatura se mantiene y usa $Q=mL$. Antes de calcular, identifica qué tramo de la curva representa el proceso.

![Curva de calentamiento con tramos de aumento de temperatura y cambios de estado](/assets/latex/gcse-heating-curve.svg)

## Temperatura y equilibrio térmico

La temperatura está relacionada con la energía cinética media de las partículas. Dos cuerpos en contacto intercambian energía desde el de mayor temperatura hacia el de menor temperatura hasta alcanzar equilibrio térmico.

El objeto frío gana la energía que pierde el caliente si el sistema está aislado:

$$
Q_{ganado}+Q_{cedido}=0.
$$

El signo ayuda a distinguir aumento y disminución de energía.

## Calor específico

Sin cambio de estado:

$$
Q=mc\\Delta T.
$$

$m$ es masa, $c$ calor específico y $\\Delta T=T_f-T_i$. Una sustancia con gran $c$ necesita más energía para elevar la misma masa un grado.

Las unidades habituales son:

$$
[c]=\\mathrm{J\\,kg^{-1}\\,K^{-1}}.
$$

Una diferencia de un kelvin tiene el mismo tamaño que una diferencia de un grado Celsius.

## Ejemplo de calentamiento

Para calentar $0.50\\ \\mathrm{kg}$ de agua desde $20\\ ^\\circ\\mathrm C$ hasta $60\\ ^\\circ\\mathrm C$, usando $c=4180\\ \\mathrm{J\\,kg^{-1}\\,K^{-1}}$:

$$
Q=(0.50)(4180)(60-20)
=83\\,600\\ \\mathrm J.
$$

El resultado puede expresarse como $83.6\\ \\mathrm{kJ}$. La masa debe estar en kilogramos si se usa ese valor de $c$.

## Cambios de estado

Durante fusión, vaporización, condensación o solidificación, la energía cambia la organización y separación de las partículas. En el modelo ideal la temperatura permanece constante:

$$
Q=mL.
$$

$L$ es el calor latente específico. Fusión y vaporización absorben energía; solidificación y condensación la liberan.

## Leer una curva de calentamiento

Los tramos inclinados corresponden a una sola fase y aumento de temperatura. Las mesetas corresponden a coexistencia de fases y cambio de estado.

Una meseta larga no significa que “no entre energía”. Significa que la energía recibida se emplea en vencer interacciones entre partículas en lugar de aumentar su energía cinética media.

La pendiente depende de masa, calor específico y potencia de calentamiento. Con potencia constante:

$$
P=\\frac{Q}{t}.
$$

## Proceso completo

Si se calienta hielo por debajo de $0\\ ^\\circ\\mathrm C$ hasta obtener agua por encima de esa temperatura, se separa:

$$
Q_{total}=m c_{hielo}\\Delta T_1+mL_f+m c_{agua}\\Delta T_2.
$$

Cada término representa un tramo físico diferente. Sustituir todo en una única expresión $mc\\Delta T$ ignora la fusión.

## Mecanismos de transferencia

- **Conducción:** transferencia mediante interacciones entre partículas, importante en sólidos.
- **Convección:** transporte por movimiento de un fluido debido a diferencias de densidad.
- **Radiación:** ondas electromagnéticas; no necesita medio material.

Un termo reduce conducción y convección con aislamiento y radiación con superficies reflectantes.

## Errores frecuentes

- Confundir calor con temperatura.
- Usar gramos con un calor específico dado por kilogramo.
- Aplicar $mc\\Delta T$ durante una meseta.
- Creer que las partículas dejan de moverse en un cambio de estado.
- Omitir pérdidas de energía en un experimento real.

## Conectar partículas, energía y cálculo

El campus virtual de Método Nebula enlaza modelo de partículas, calor, cambios de estado, potencia y eficiencia mediante teoría visual y ejercicios de ESO graduados. El botón de contacto permite acceder a una ruta con problemas resueltos donde cada tramo de la curva se convierte en una ecuación justificada.
`;export{e as default};
