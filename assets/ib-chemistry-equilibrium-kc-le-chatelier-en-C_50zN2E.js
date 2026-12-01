const e=`---
title: "IB Chemistry: equilibrium, Kc and Le Châtelier explained"
seoTitle: "IB Chemistry: Equilibrium, Kc and Le Châtelier"
date: "2026-10-16"
updated: "2026-11-10"
description: "IB Chemistry equilibrium explained with dynamic equilibrium, Kc expressions, reaction quotient and Le Châtelier reasoning."
tag: "IB Chemistry"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-rates-collision-theory-en,gcse-chemistry-acids-bases-salts-en,ib-chemistry-stoichiometry-moles-limiting-reagent-en"
image: "/favicon.svg"
language: "en"
---

Chemical equilibrium is dynamic: forward and reverse reactions continue, but at equal rates. Concentrations remain constant in a closed system because the two changes balance, not because the reaction has stopped.

> **Direct answer.** Write the balanced equation, build the equilibrium expression from concentrations of the relevant species and compare the reaction quotient with $K_c$ when deciding the direction of change. A catalyst changes rates, not the equilibrium constant or position.

## Constructing the equilibrium constant expression

For

$$
\\mathrm{N_2}+3\\mathrm{H_2}\\rightleftharpoons2\\mathrm{NH_3},
$$

$$
K_c=\\frac{[\\mathrm{NH_3}]^2}{[\\mathrm{N_2}][\\mathrm{H_2}]^3}.
$$

The exponents come from the coefficients in the balanced equation. Pure solids and pure liquids have constant activity in the usual school-level treatment, so they are omitted from the expression.

## Reaction quotient versus equilibrium constant

The expression for $Q_c$ has the same form as $K_c$, but uses current concentrations rather than equilibrium concentrations.

- If $Q_c<K_c$, the reaction proceeds forward overall.
- If $Q_c>K_c$, the reaction proceeds backward overall.
- If $Q_c=K_c$, the system is at equilibrium.

This comparison is more precise than trying to memorise a direction for every possible disturbance.

## Le Châtelier with a reason

Increasing the concentration of a reactant raises the denominator of $Q_c$ and makes $Q_c$ smaller than $K_c$, so the system shifts forward. Temperature is different: it changes the value of $K_c$ because it changes the balance of energies. Treat exothermic and endothermic directions as part of the equation.

Pressure affects gaseous equilibria when the number of gas moles differs between sides. It does not automatically favour a reaction merely because pressure changed.

## Worked equilibrium table

For $\\mathrm{A}\\rightleftharpoons\\mathrm{B}$, suppose initially $[\\mathrm A]=0.80$ and $[\\mathrm B]=0.20\\ \\mathrm{mol\\,dm^{-3}}$. If $0.15\\ \\mathrm{mol\\,dm^{-3}}$ of A reacts forward, the equilibrium concentrations are $[\\mathrm A]=0.65$ and $[\\mathrm B]=0.35$.

$$
K_c=\\frac{[\\mathrm B]}{[\\mathrm A]}=\\frac{0.35}{0.65}=0.538.
$$

For coefficients other than one, the changes must follow the stoichiometric ratio. That is why the balanced equation comes before the table.

## Temperature deserves a separate argument

Changing concentration or pressure changes $Q_c$ while $K_c$ stays fixed at constant temperature. Changing temperature changes $K_c$ itself. State whether the forward reaction is exothermic or endothermic before predicting the direction.

## Pressure is a particle-count argument

For a gaseous equilibrium, decreasing the volume makes all gas concentrations larger at once. The direction then depends on which side has fewer moles of gas. For $\\mathrm{N_2}+3\\mathrm{H_2}\\rightleftharpoons2\\mathrm{NH_3}$, four moles of gas on the left correspond to two on the right, so compression favours the right-hand side. If both sides have the same number of gaseous moles, pressure has no positional effect even though individual concentrations changed.

This reasoning applies only to gases. A solid added to a heterogeneous equilibrium does not enter the concentration expression in the usual school-level model.

## Essential checks

- Balance before writing $K_c$.
- Do not include catalyst concentration in the expression.
- Distinguish a change in equilibrium position from a faster approach to equilibrium.
- Use a table of initial, change and equilibrium amounts when algebra is needed.

For original practice and feedback on the reasoning, see [GCSE and IB preparation](/clases-particulares/gcse-ib/). This connects naturally with [stoichiometry](/blog/ib-chemistry-stoichiometry-moles-limiting-reagent-en/) and rate ideas from [collision theory](/blog/gcse-chemistry-rates-collision-theory-en/).
`;export{e as default};
