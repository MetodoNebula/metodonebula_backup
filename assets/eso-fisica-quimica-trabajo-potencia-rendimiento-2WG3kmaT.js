const e=`---
title: "Trabajo, potencia y rendimiento en ESO: cómo seguir la energía sin confundir fórmulas"
seoTitle: "Trabajo, potencia y rendimiento en ESO: fórmulas y ejercicios"
date: "2026-07-03"
updated: "2026-11-09"
description: "Trabajo, potencia y rendimiento en ESO: fórmulas, unidades, energía y problemas resueltos paso a paso."
tag: "Física y Química ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "eso-fisica-quimica-energia-mecanica,eso-fisica-quimica-leyes-newton-dinamica,gcse-physics-energy-work-power-efficiency"
image: "/assets/latex/energy-flow.svg"
---

Trabajo, energía y potencia están conectados, pero no miden lo mismo. El trabajo describe una transferencia de energía debida a una fuerza; la potencia indica la rapidez de esa transferencia; el rendimiento compara la parte útil con la entrada total.

> **Respuesta directa.** Calcula trabajo con $W=Fd\\cos\\theta$, potencia con $P=W/t$ y rendimiento con $\\eta=E_{\\rm util}/E_{\\rm entrada}$. Antes de elegir fórmula, dibuja el sistema y decide qué transferencia de energía está ocurriendo.

![Diagrama de energía de entrada, transferencia útil y energía disipada](/assets/latex/energy-flow.svg)

## Trabajo mecánico

Una fuerza constante realiza trabajo:

$$
W=Fd\\cos\\theta,
$$

donde $\\theta$ es el ángulo entre fuerza y desplazamiento. Si ambos tienen el mismo sentido, $W=Fd$. Si son perpendiculares, el trabajo es cero.

La unidad es el julio:

$$
1\\ \\mathrm J=1\\ \\mathrm{N\\,m}.
$$

Una fuerza puede actuar sin realizar trabajo, como la normal sobre un objeto que se desplaza horizontalmente.

## Teorema trabajo-energía

El trabajo neto cambia la energía cinética:

$$
W_{neto}=\\Delta E_c
=\\frac12mv_f^2-\\frac12mv_i^2.
$$

Si el trabajo neto es positivo, aumenta la rapidez; si es negativo, disminuye. Este resultado reúne todas las fuerzas, no sólo la aplicada.

## Energía potencial

Cerca de la superficie terrestre:

$$
E_p=mgh.
$$

Al elevar un objeto lentamente, el trabajo externo aumenta su energía potencial. Al caer sin rozamiento, la disminución de $E_p$ se transforma en $E_c$:

$$
E_{mec}=E_c+E_p=\\text{constante}.
$$

Con rozamiento, parte pasa a energía interna; la energía total se conserva aunque la mecánica disminuya.

## Potencia

La potencia media es:

$$
P=\\frac{W}{t}=\\frac{\\Delta E}{t}.
$$

Su unidad es el vatio:

$$
1\\ \\mathrm W=1\\ \\mathrm{J/s}.
$$

Dos máquinas pueden realizar el mismo trabajo, pero la más potente tarda menos. Potencia alta no significa necesariamente menor consumo total.

## Ejemplo de elevación

Un motor eleva $200\\ \\mathrm{kg}$ a $12\\ \\mathrm m$ en $30\\ \\mathrm s$. Con $g=9.8\\ \\mathrm{m/s^2}$, la energía útil es:

$$
E_{\\rm util}=mgh=(200)(9.8)(12)=23\\,520\\ \\mathrm J.
$$

La potencia útil es:

$$
P_{\\rm util}=\\frac{23\\,520}{30}=784\\ \\mathrm W.
$$

## Rendimiento

Ninguna máquina real transforma toda la energía de entrada en el efecto deseado:

$$
\\eta=\\frac{E_{\\rm util}}{E_{\\rm entrada}}
=\\frac{P_{\\rm util}}{P_{\\rm entrada}}.
$$

Para porcentaje se multiplica por cien. Si el motor anterior tiene rendimiento del $80\\%$:

$$
P_{\\rm entrada}=\\frac{784}{0.80}=980\\ \\mathrm W.
$$

El rendimiento no puede superar el $100\\%$.

## Interpretar diagramas de energía

En un diagrama de flujo:

$$
E_{\\rm entrada}=E_{\\rm util}+E_{\\rm disipada}.
$$

“Disipada” no significa destruida: se ha transferido al entorno, normalmente como energía térmica o sonido, y resulta menos aprovechable.

Mejorar lubricación, aislamiento o diseño puede reducir determinadas transferencias no útiles.

## Errores frecuentes

- Confundir fuerza, trabajo y potencia.
- Usar la distancia total cuando sólo importa el desplazamiento en la dirección de la fuerza.
- Escribir vatios como unidad de energía.
- Introducir $80$ en lugar de $0.80$ en una fórmula.
- Afirmar que el rozamiento destruye energía.
- Obtener un rendimiento superior a uno sin revisar datos.

## Seguir la energía en todo el tema

El campus virtual de Método Nebula conecta fuerzas, trabajo, energía, potencia y máquinas mediante teoría visual, ejercicios graduados y problemas de ESO resueltos. El botón de contacto permite acceder a una ruta que enseña a representar cada transferencia antes de calcularla y a comprobar unidades y rendimiento al final.
`;export{e as default};
