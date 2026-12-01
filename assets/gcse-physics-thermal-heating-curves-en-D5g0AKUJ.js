const e=`---
title: "GCSE Physics: heating curves, specific heat capacity and state changes without mixing formulas"
seoTitle: "Heating Curves GCSE Physics: Specific Heat Capacity and Questions"
date: "2026-10-12"
updated: "2026-11-09"
description: "Heating curves GCSE Physics: specific heat capacity, latent heat, changes of state, particle models and questions."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-energy-work-power-efficiency-en,gcse-physics-waves-refraction-en,gcse-physics-forces-exam-questions-en"
image: "/assets/latex/gcse-heating-curve.svg"
language: "en"
translation: "gcse-physics-thermal-heating-curves"
---

On a heating curve, a horizontal line does not mean that energy transfer has stopped. The supplied energy is changing particle arrangement rather than increasing temperature.

> **Direct answer.** Use $Q=mc\\Delta T$ when temperature changes within one state and $Q=mL$ during a change of state. On a plateau, temperature remains constant while internal energy increases.

![Heating curve with sloping sections and state-change plateaus](/assets/latex/gcse-heating-curve.svg)

## Temperature and internal energy

Temperature is linked to the particles' mean kinetic energy. Internal energy includes kinetic energy and potential energy associated with particle interactions.

Heating a solid usually increases particle vibration. During melting, energy partly overcomes the forces holding the structure together.

## Sloping sections

When state does not change:

$$
Q=mc\\Delta T.
$$

$m$ is mass, $c$ is specific heat capacity and $\\Delta T$ is temperature change.

### Worked example

Heating $0.50$ kg of water by $20^\\circ$C with $c=4200\\ \\mathrm{J\\,kg^{-1}\\,^\\circ C^{-1}}$ requires:

$$
Q=0.50\\times4200\\times20=42000\\ \\mathrm{J}.
$$

## Plateaus

During melting or boiling:

$$
Q=mL.
$$

$L$ is specific latent heat. Energy changes particle separation and potential energy rather than mean kinetic energy, so temperature remains constant.

## Power and time

For a heater of power $P$:

$$
E=Pt.
$$

Transferring $42000$ J with a 700 W heater takes, ideally:

$$
t=\\frac{42000}{700}=60\\ \\mathrm{s}.
$$

The real time is longer if energy escapes to the surroundings.

## Graph gradient

At constant power, a steeper line means temperature rises faster. For the same mass and power, a material with lower $c$ gives a steeper gradient.

Plateau length depends on the energy needed for the state change and the input power.

## Efficiency and energy that misses the sample

If a heater takes electrical energy $E_{\\rm in}=Pt$ but only a fraction heats the sample:

$$
\\eta=\\frac{E_{\\rm useful}}{E_{\\rm in}}.
$$

To deliver 42,000 J usefully at 70% efficiency, the input must be:

$$
E_{\\rm in}=\\frac{42000}{0.70}=60000\\ \\mathrm J.
$$

With a 700 W heater, the time is $60000/700\\approx86$ s rather than 60 s. The remaining energy heats the container and surroundings; it has not disappeared.

## Experiment to determine the specific heat capacity

Measure the block mass, place a heater and thermometer in good thermal contact and record temperature while the electrical power is known. For heating time $t$:

$$
c=\\frac{Pt}{m\\Delta T}.
$$

Insulation and a lid reduce energy loss. The block should be dry and the sensors should fit tightly because an air gap increases thermal resistance. Taking many readings allows transferred energy to be plotted against temperature; the gradient is $mc$.

The experimental value of $c$ is often too high if all electrical energy is assigned to the block even though some escapes. A complete evaluation gives the direction of the effect rather than merely listing “heat loss”.

## Common mistakes

- Using $Q=mc\\Delta T$ on a plateau.
- Claiming internal energy is constant because temperature is constant.
- Confusing $c$ and $L$.
- Substituting mass in grams.
- Assuming 100% efficiency when losses are stated.

## Particle explanation

A complete answer names energy, motion, separation and forces. “Particles expand” is inaccurate: their average separation usually changes; the particles themselves do not grow.

Método Nebula's virtual campus develops thermal energy, particles, state changes and heat transfer through structured theory and GCSE questions. Contact us to combine calculations and scientific explanations in one plan.
`;export{e as default};
