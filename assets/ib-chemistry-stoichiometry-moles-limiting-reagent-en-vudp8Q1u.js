const e=`---
title: "IB Chemistry: stoichiometry, moles and limiting reagent problems"
seoTitle: "IB Chemistry: Stoichiometry, Moles and Limiting Reagent Problems"
date: "2026-10-14"
updated: "2026-11-10"
description: "IB Chemistry stoichiometry explained through balanced equations, moles, concentrations, gases and limiting reagent calculations."
tag: "IB Chemistry"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-equations-moles-revision-en,gcse-chemistry-acids-bases-salts-en,ib-gcse-como-preparar-examenes-internacionales"
image: "/favicon.svg"
language: "en"
---

Stoichiometry is the link between a balanced equation and measurable amounts. The coefficients describe mole ratios; they do not describe masses or volumes until those quantities have been converted to moles.

> **Direct answer.** Balance the equation first, convert every known amount to moles, apply the coefficient ratio, then convert only the requested amount back to mass, volume, concentration or particle number.

## The mole as a bridge

Mass and amount of substance are related by

$$
n=\\frac{m}{M}.
$$

For a solution,

$$
n=cV,
$$

where $V$ must be in dm$^3$ if concentration is in mol dm$^{-3}$. A volume of 250 cm$^3$ is 0.250 dm$^3$, not 250 dm$^3$.

## A limiting reagent example

Consider

$$
2\\mathrm{H_2}+\\mathrm{O_2}\\rightarrow2\\mathrm{H_2O}.
$$

Suppose there are 3.0 mol of $\\mathrm{H_2}$ and 2.0 mol of $\\mathrm{O_2}$. The available hydrogen would require 1.5 mol of oxygen. Since 2.0 mol are available, hydrogen is limiting.

The mole ratio between $\\mathrm{H_2}$ and water is 1:1, so 3.0 mol of water can form. Identifying the limiting reagent before calculating product prevents an impossible answer.

## Yield and atom economy

Percentage yield compares actual product to the theoretical maximum:

$$
\\%\\ \\mathrm{yield}=\\frac{\\mathrm{actual\\ yield}}{\\mathrm{theoretical\\ yield}}\\times100.
$$

It is not a correction factor to apply before working out the limiting reactant. First find the theoretical amount from the balanced equation, then compare it with what was obtained.

## Worked problem: concentration to mass

What mass of sodium chloride is present in $150\\ \\mathrm{cm^3}$ of a $0.200\\ \\mathrm{mol\\,dm^{-3}}$ solution? First, $150\\ \\mathrm{cm^3}=0.150\\ \\mathrm{dm^3}$.

$$
n=cV=0.200\\times0.150=0.0300\\ \\mathrm{mol}.
$$

With $M(\\mathrm{NaCl})=58.44\\ \\mathrm{g\\,mol^{-1}}$,

$$
m=nM=0.0300\\times58.44=1.75\\ \\mathrm{g}.
$$

The calculation has two distinct conversions: volume to dm$^3$, then moles to mass. Combining them in one unexplained calculator line makes mistakes difficult to find.

## Experimental quantities are not exact

Measured masses, volumes and concentrations carry uncertainty. Keep guard digits during calculation, report an appropriate final precision and distinguish an experimental yield below 100% from an arithmetic error.

## A gas-volume route through a calculation

If a reaction question gives a gas volume, the same route still applies: volume becomes amount, the balanced-equation ratio is used, and the requested quantity is recovered at the end. Do not apply a molar gas volume before checking the stated temperature and pressure. Those conditions decide which relationship is valid.

For example, if a stated molar volume is $24.0\\ \\mathrm{dm^3\\,mol^{-1}}$, then $0.480\\ \\mathrm{dm^3}$ represents $0.0200\\ \\mathrm{mol}$. That conversion is a starting point, not evidence that any other species also has $0.0200\\ \\mathrm{mol}$: the coefficients decide that next step.

## Errors worth checking

- Coefficients change mole ratios, never subscripts in a formula.
- Relative formula mass has units of g mol$^{-1}$ when used as molar mass.
- State which reactant is limiting and show the comparison.
- Round only at the end unless a question specifies otherwise.

For Chemistry support based on your programme and assessment format, see [GCSE and IB preparation](/clases-particulares/gcse-ib/). The linked guide on [equations and moles](/blog/gcse-chemistry-equations-moles-revision-en/) provides additional practice foundations.
`;export{e as default};
