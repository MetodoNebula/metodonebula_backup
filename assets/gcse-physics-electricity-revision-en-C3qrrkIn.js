const e=`---
title: "GCSE Physics: master electricity and circuits without losing formula marks"
date: "2026-09-15"
updated: "2026-10-28"
description: "A complete GCSE Physics electricity guide: series, parallel, V=IR, power, graphs, a worked example and exam errors."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-forces-exam-questions-en,gcse-physics-energy-work-power-efficiency-en"
image: "/assets/latex/circuits-series-parallel-en.svg"
language: "en"
translation: "gcse-physics-electricity-revision"
---

Learning \`V = IR\` is not the same as understanding electricity. Marks are often lost before any substitution: by confusing what is conserved in series and parallel, placing a meter incorrectly or failing to explain why current changes.

Treat the circuit as a system. **Interpret first, choose a relationship second, calculate and check last.**

![Comparison of series and parallel circuits](/assets/latex/circuits-series-parallel-en.svg)

## Five quantities that must not be mixed

| Quantity | Symbol | Unit | Physical meaning |
|---|---|---|---|
| Charge | $Q$ | coulomb (C) | charge transferred |
| Current | $I$ | ampere (A) | charge per unit time |
| Potential difference | $V$ | volt (V) | energy transferred per coulomb |
| Resistance | $R$ | ohm ($\\Omega$) | opposition to current |
| Power | $P$ | watt (W) | energy transferred per second |

A correct name with the wrong unit signals a conceptual confusion, not merely a typo.

## Series and parallel: what stays the same

A **series** circuit has one path. Current is the same through every component, potential differences add, and resistances satisfy:

$$
R_{eq}=R_1+R_2+\\cdots.
$$

In **parallel**, each branch joins the same two nodes and has the same potential difference. Total current splits between branches. For two resistors:

$$
\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}.
$$

Adding a parallel branch reduces equivalent resistance and can increase the total source current.

## Worked example: two series resistors

A 12 V battery supplies $2\\,\\Omega$ and $4\\,\\Omega$ resistors in series. Then $R_{eq}=6\\,\\Omega$ and:

$$
I=\\frac{V}{R}=\\frac{12}{6}=2\\ \\mathrm{A}.
$$

The same current passes through both. Their potential differences are $V_1=4$ V and $V_2=8$ V. The check $V_1+V_2=12$ V shows how energy per unit charge is distributed.

## Power and energy: the missing connection

Electrical power is $P=IV$ and energy is $E=Pt$. In cost questions, check whether time is in seconds or hours and whether energy is measured in joules or kWh. Similar-looking formulae do not make incompatible units safe.

## Reading a current–voltage graph

Check linearity before discussing resistance. An ohmic resistor at constant temperature gives a straight line. A filament lamp curves because its temperature and resistance rise. A diode conducts mainly in one direction after its characteristic threshold region.

A good exam description links the graph's shape to the physical cause.

## Meters and circuit errors

Place an ammeter in series with the component whose current is measured. Connect a voltmeter in parallel across it. One measures flow through a branch; the other compares energy per charge between two points.

## Reasoning question

Two identical lamps are in parallel. One breaks and opens its branch. In the ideal model, the other remains across the same potential difference and stays lit because its branch is still complete.

## Common errors and their antidotes

- **Milliamps used as amps:** convert before substituting.
- **Parallel resistances added directly:** identify nodes, not visual layout.
- **Voltage and current exchanged:** attach a unit to every datum.
- **Graph described without a cause:** connect shape, temperature or direction.
- **No final check:** use current or voltage conservation.

## Three-layer exam training

Begin with symbols and units, continue with one-equation problems and finish with multi-step questions combining circuits, power, energy and explanation. Move from topic practice to mixed sets and finally a timed paper.

Método Nebula's virtual campus organises electricity and magnetism through theory, worked examples, exercises and exam questions. The contact button can diagnose whether the block lies in the concept, the circuit or the calculation and turn it into a concrete plan.
`;export{e as default};
