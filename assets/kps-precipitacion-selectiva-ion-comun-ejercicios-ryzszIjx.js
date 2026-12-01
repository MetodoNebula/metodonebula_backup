const e=`---
title: "Kps y precipitación selectiva: cómo resolver ejercicios con ion común"
seoTitle: "Kps y precipitación selectiva: ejercicios universitarios"
date: "2026-11-25"
updated: "2026-11-25"
description: "Ejercicios de producto de solubilidad Kps: cociente iónico, precipitación, ion común y separación selectiva para Química General universitaria."
tag: "Química universitaria"
category: "Química"
relatedService: "/clases-particulares/quimica/"
relatedPosts: "equilibrio-quimico-kc-kp-le-chatelier-ejercicios-universidad,acidos-bases-ph-titulaciones-ejercicios-universidad,estequiometria-universitaria-ejercicios-resueltos"
image: "/favicon.svg"
---

Los ejercicios de producto de solubilidad no se resuelven mirando si una sal «parece poco soluble». La decisión depende de comparar el cociente iónico de la mezcla con $K_{ps}$ y, en separaciones, de calcular qué ion alcanza antes su condición de precipitación.

> **Respuesta directa.** Calcula $Q_{ps}$ con las concentraciones actuales. Si $Q_{ps}>K_{ps}$, precipita; si $Q_{ps}<K_{ps}$, la disolución está insaturada; si son iguales, está en equilibrio.

## De la ecuación a Kps

Para una sal poco soluble:

$$
AgCl(s)\\rightleftharpoons Ag^+(aq)+Cl^-(aq),
$$

la expresión es:

$$
K_{ps}=[Ag^+][Cl^-].
$$

El sólido no aparece. Si la sal fuera $CaF_2$:

$$
CaF_2(s)\\rightleftharpoons Ca^{2+}(aq)+2F^-(aq),
$$

entonces:

$$
K_{ps}=[Ca^{2+}][F^-]^2.
$$

El exponente viene de la estequiometría. Ese cuadrado es una fuente muy frecuente de errores.

## Ejercicio: ¿se forma precipitado?

Se mezclan disoluciones de modo que, tras la mezcla, $[Ag^+]=1{,}0\\times10^{-3}$ M y $[Cl^-]=2{,}0\\times10^{-4}$ M. Si $K_{ps}(AgCl)=1{,}8\\times10^{-10}$:

$$
Q_{ps}=(1{,}0\\times10^{-3})(2{,}0\\times10^{-4})=2{,}0\\times10^{-7}.
$$

Como $Q_{ps}>K_{ps}$, la concentración de iones es demasiado alta para mantenerse toda disuelta: se forma AgCl sólido hasta que el producto vuelve a ser $K_{ps}$.

No igualas concentraciones iniciales a las de equilibrio sin justificarlo. Primero decide si precipita; después, si el ejercicio lo pide, planteas el equilibrio final.

## Efecto del ion común

Si añades NaCl a una disolución saturada de AgCl, aumentas $[Cl^-]$. Como $K_{ps}$ debe mantenerse a temperatura fija, la concentración de $[Ag^+]$ en disolución disminuye y puede precipitar más AgCl.

No significa que $K_{ps}$ cambie. Cambia la composición del equilibrio, no la constante.

## Precipitación selectiva

Imagina dos cationes metálicos y añades un anión precipitante poco a poco. Para cada sal, calcula la concentración mínima del anión necesaria:

$$
[\\text{anión}]_{\\text{inicio}}=
\\left(\\frac{K_{ps}}{[\\text{catión}]^a}\\right)^{1/b}.
$$

La sal que necesita menor concentración de anión comienza a precipitar antes. Para decidir si la separación es útil, no basta con saber cuál empieza primero: estudia también cuánto debe precipitar para que la otra comience a hacerlo.

## Qué no debes confundir

- Kps y solubilidad molar no son la misma magnitud.
- Un valor de Kps no se compara directamente entre sales con estequiometrías diferentes sin calcular.
- El ion común altera la solubilidad, no el valor de Kps a temperatura constante.
- Qps se calcula con condiciones actuales; Kps es la referencia de equilibrio.
- Las diluciones por mezcla cambian las concentraciones antes de calcular Qps.

La habilidad central es mantener el orden: dilución, cociente iónico, decisión de precipitación y, solo después, equilibrio. Para practicar equilibrios relacionados, consulta [Kc, Kp y Le Châtelier](/blog/equilibrio-quimico-kc-kp-le-chatelier-ejercicios-universidad/) o trabaja problemas de tu grado con [clases particulares de Química](/clases-particulares/quimica/).
`;export{e as default};
