const e=`---
title: "GCSE Physics: reflection and refraction without mixing up frequency, speed and wavelength"
seoTitle: "Reflection and Refraction GCSE Physics: Rules and Questions"
date: "2026-10-29"
updated: "2026-11-09"
description: "Reflection and refraction GCSE Physics: normals, angles, wave speed, wavelength, frequency and exam questions."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-energy-work-power-efficiency-en,gcse-physics-radioactivity-half-life-en,gcse-physics-electricity-revision-en"
image: "/assets/latex/gcse-wave-refraction.svg"
language: "en"
translation: "gcse-physics-waves-refraction"
---

A wave does not simply “turn” at a boundary. In reflection it remains in the original medium; in refraction it enters another medium and changes speed. The diagram only becomes reliable after the normal has been drawn and every angle is measured from it.

> **Direct answer.** A refracted wave keeps the same frequency because the source fixes it. Its speed and wavelength may change through $v=f\\lambda$. If the wave slows down, it bends towards the normal; if it speeds up, it bends away.

![Incident, reflected and refracted rays with the normal and angles](/assets/latex/gcse-wave-refraction.svg)

## The normal organises the diagram

The normal is perpendicular to the boundary at the point of incidence. Incidence, reflection and refraction angles are measured between each ray and the normal, never between a ray and the surface.

For reflection:

$$
i=r_{\\text{reflection}}.
$$

This remains true for a curved mirror: construct the local normal first.

## What changes during refraction

The source continues oscillating at the same rate:

$$
f_1=f_2.
$$

Since $v=f\\lambda$, changing speed changes wavelength. If $v_2<v_1$, then $\\lambda_2<\\lambda_1$: the wavefronts become closer.

For two media:

$$
\\frac{\\sin i}{\\sin r}=\\frac{v_1}{v_2}.
$$

You do not need a memorised direction rule if you compare the speeds.

## Worked example

A wave moves at $12\\ \\mathrm{m\\,s^{-1}}$ in the first medium and $8\\ \\mathrm{m\\,s^{-1}}$ in the second. Its frequency is $4\\ \\mathrm{Hz}$.

$$
\\lambda_1=\\frac{12}{4}=3\\ \\mathrm{m},
\\qquad
\\lambda_2=\\frac{8}{4}=2\\ \\mathrm{m}.
$$

The frequency stays at $4$ Hz and the wavelength decreases. The refracted ray bends towards the normal.

## Water, light and sound

The physical argument is shared, but “denser medium” is not a universal shortcut. Light usually travels more slowly in glass than in air, while sound can travel faster in solids than in gases. Compare the relevant wave speeds.

## A complete explanation

A three-mark response should connect:

1. The speed changes at the boundary.
2. The frequency remains constant.
3. The wavelength changes because $v=f\\lambda$, producing the direction change.

## Critical angle and total internal reflection

When light tries to move from a medium in which it travels more slowly into one in which it travels faster, the refracted angle increases. At one particular incidence angle, called the **critical angle**, the refracted ray runs along the boundary: $r=90^\\circ$. Above that incidence angle, no transmitted ray remains and total internal reflection occurs.

Both conditions matter: light must be travelling towards the faster medium and its incidence angle must exceed the critical angle. In an optical fibre, repeated total internal reflection keeps the signal inside the core. Writing only that “light bounces” does not explain the role of the boundary and the angle.

## Reading a transparent-block experiment

Trace the block, draw a thin incident ray and mark two points on each straight ray section. Remove the block and join the points with a ruler. Construct each normal and place the protractor centre exactly at the incidence point before measuring. Repeating this for several angles allows $\\sin i$ to be compared with $\\sin r$.

Thick pencil lines, a tilted normal or measuring from the block face create systematic error. In an experimental-evaluation question, suggest thin lines, repeated readings and a wide range of angles rather than simply saying “be more careful”.

## Mistakes that lose marks

- Measuring angles from the surface.
- Changing frequency at the boundary.
- Confusing reflection with refraction.
- Treating amplitude and frequency as the same quantity.
- Drawing the refracted ray without comparing speeds.

## Final exam check

Check the normal, units, direction and $v=f\\lambda$. If the wave slows down but your wavelength increases, the answer is inconsistent.

Método Nebula's virtual campus links waves, light and sound through structured theory, graded questions and GCSE exam practice. Use the contact button if you want a plan with corrected diagrams and explanations.
`;export{e as default};
