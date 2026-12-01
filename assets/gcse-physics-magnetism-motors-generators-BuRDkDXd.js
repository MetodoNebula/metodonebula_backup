const e=`---
title: "Magnetismo GCSE: cómo entender motores, generadores e inducción sin memorizar dibujos"
seoTitle: "Magnetismo GCSE: motores, generadores e inducción"
date: "2026-07-30"
updated: "2026-07-30"
description: "Domina magnetismo GCSE: campos, fuerza sobre conductores, motores, inducción, generadores, transformadores y preguntas de examen."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-electricity-revision,gcse-physics-forces-exam-questions,gcse-physics-energy-work-power-efficiency"
image: "/assets/latex/magnetism-motor-generator.svg"
language: "es"
translation: "gcse-physics-magnetism-motors-generators-en"
---

Los motores y los generadores suelen parecer dos temas distintos. En realidad son la misma interacción vista en sentidos opuestos: una corriente en un campo puede producir movimiento, y un movimiento que cambia el flujo magnético puede producir una tensión.

> **Respuesta directa.** En un motor, la corriente y el campo magnético originan una fuerza sobre el conductor. En un generador, el movimiento relativo entre conductor y campo induce una diferencia de potencial. El examen exige identificar qué cambia, aplicar la dirección correcta y explicar la transferencia de energía.

![Conductor con corriente entre polos magnéticos y par de fuerzas](/assets/latex/magnetism-motor-generator.svg)

## Campo magnético y corriente

Las líneas de campo salen del polo norte y entran en el polo sur. Su separación representa intensidad: cuanto más próximas, mayor campo. Una corriente también crea campo alrededor del conductor; en un cable recto forma circunferencias concéntricas.

En un solenoide, los campos de cada espira se suman y producen un patrón parecido al de un imán de barra. El campo aumenta al elevar la corriente, añadir espiras por unidad de longitud o introducir un núcleo de hierro.

## Fuerza sobre un conductor

Un conductor de longitud $L$ que transporta corriente $I$ dentro de un campo $B$ experimenta, si es perpendicular:

$$
F=BIL.
$$

En general:

$$
F=BIL\\sin\\theta.
$$

La fuerza es máxima a $90^\\circ$ y nula cuando el conductor es paralelo al campo. La dirección es perpendicular tanto a la corriente como al campo; debe determinarse con la regla indicada por el currículo, no observando el dibujo “a ojo”.

## Efecto motor

Una bobina rectangular tiene fuerzas opuestas en sus dos lados. No se cancelan como efecto rotacional porque actúan en líneas distintas: forman un par que hace girar la bobina.

En un motor de corriente continua, el conmutador invierte la corriente cada media vuelta para conservar el sentido del par. Las escobillas mantienen el contacto eléctrico. Sin esa inversión, la bobina tendería a detenerse y regresar.

## Ejemplo cuantitativo

Un cable de $0.08\\ \\mathrm m$ conduce $3.0\\ \\mathrm A$ perpendicularmente a un campo de $0.50\\ \\mathrm T$:

$$
F=(0.50)(3.0)(0.08)=0.12\\ \\mathrm N.
$$

Si el ángulo fuese $30^\\circ$:

$$
F=0.12\\sin30^\\circ=0.060\\ \\mathrm N.
$$

La comprobación útil es dimensional: tesla por amperio y metro produce newton.

## Inducción y generadores

Se induce tensión cuando cambia el flujo magnético enlazado con un conductor. Puede cambiar porque el imán se mueve, la bobina gira, varía el campo o cambia el área efectiva.

Una variación más rápida produce mayor tensión. También aumenta con un campo más intenso o más espiras. La corriente inducida crea un efecto que se opone al cambio que la produjo; por eso generar electricidad requiere trabajo mecánico.

## Transformadores

Una corriente alterna en la bobina primaria crea un campo cambiante en el núcleo. Ese cambio induce tensión en la secundaria:

$$
\\frac{V_s}{V_p}=\\frac{N_s}{N_p}.
$$

En un transformador ideal:

$$
V_pI_p=V_sI_s.
$$

Elevar la tensión reduce la corriente para la misma potencia y disminuye las pérdidas $I^2R$ en las líneas de transporte.

## Errores frecuentes de examen

- Confundir campo magnético con fuerza magnética.
- Dibujar líneas de campo que se cruzan.
- Afirmar que basta un campo constante para inducir tensión sin ningún cambio.
- Olvidar que un transformador necesita corriente alterna.
- Explicar el generador sin mencionar transferencia de energía mecánica a eléctrica.

## Preparar magnetismo con continuidad

El campus virtual de Método Nebula conecta electricidad, fuerzas, energía, motores y generadores con teoría visual, ejercicios graduados y preguntas GCSE resueltas. El botón de contacto da acceso a un itinerario bilingüe donde cada regla de dirección se practica junto a su explicación física y su cálculo.
`;export{e as default};
