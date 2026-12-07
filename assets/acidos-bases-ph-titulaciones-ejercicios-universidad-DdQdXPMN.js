const e=`---
title: "Ácidos, bases, pH y titulaciones: ejercicios resueltos de Química universitaria"
seoTitle: "Ácidos, bases, pH y titulaciones: ejercicios universitarios"
date: "2026-11-25"
updated: "2026-11-25"
description: "Ácidos, bases, pH y valoraciones ácido-base explicados con ejercicios de Química General: Ka, Kb, neutralización y punto de equivalencia."
tag: "Química universitaria"
category: "Química"
relatedService: "/clases-particulares/quimica/"
relatedPosts: "examen-quimica-general-universidad-resuelto,disoluciones-tampon-henderson-hasselbalch-ejercicios-resueltos,equilibrio-quimico-kc-kp-le-chatelier-ejercicios-universidad,estequiometria-universitaria-ejercicios-resueltos"
image: "/favicon.svg"
---

Los ejercicios de ácido-base se resuelven mejor cuando separas la estequiometría de la reacción y el equilibrio que queda después. Esa distinción evita aplicar la misma fórmula de pH a un ácido fuerte, un ácido débil y una disolución tampón.

> **Respuesta directa.** Antes de calcular el pH, identifica si la especie es fuerte o débil y si ha ocurrido una neutralización. En una titulación, compara moles, no volúmenes, para saber qué reactivo sobra.

## Ácidos y bases fuertes

Para un ácido fuerte monoprotónico de concentración $C$, la disociación es prácticamente completa:

$$
[H_3O^+]\\approx C.
$$

Por tanto:

$$
pH=-\\log[H_3O^+].
$$

Si $C=1{,}0\\times10^{-3}$ M, el pH es aproximadamente 3. Esta aproximación debe revisarse en disoluciones muy diluidas, donde la autoionización del agua deja de ser despreciable.

## Ácidos débiles: usa Ka

Para un ácido débil $HA$:

$$
HA+H_2O\\rightleftharpoons H_3O^++A^-,
$$

$$
K_a=\\frac{[H_3O^+][A^-]}{[HA]}.
$$

Si la concentración inicial es $C_0$ y se ioniza una cantidad $x$, la tabla de equilibrio lleva a:

$$
K_a=\\frac{x^2}{C_0-x}.
$$

No sustituyas directamente $x$ por la concentración inicial. Primero decide si la aproximación $C_0-x\\approx C_0$ es razonable y comprueba después el porcentaje de ionización.

## Ejercicio: neutralización antes del pH

Se mezclan 25,0 mL de HCl 0,100 M con 20,0 mL de NaOH 0,100 M.

Los moles iniciales son:

$$
n(HCl)=0{,}0250\\cdot0{,}100=2{,}50\\times10^{-3},
$$

$$
n(NaOH)=0{,}0200\\cdot0{,}100=2{,}00\\times10^{-3}.
$$

La reacción es 1:1, así que sobran $0{,}50\\times10^{-3}$ moles de ácido. El volumen final es 45,0 mL:

$$
[H_3O^+]=\\frac{0{,}50\\times10^{-3}}{0{,}0450}=1{,}11\\times10^{-2}\\,\\text{M}.
$$

Finalmente, $pH\\approx1{,}95$. El orden correcto ha sido moles, reactivo limitante, concentración del exceso y pH.

## Titulación y punto de equivalencia

En una valoración ácido fuerte–base fuerte, el punto de equivalencia aparece cuando los moles reaccionan en la proporción de la ecuación. Para:

$$
HCl+NaOH\\rightarrow NaCl+H_2O,
$$

la proporción es 1:1. Si el ácido o la base tiene más de un protón o grupo hidroxilo disponible, la estequiometría puede cambiar.

El indicador debe cambiar de color cerca del salto de pH de la curva. No se elige porque tenga un color atractivo: se selecciona por su intervalo de viraje y la valoración concreta.

## Qué cambia con ácido débil y base fuerte

Al titular un ácido débil con una base fuerte, antes de equivalencia suele existir una mezcla de ácido y base conjugada: una disolución tampón. En la semiequivalencia:

$$
pH=pK_a.
$$

En equivalencia, la base conjugada puede hidrolizarse y el pH no tiene por qué ser 7. Es uno de los motivos por los que copiar el método de ácido fuerte–base fuerte falla.

## Errores frecuentes

- Calcular pH antes de completar la neutralización.
- Restar volúmenes en lugar de comparar moles.
- Tratar todo ácido como si fuese fuerte.
- Usar Henderson–Hasselbalch sin una pareja ácido-base conjugada presente.
- Igualar punto final de indicador y equivalencia sin justificar la elección.

Para reforzar los equilibrios implicados, continúa con [equilibrio químico: Kc, Kp y Le Châtelier](/blog/equilibrio-quimico-kc-kp-le-chatelier-ejercicios-universidad/). Puedes preparar Química General, Bioquímica o Ingeniería con [clases particulares de Química](/clases-particulares/quimica/) ajustadas a tu temario.
`;export{e as default};
