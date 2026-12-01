const e=`---
title: "GCSE Physics: energy, work and power without confusing joules and watts"
date: "2026-09-22"
updated: "2026-10-28"
description: "Master energy, work, power and efficiency in GCSE Physics through conservation, formulae, a worked problem and error checks."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-forces-exam-questions-en,gcse-physics-electricity-revision-en"
image: "/assets/latex/energy-flow-en.svg"
language: "en"
translation: "gcse-physics-energy-work-power-efficiency"
---

Many answers fail before the calculation because **energy**, **work** and **power** are treated as three names for the same quantity. Energy is stored and transferred; work measures a transfer caused by a force; power measures how quickly the transfer occurs.

The organising question is: **how much energy changes store, and over what time?**

![Energy conservation diagram with useful transfer, dissipated energy and efficiency](/assets/latex/energy-flow-en.svg)

## The balance that must never break

In a closed system, total energy is conserved. It may move from a chemical store to a kinetic store or spread into the surroundings as internal energy, but it does not disappear:

$$
E_{\\text{input}}=E_{\\text{useful}}+E_{\\text{dissipated}}.
$$

“Dissipated” means spread through the surroundings and less useful for the intended purpose, not destroyed.

## Work: a force causing displacement

For a constant force acting along the movement, $W=Fd$. Work is measured in joules, force in newtons and distance in metres. When force and displacement form an angle:

$$
W=Fd\\cos\\theta.
$$

Lifting a box transfers energy to its gravitational store. Pushing a wall that does not move does zero mechanical work on the wall because $d=0$.

## Power: the same energy at a different rate

$$
P=\\frac{E}{t}=\\frac{W}{t}.
$$

A 500 W motor transfers 500 J each second. Two machines may do the same work, but the more powerful one takes less time. A watt is not energy; it is one joule per second.

## Efficiency: compare useful output with input

$$
\\eta=\\frac{E_{\\text{useful}}}{E_{\\text{input}}},\\qquad
\\eta(\\%)=\\frac{E_{\\text{useful}}}{E_{\\text{input}}}\\times100.
$$

Efficiency cannot exceed 100%. A result of 140% means the ratio has been inverted or units have been mixed.

## Worked exam problem

A lift raises 120 kg through 6.0 m in 8.0 s, using 12 kJ. Take $g=9.8\\,\\mathrm{N/kg}$.

$$
E_p=mgh=120\\cdot9.8\\cdot6.0=7056\\ \\mathrm{J},
$$

$$
P_{\\text{useful}}=\\frac{7056}{8.0}=882\\ \\mathrm{W},
$$

$$
\\eta=\\frac{7056}{12000}\\times100=58.8\\%.
$$

The remaining 4944 J is mainly transferred to the surroundings by heating and sound. That sentence completes the physical interpretation.

## Recognising the relationship

| Given data | Physical question | Relationship |
|---|---|---|
| Force and distance | Energy transferred by a force | $W=Fd$ |
| Energy and time | Transfer rate | $P=E/t$ |
| Mass and speed | Kinetic store | $E_k=mv^2/2$ |
| Mass and height | Gravitational store | $E_p=mgh$ |
| Input and useful output | Useful fraction | $\\eta=E_u/E_i$ |

Do not search for a formula merely because it contains every number. Model the energy flow first.

## Mistakes that cost marks

- Calling a quantity in joules “power”.
- Using grams without converting to kilograms.
- Entering 75 instead of 0.75 for 75%.
- Saying energy is “lost” without identifying its destination.
- Rounding every step.
- Giving a result without a unit or interpretation.

## What a strong answer shows

A robust solution exposes **model → equation → substitution with units → result → check**. An efficiency between 0 and 1, power in watts and a closed energy balance provide independent checks.

Método Nebula's virtual campus develops energy, work and power through visual theory, guided examples, exercise banks and exam questions. The contact button opens a route in which formulae form a connected system rather than a list to memorise.
`;export{e as default};
