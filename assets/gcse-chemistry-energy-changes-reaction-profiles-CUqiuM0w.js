const e=`---
title: "Cambios energéticos GCSE: perfiles de reacción, enlaces y calorimetría explicados con rigor"
seoTitle: "Cambios energéticos GCSE: perfiles y calorimetría"
date: "2026-07-27"
updated: "2026-07-27"
description: "Aprende cambios energéticos GCSE: reacciones exotérmicas y endotérmicas, perfiles, energía de activación, enlaces y calorimetría."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-rates-collision-theory,gcse-chemistry-bonding-revision,gcse-chemistry-equations-moles-revision"
image: "/assets/latex/reaction-energy-profile.svg"
language: "es"
translation: "gcse-chemistry-energy-changes-reaction-profiles-en"
---

Decir que una reacción “libera calor” no basta para responder bien una pregunta GCSE. Hay que distinguir el sistema del entorno, interpretar niveles de energía y explicar por qué romper enlaces absorbe energía mientras formar enlaces la libera.

> **Respuesta directa.** Una reacción es exotérmica si transfiere energía del sistema al entorno y $\\Delta H<0$; es endotérmica si el sistema toma energía y $\\Delta H>0$. La energía de activación es la barrera inicial, no el cambio energético total.

![Perfil energético exotérmico con energía de activación y cambio de entalpía](/assets/latex/reaction-energy-profile.svg)

## Exotérmica o endotérmica

En una reacción exotérmica, la temperatura del entorno suele aumentar. Combustión, neutralización y muchas oxidaciones son ejemplos. Los productos quedan a menor energía que los reactivos.

En una reacción endotérmica, el entorno suele enfriarse. Algunas descomposiciones térmicas y bolsas frías instantáneas son ejemplos. Los productos quedan a mayor energía.

El signo se refiere al sistema:

$$
\\Delta H=H_{productos}-H_{reactivos}.
$$

## Leer un perfil energético

El eje vertical representa energía y el horizontal, avance de la reacción. La diferencia vertical entre reactivos y el máximo es la energía de activación $E_a$. La diferencia entre productos y reactivos es $\\Delta H$.

No debe calcularse $\\Delta H$ desde la cima. La cima representa un estado de transición temporal; no es ni reactivo ni producto.

## Romper y formar enlaces

Romper enlaces necesita energía. Formar enlaces libera energía. Una estimación con energías de enlace es:

$$
\\Delta H=\\sum E(\\text{enlaces rotos})-\\sum E(\\text{enlaces formados}).
$$

Si se libera más al formar enlaces de lo que se absorbe al romperlos, el resultado es negativo y la reacción es exotérmica.

## Ejemplo con energías de enlace

Para una reacción con $620\\ \\mathrm{kJ/mol}$ absorbidos al romper enlaces y $790\\ \\mathrm{kJ/mol}$ liberados al formar otros:

$$
\\Delta H=620-790=-170\\ \\mathrm{kJ/mol}.
$$

El signo negativo y las unidades por mol son parte de la respuesta. No se debe escribir simplemente $170\\ \\mathrm{kJ}$.

## Calorimetría

La energía transferida al agua o a una disolución se aproxima mediante:

$$
q=mc\\Delta T.
$$

$m$ se expresa normalmente en gramos, $c$ en $\\mathrm{J\\,g^{-1}\\,^{\\circ}C^{-1}}$ y $\\Delta T$ en grados Celsius. Si se necesita energía molar:

$$
\\Delta H=-\\frac{q}{n}.
$$

El signo cambia porque el calor ganado por el entorno fue perdido por la reacción.

## Catalizadores

Un catalizador ofrece una ruta alternativa con menor $E_a$. Aumenta la proporción de colisiones capaces de reaccionar, pero no cambia $\\Delta H$, los niveles inicial y final ni la posición del equilibrio.

En un perfil, la curva catalizada tiene un máximo más bajo y los mismos puntos de partida y llegada.

## Evaluar un experimento

La calorimetría escolar suele subestimar la energía liberada porque se pierde calor al aire y al recipiente, la combustión puede ser incompleta o parte del combustible se evapora. Mejoras razonables son aislar, tapar, reducir la distancia a la llama y medir con mayor precisión.

Una buena evaluación conecta cada limitación con la dirección del error, no se limita a decir “error humano”.

## Llevar la energía química al examen

El campus virtual de Método Nebula conecta enlace, perfiles energéticos, velocidad y equilibrio mediante teoría visual, cálculos graduados y preguntas GCSE resueltas. El botón de contacto da acceso a una ruta bilingüe para practicar explicación, ecuación y evaluación experimental como una sola competencia.
`;export{e as default};
