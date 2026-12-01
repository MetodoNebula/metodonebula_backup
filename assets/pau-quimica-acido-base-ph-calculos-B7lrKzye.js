const e=`---
title: "Ácido-base y pH PAU: ejercicios resueltos de neutralización y equilibrio"
seoTitle: "Ácido-base PAU: ejercicios resueltos de pH"
date: "2026-10-02"
updated: "2026-10-31"
description: "Ácido-base y pH para Química PAU: especies, fuertes y débiles, neutralización, valoración, ejemplo y errores frecuentes."
tag: "PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "pau-quimica-equilibrio-quimico-estudiar,preparar-selectividad-con-calendario"
image: "/assets/latex/titration-curve.svg"
---

En ácido-base, la calculadora suele aparecer demasiado pronto. El pH es el último resultado de una cadena: identificar especies, escribir la reacción, decidir si hay estequiometría o equilibrio y obtener la concentración relevante. Si esos pasos se invierten, el logaritmo solo oculta el error.

![Curva de valoración con zona tampón y punto de equivalencia](/assets/latex/titration-curve.svg)

## Brønsted–Lowry: empieza por los protones

Un ácido dona protones y una base los acepta. En:

$$
\\mathrm{HA+H_2O\\rightleftharpoons A^-+H_3O^+},
$$

$HA/A^-$ y $H_2O/H_3O^+$ son pares conjugados. Identificarlos ayuda a predecir reacciones y a entender sales, hidrólisis y disoluciones tampón.

## Fuerte no significa concentrado

“Fuerte” describe el grado de ionización; “concentrado” describe cuánta sustancia hay por volumen. Un ácido fuerte puede estar muy diluido y uno débil puede estar concentrado. Confundir ambas ideas conduce a conclusiones incorrectas sobre pH y conductividad.

## La ruta de decisión

1. Identifica todas las especies y cantidades.
2. Si se mezclan ácido y base, resuelve primero la neutralización.
3. Determina qué especie queda después de la reacción.
4. Decide si la concentración de $H_3O^+$ u $OH^-$ es directa o procede de un equilibrio.
5. Calcula pH o pOH y comprueba el orden de magnitud.

## Ejemplo: ácido fuerte

Para una disolución ideal de HCl $2.0\\times10^{-3}$ mol/L, suponiendo disociación completa:

$$
[H_3O^+]=2.0\\times10^{-3}\\ \\mathrm{mol/L}.
$$

Entonces:

$$
pH=-\\log(2.0\\times10^{-3})\\approx2.70.
$$

La respuesta debe ser ácida y coherente con una concentración milimolar.

## Ejemplo: neutralización antes del pH

Se mezclan 25,0 mL de HCl 0,100 M y 20,0 mL de NaOH 0,100 M.

Moles de ácido: $0.0250\\cdot0.100=2.50\\times10^{-3}$ mol.

Moles de base: $0.0200\\cdot0.100=2.00\\times10^{-3}$ mol.

Queda un exceso de $5.0\\times10^{-4}$ mol de ácido en 45,0 mL:

$$
[H_3O^+]=\\frac{5.0\\times10^{-4}}{0.0450}=1.11\\times10^{-2}\\ \\mathrm{M}.
$$

Por tanto, $pH\\approx1.95$. Promediar concentraciones habría dado una respuesta sin fundamento.

## Ácidos débiles y equilibrio

Para un ácido débil, plantea:

$$
K_a=\\frac{[A^-][H_3O^+]}{[HA]}.
$$

Usa una tabla de equilibrio, resuelve la incógnita y comprueba si cualquier aproximación realizada es consistente. No apliques automáticamente $[H_3O^+]=c_0$.

### Ejercicio resuelto: ácido débil

Calcula el pH de una disolución $0.10\\ \\mathrm M$ de un ácido monoprótico con $K_a=1.8\\times10^{-5}$.

Si $x=[H_3O^+]$:

$$
K_a=\\frac{x^2}{0.10-x}.
$$

Como primera aproximación, $0.10-x\\approx0.10$:

$$
x\\approx\\sqrt{(1.8\\times10^{-5})(0.10)}
=1.34\\times10^{-3}\\ \\mathrm M.
$$

$$
pH=-\\log(1.34\\times10^{-3})\\approx2.87.
$$

La fracción disociada es $x/0.10=1.34\\,\\%$, suficientemente pequeña para justificar la aproximación habitual del 5 %.

## Valoraciones: interpreta la curva

Antes del punto de equivalencia puede existir exceso de reactivo o zona tampón, según los reactivos. En equivalencia, los moles han reaccionado en la proporción estequiométrica, pero el pH no tiene por qué ser 7 si intervienen especies débiles. Después de equivalencia domina el reactivo añadido en exceso.

El indicador debe cambiar de color dentro del salto de pH relevante, no simplemente “cerca de 7”.

## Errores frecuentes

- Calcular pH antes de resolver la neutralización.
- Confundir volumen en mL con litros al hallar moles.
- Suponer que equivalencia implica siempre pH 7.
- Tratar un ácido débil como completamente disociado.
- Olvidar el volumen total después de mezclar.
- Entregar un pH incompatible con la especie que queda en exceso.

## Práctica inteligente

Alterna un ácido fuerte, uno débil, una neutralización y una valoración. En cada ejercicio escribe la ruta antes de calcular. Después mezcla ácido-base con equilibrio y estequiometría, como ocurre en preguntas de PAU.

El campus virtual de Método Nebula desarrolla ácido-base desde especies y equilibrio hasta valoraciones y preguntas de examen, con ejemplos, ejercicios y errores comunes. Si quieres saber qué parte de la cadena falla y practicarla en orden, utiliza el botón de contacto.
`;export{e as default};
