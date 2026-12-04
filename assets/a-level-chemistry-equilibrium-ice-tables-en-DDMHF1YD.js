const e=`---
title: "A-Level Chemistry equilibrium: ICE tables, Kc and the direction of change"
seoTitle: "A-Level Chemistry: Kc and ICE tables"
date: "2026-09-17"
updated: "2026-09-17"
description: "Solve A-Level Chemistry equilibrium problems with ICE tables: construct Kc correctly, use stoichiometry, test an approximation and explain equilibrium shifts."
tag: "A-Level Chemistry"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "ib-chemistry-equilibrium-kc-le-chatelier-en,pau-quimica-equilibrio-quimico-estudiar,pau-quimica-cinetica-arrhenius-velocidad"
image: "/favicon.svg"
language: "en"
---

An ICE table is a bookkeeping device, not a substitute for chemistry. Before entering numbers, balance the equation and decide whether the question gives equilibrium concentrations, initial concentrations or a value of $K_c$.

For $A+B\\rightleftharpoons C$, an initial mixture $[A]=0.80$, $[B]=0.50$, $[C]=0$ and an equilibrium amount $x$ of C gives:

|             |        A |        B |    C |
| ----------- | -------: | -------: | ---: |
| initial     |     0.80 |     0.50 |    0 |
| change      |     $-x$ |     $-x$ | $+x$ |
| equilibrium | $0.80-x$ | $0.50-x$ |  $x$ |

Then

$$K_c=\\frac{[C]}{[A][B]}=\\frac{x}{(0.80-x)(0.50-x)}.$$

Concentrations are raised to their stoichiometric powers; solids and pure liquids do not appear in $K_c$. If you use an approximation such as $0.80-x\\approx0.80$, test afterwards that $x$ is small relative to 0.80. An untested approximation can create a precise-looking wrong answer.

For the molecular explanation of changing concentration, temperature or pressure, compare with [Le Châtelier and Kc for IB Chemistry](/blog/ib-chemistry-equilibrium-kc-le-chatelier-en/).
`;export{e as default};
