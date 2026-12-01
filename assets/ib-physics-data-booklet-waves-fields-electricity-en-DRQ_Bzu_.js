const e=`---
title: "IB Physics Data Booklet: waves, fields and electricity explained"
seoTitle: "IB Physics Data Booklet: Waves, Fields and Electricity Formulas"
date: "2026-10-12"
updated: "2026-11-10"
description: "IB Physics waves, fields and electricity formulas explained with units, vector direction and original worked applications."
tag: "IB Physics"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-waves-refraction-en,gcse-physics-electricity-revision-en,ib-physics-formula-booklet-mechanics-units-worked-problems-en"
image: "/favicon.svg"
language: "en"
---

Waves, electric fields and circuits use compact formulas, but the interpretation comes from the quantities around them: direction, reference potential, phase, units and the assumptions of a model.

> **Direct answer.** Use $v=f\\lambda$ for a wave only after identifying the medium and what changes at a boundary. In electricity, distinguish potential difference, current and power before selecting an equation. In fields, state the direction as well as the magnitude.

## Waves: speed, frequency and wavelength

$$
v=f\\lambda.
$$

Frequency is set by the source. When a wave enters a new medium, its speed and wavelength can change while its frequency remains the same. If a 12 Hz wave travels at 3.6 m s$^{-1}$, then $\\lambda=3.6/12=0.30$ m.

For diffraction and interference, a numerical answer needs a diagram or a path difference argument. A formula alone does not identify constructive or destructive interference.

## Potential difference and electrical power

Potential difference is energy transferred per unit charge:

$$
V=\\frac{W}{Q}.
$$

Electrical power can be written as

$$
P=IV,
$$

so a 0.40 A current through a 12 V component transfers energy at 4.8 W. The unit watt is joule per second; checking that link helps catch incorrect substitutions.

## Electric fields and potential

For a point charge, the magnitude of the electric field is

$$
E=\\frac{1}{4\\pi\\varepsilon_0}\\frac{|Q|}{r^2}.
$$

The field direction is away from a positive source charge and toward a negative source charge. Do not confuse the direction of the field with the force on a negative test charge; that force points opposite to the field.

## Worked problem: voltage, energy and charge

A charge of $3.0\\ \\mathrm{mC}$ passes through a potential difference of $24\\ \\mathrm{V}$. The energy transferred is

$$
W=QV=(3.0\\times10^{-3})(24)=7.2\\times10^{-2}\\ \\mathrm{J}.
$$

The prefix conversion is the decisive step. Using $3.0$ instead of $3.0\\times10^{-3}$ would make the answer one thousand times too large.

## What a graph can tell you

For a uniform electric field, a graph of potential difference against distance has a constant gradient whose magnitude is the field strength. For a non-uniform field around a point charge, neither field strength nor potential changes linearly with distance. Identify the model before interpreting a gradient.

## A wave boundary calculation

A $500\\ \\mathrm{Hz}$ wave enters a material where its speed falls from $340\\ \\mathrm{m\\,s^{-1}}$ to $250\\ \\mathrm{m\\,s^{-1}}$. The source fixes the frequency, so it remains $500\\ \\mathrm{Hz}$. Its new wavelength is

$$
\\lambda=\\frac{v}{f}=\\frac{250}{500}=0.50\\ \\mathrm{m}.
$$

The old wavelength was $0.68\\ \\mathrm{m}$, so the wavelength changes with the speed. This separates a physical argument from a formula substitution and avoids the common, incorrect claim that frequency changes at the boundary.

## Reading data safely

- Write prefixes explicitly: mA is $10^{-3}$ A and mV is $10^{-3}$ V.
- Keep wavelength in metres when using SI wave speed.
- State a potential reference when interpreting electric potential.
- Give field and force directions with words, arrows or signed axes.
- Field strength is N C$^{-1}$ or V m$^{-1}$, whereas potential is J C$^{-1}$.

For worked practice in a specific IB syllabus, use [GCSE and IB preparation](/clases-particulares/gcse-ib/). The connected GCSE guides on [waves](/blog/gcse-physics-waves-refraction-en/) and [electricity](/blog/gcse-physics-electricity-revision-en/) reinforce the same physical reasoning.
`;export{e as default};
