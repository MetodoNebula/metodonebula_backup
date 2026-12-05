const e=`---
title: "A-Level Physics: capacitor discharge, time constant and logarithmic graphs"
seoTitle: "A-Level Physics capacitor discharge: worked example"
date: "2026-12-05"
updated: "2026-12-05"
description: "Work through capacitor discharge, calculate the time constant and use a logarithmic graph to estimate resistance or capacitance."
tag: "A-Level Physics"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "a-level-physics-required-practical-uncertainty-gradient-en,ib-physics-uncertainties-graphs-data-analysis-en,circuitos-corriente-continua-problemas-resueltos-universidad"
image: "/favicon.svg"
language: "en"
---

In an ideal resistor–capacitor discharge, charge, voltage magnitude and current magnitude fall exponentially. The same time constant describes each, but the sign of current depends on the chosen direction.

## From circuit equation to exponential

For a capacitor initially at voltage $V_0$ discharging through a constant resistance $R$,

$$V(t)=V_0e^{-t/(RC)},\\qquad Q(t)=CV(t),\\qquad |I(t)|=\\frac{V_0}{R}e^{-t/(RC)}.$$

The model assumes constant $R$ and $C$, negligible leakage through other paths and no continuing supply. The time constant is $\\tau=RC$; resistance in ohms multiplied by capacitance in farads gives seconds.

## Worked example

A $1000\\,\\mu\\text{F}$ capacitor is charged to $12.0\\,\\text{V}$ and discharged through $2.0\\,\\text{k}\\Omega$. Convert before multiplying:

$$C=1.0\\times10^{-3}\\,\\text{F},\\quad R=2.0\\times10^3\\,\\Omega,\\quad \\tau=2.0\\,\\text{s}.$$

After $3.0\\,\\text{s}$, $V=12.0e^{-3/2}\\approx2.68\\,\\text{V}$. The charge remaining is $Q=CV\\approx2.68\\times10^{-3}\\,\\text{C}$. At $t=\\tau$, the voltage is $V_0/e$, about 36.8% of its initial value; it has **not** dropped by 36.8%.

## Extracting the time constant from data

Taking natural logarithms gives

$$\\ln(V/V_0)=-\\frac{t}{RC}.$$

A graph of $\\ln(V/V_0)$ against $t$ has gradient $m=-1/(RC)$. If $m=-0.48\\,\\text{s}^{-1}$, the experimental time constant is $-1/m\\approx2.08\\,\\text{s}$. With a known $R=2.0\\,\\text{k}\\Omega$, this gives $C\\approx1.04\\times10^{-3}\\,\\text{F}$.

Use the gradient of a best-fit line and report its units. A voltmeter with finite input resistance adds a parallel discharge path; it can shorten the measured time constant. Repeated readings reveal scatter but do not remove that systematic effect.

## Energy is not proportional to voltage

Initially $E_0=\\frac12CV_0^2=0.072\\,\\text{J}$. At $t=\\tau$, energy is $E_0e^{-2}$, about 13.5% of its initial value. Squaring the voltage factor is essential when comparing stored energies.
`;export{e as default};
