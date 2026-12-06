const e=`---
title: "Cantidad de movimiento y choques en Bachillerato: conserva el vector, no solo los números"
seoTitle: "Cantidad de movimiento y choques en Bachillerato"
date: "2026-08-25"
updated: "2026-08-25"
description: "Resuelve cantidad de movimiento, impulso y choques en Bachillerato: conservación vectorial, colisiones elásticas e inelásticas."
tag: "Física Bachillerato"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-bachillerato/"
relatedPosts: "eso-fisica-quimica-leyes-newton-dinamica,eso-fisica-quimica-energia-mecanica,diagramas-cuerpo-libre-metodo-errores-frecuentes"
image: "/assets/latex/momentum-collision.svg"
---

En un choque, la cantidad de movimiento puede conservarse aunque la energía cinética no. El error habitual es tratar velocidades opuestas como módulos positivos y perder el carácter vectorial del problema.

> **Respuesta directa.** Si el impulso externo neto durante el choque es despreciable, $\\sum\\vec p_i=\\sum\\vec p_f$. Elige un sentido positivo y conserva signos. Solo en un choque elástico se conserva además la energía cinética.

![Dos cuerpos antes y después de una colisión con conservación del momento](/assets/latex/momentum-collision.svg)

## Momento lineal e impulso

$$
\\vec p=m\\vec v.
$$

Su unidad es $\\mathrm{kg\\,m/s}$. El impulso de una fuerza es:

$$
\\vec J=\\int\\vec F\\,dt=\\Delta\\vec p.
$$

Si la fuerza es aproximadamente constante:

$$
\\vec J=\\vec F\\Delta t.
$$

El área bajo una gráfica fuerza–tiempo representa impulso. Aumentar el tiempo de frenado para el mismo cambio de momento reduce la fuerza media; esta es la idea detrás de airbags y zonas de deformación.

## Por qué se conserva

Durante una colisión, las fuerzas internas aparecen por pares de acción y reacción y producen impulsos opuestos. Si el impulso externo es pequeño frente a ellos:

$$
m_1u_1+m_2u_2=m_1v_1+m_2v_2.
$$

Esta ecuación es por componentes. En dos dimensiones se conserva por separado en $x$ e $y$.

## Choque perfectamente inelástico

Dos cuerpos quedan unidos tras chocar. Entonces comparten velocidad final $v$:

$$
m_1u_1+m_2u_2=(m_1+m_2)v.
$$

Ejemplo: un carro de 2 kg a 4 m/s alcanza otro de 3 kg en reposo y quedan unidos:

$$
v=\\frac{2(4)+3(0)}{5}=1.6\\ \\mathrm{m/s}.
$$

La energía cinética inicial es 16 J y la final:

$$
E_{c,f}=\\frac12(5)(1.6)^2=6.4\\ \\mathrm J.
$$

Los 9.6 J restantes se transforman en deformación, sonido y energía interna; la energía total no desaparece.

## Choque elástico

Además del momento:

$$
\\frac12m_1u_1^2+\\frac12m_2u_2^2
=
\\frac12m_1v_1^2+\\frac12m_2v_2^2.
$$

En una dimensión puede usarse también que la rapidez relativa de aproximación coincide con la de separación:

$$
u_1-u_2=-(v_1-v_2).
$$

Esta relación no sustituye la conservación de momento: se utiliza junto a ella.

## Explosiones y retroceso

Si un sistema parte en reposo, su momento total inicial es cero. Tras separarse:

$$
m_1\\vec v_1+m_2\\vec v_2=0.
$$

Los momentos son opuestos, pero las velocidades no tienen por qué tener el mismo módulo. El cuerpo de menor masa adquiere mayor rapidez.

## Choques en dos dimensiones

Se eligen ejes y se proyecta:

$$
\\sum p_{x,i}=\\sum p_{x,f},
\\qquad
\\sum p_{y,i}=\\sum p_{y,f}.
$$

Un diagrama con ángulos y sentidos evita asignar signos por intuición. Si el sistema estaba inicialmente sobre el eje $x$, las componentes finales en $y$ deben cancelarse.

## Errores frecuentes

- Conservar energía cinética en cualquier choque.
- Usar todos los módulos como positivos.
- Olvidar que el momento es vectorial.
- Confundir fuerza grande con impulso necesariamente grande.
- Conservar el momento de un cuerpo aislado en vez del sistema completo.

## Del balance a una preparación sólida

El campus virtual de Método Nebula conecta Newton, impulso, choques y energía con teoría visual, ejercicios por dificultad y problemas de Bachillerato resueltos. El botón de contacto permite acceder a la ruta y practicar la elección del sistema y de los signos con corrección detallada.
`;export{e as default};
