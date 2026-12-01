const e=`---
title: "GCSE Physics: half-life and radioactivity through graphs that explain decay"
seoTitle: "Half-Life GCSE Physics: Radioactive Decay, Graphs and Questions"
date: "2026-10-22"
updated: "2026-11-09"
description: "Half-life GCSE Physics explained: radioactive decay, activity, graphs, calculations, safety and exam-style questions."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-forces-exam-questions-en,gcse-physics-energy-work-power-efficiency-en"
image: "/assets/latex/half-life-curve-en.svg"
language: "en"
translation: "gcse-physics-radioactivity-half-life"
---

The decay of one nucleus is random: its exact time cannot be predicted. A sample containing a vast number of nuclei nevertheless follows a highly regular statistical pattern. This combination of microscopic randomness and macroscopic law is the key to **radioactive decay**.

![Exponential curve of undecayed nuclei marked at successive half-lives](/assets/latex/half-life-curve-en.svg)

## What half-life means

The half-life $T_{1/2}$ is the time required to halve either the number of undecayed radioactive nuclei or their activity. After one half-life, $1/2$ remains; after two, $1/4$; after three, $1/8$.

$$
N=N_0\\left(\\frac12\\right)^n,
$$

where $n=t/T_{1/2}$ is the number of elapsed half-lives.

## It does not fall by the same amount

For 800 representative nuclei, $800\\to400\\to200\\to100$. The decreases are 400, 200 and 100. The same **fraction**, not the same quantity, is lost. The graph is exponential, not a straight descending line.

## Direct calculation example

A source has initial activity 640 Bq and half-life 6 h. In 18 h, $n=18/6=3$ half-lives pass:

$$
A=640\\left(\\frac12\\right)^3=80\\ \\mathrm{Bq}.
$$

One becquerel means one decay per second.

## Finding half-life from a graph

Choose a clear activity value and locate where the curve reaches half of it. The difference between the two times estimates $T_{1/2}$. Repeat with another pair to reduce reading error.

You do not need to start at $t=0$. If activity falls from 300 Bq to 150 Bq between 4 h and 9 h, the half-life is 5 h.

## Background radiation

A detector measures the source plus background radiation. Correct the reading before finding half-life:

$$
\\text{corrected count rate}=\\text{measured rate}-\\text{background rate}.
$$

Without this subtraction, the curve appears to approach a positive value and the calculated half-life is distorted.

## Alpha, beta and gamma

| Radiation | Nature | Penetration | Ionisation |
|---|---|---|---|
| Alpha | Helium nucleus | Low | High |
| Beta | Electron or positron | Medium | Medium |
| Gamma | Electromagnetic wave | High | Lower |

Risk depends on activity, radiation type, exposure time, distance and whether the source is inside or outside the body. “Gamma is always more dangerous” is not a valid general rule.

## Contamination and irradiation

Irradiation is exposure to radiation from an external source. Contamination means unwanted radioactive material is on or inside an object or person. An irradiated object does not necessarily become radioactive.

## Reasoned safety

- Reduce exposure time.
- Increase distance.
- Use suitable shielding.
- Prevent ingestion or inhalation of unsealed sources.
- Use tongs and labelled storage.

Each measure should be linked to how it reduces dose.

## Common mistakes

- Subtracting a fixed amount at every half-life.
- Confusing activity with the total number already decayed.
- Halving time instead of activity.
- Failing to subtract background radiation.
- Claiming a random process cannot be modelled.
- Confusing contamination with irradiation.

Método Nebula's virtual campus develops nuclear physics through nuclear structure, radiation, half-life, activity, safety and exam questions. The contact button opens a route connecting calculations, graphs and scientific explanations.
`;export{e as default};
