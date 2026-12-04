const e=`---
title: "A-Level Biology: chi-squared tests for genetic crosses and biological data"
seoTitle: "A-Level Biology: chi-squared genetics test"
date: "2026-09-26"
updated: "2026-09-26"
description: "Apply chi-squared in A-Level Biology: expected ratios, degrees of freedom, critical values and a conclusion that does not overstate the evidence."
tag: "A-Level Biology"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "chi-cuadrado-psicologia-tablas-contingencia,que-prueba-estadistica-utilizar-guia-test-correcto,p-valor-intervalo-confianza-tamano-efecto-ejemplo"
image: "/favicon.svg"
language: "en"
---

Chi-squared tests whether observed category counts are compatible with an expected ratio. In genetics, it does not prove that a model is true; it assesses whether the deviations could reasonably arise by chance under that model.

For each category calculate

$$\\chi^2=\\sum\\frac{(O-E)^2}{E},$$

where $O$ is observed and $E$ is expected. If 160 offspring are expected in a 3:1 ratio, the expected counts are 120 and 40, not 3 and 1.

Degrees of freedom are normally the number of categories minus one when no parameters were estimated from the same data. Choose the stated significance level, compare with the correct critical value and phrase the conclusion accurately: “there is insufficient evidence to reject the null hypothesis”, not “the null hypothesis is proven”.

Expected counts should generally not be extremely small; combine categories only when biologically and statistically defensible. For a broader explanation of contingency calculations, use [chi-squared step by step](/blog/chi-cuadrado-psicologia-tablas-contingencia/).
`;export{e as default};
