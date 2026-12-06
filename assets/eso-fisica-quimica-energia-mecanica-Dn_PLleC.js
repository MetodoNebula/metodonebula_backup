const e=`---
title: "Energía mecánica en ESO: trabajo, potencia y conservación sin confundir fuerza con energía"
seoTitle: "Energía mecánica en ESO: trabajo y conservación"
date: "2026-09-02"
updated: "2026-09-02"
description: "Entiende energía mecánica en ESO: trabajo, energía cinética, potencial, conservación, rozamiento, potencia y ejercicios resueltos."
tag: "Física ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "eso-fisica-quimica-leyes-newton-dinamica,gravitacion-eso-ley-universal-peso-ejercicios,mrua-eso-movimiento-rectilineo-uniformemente-acelerado-ejercicios"
image: "/assets/latex/energy-flow.svg"
---

Una fuerza y una energía no son la misma magnitud. La fuerza describe una interacción y puede cambiar el movimiento; la energía permite contabilizar transformaciones y predecir estados iniciales y finales sin reconstruir cada instante.

> **Respuesta directa.** La energía mecánica es $E_m=E_c+E_p$. Si solo actúan fuerzas conservativas, permanece constante. Con rozamiento, parte de la energía mecánica se transfiere a energía interna, pero la energía total sigue conservándose.

![Flujo entre energía almacenada, transferida y disipada](/assets/latex/energy-flow.svg)

## Energía cinética

$$
E_c=\\frac12mv^2.
$$

Depende del cuadrado de la velocidad. Si la velocidad se duplica, la energía cinética se multiplica por cuatro. Un objeto más lento puede tener más energía cinética si su masa es suficientemente grande.

La unidad es el julio:

$$
1\\ \\mathrm J=1\\ \\mathrm{N\\,m}.
$$

## Energía potencial gravitatoria

Cerca de la superficie terrestre:

$$
E_p=mgh.
$$

La altura se mide respecto a un nivel de referencia elegido. Cambiar el cero modifica los valores de $E_p$, pero no las diferencias de energía, que son las que afectan al movimiento.

Para un muelle ideal:

$$
E_{p,e}=\\frac12kx^2.
$$

Esta energía se almacena al deformarlo dentro del límite elástico.

## Conservación sin rozamiento

Una masa cae desde reposo una altura $h=5.0$ m. Si se ignora el aire:

$$
mgh=\\frac12mv^2.
$$

La masa se cancela:

$$
v=\\sqrt{2gh}\\approx\\sqrt{2(9.8)(5.0)}\\approx9.9\\ \\mathrm{m/s}.
$$

El resultado no afirma que la gravedad no dependa de la masa; indica que, en este modelo, energía potencial y cinética contienen el mismo factor $m$.

## Trabajo y cambio de energía

Para una fuerza constante paralela al desplazamiento:

$$
W=Fd.
$$

En general:

$$
W=Fd\\cos\\theta.
$$

El trabajo neto cumple:

$$
W_{\\rm neto}=\\Delta E_c.
$$

Una fuerza perpendicular al desplazamiento realiza trabajo cero, aunque pueda cambiar la dirección de la velocidad. Por ejemplo, la fuerza centrípeta ideal no cambia el módulo de la velocidad.

## Qué hace el rozamiento

Si una caja pierde 120 J de energía mecánica por rozamiento, esa energía se transfiere principalmente a energía interna de la caja y la superficie. No “desaparece”. El balance puede escribirse:

$$
E_{m,i}+W_{\\rm no\\ conservativas}=E_{m,f}.
$$

El trabajo del rozamiento suele ser negativo respecto al movimiento. Su módulo puede calcularse como $F_r d$ cuando la fuerza es constante.

## Potencia y rendimiento

La potencia mide rapidez de transferencia:

$$
P=\\frac Wt=\\frac Et.
$$

Dos máquinas pueden realizar el mismo trabajo, pero la de mayor potencia tarda menos. Si una grúa eleva 200 kg a 6 m en 10 s:

$$
P_{\\rm útil}=\\frac{mgh}{t}
=\\frac{200(9.8)(6)}{10}=1176\\ \\mathrm W.
$$

Con rendimiento del 80 %:

$$
P_{\\rm entrada}=\\frac{1176}{0.80}=1470\\ \\mathrm W.
$$

## Elegir entre fuerzas y energía

Usa Newton cuando necesites aceleración, tensión o normal. Usa energía cuando el problema conecte posiciones, alturas y velocidades sin pedir el tiempo. Ambos métodos deben ser compatibles; elegir el más corto no cambia la física.

## Errores frecuentes

- Usar $mgh$ sin definir diferencia de altura.
- Tratar el rozamiento como pérdida de energía total.
- Confundir potencia con energía consumida.
- Olvidar el cuadrado de la velocidad.
- Aplicar conservación de energía mecánica mientras existe trabajo disipativo sin incluirlo.

## Del ejercicio a un campus organizado

El campus virtual de Método Nebula conecta energía con movimiento, fuerzas, gravitación y calor. Incluye teoría visual, ejercicios por dificultad y problemas resueltos para aprender cuándo usar cada enfoque. El botón de contacto permite acceder a esta ruta desde ESO y continuar con el nivel de Bachillerato.
`;export{e as default};
