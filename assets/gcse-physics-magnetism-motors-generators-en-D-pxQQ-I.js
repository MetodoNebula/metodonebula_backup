const e=`---
title: "GCSE Magnetism: How to Understand Motors, Generators and Induction Without Memorising Diagrams"
seoTitle: "GCSE Magnetism: Motors, Generators and Induction"
date: "2026-07-30"
updated: "2026-07-30"
description: "Master GCSE magnetism: fields, forces on conductors, motors, induction, generators, transformers and exam questions."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-electricity-revision-en,gcse-physics-forces-exam-questions-en,gcse-physics-energy-work-power-efficiency-en"
image: "/assets/latex/magnetism-motor-generator.svg"
language: "en"
translation: "gcse-physics-magnetism-motors-generators"
---

Motors and generators often look like separate topics. They are actually the same interaction viewed in opposite directions: a current in a magnetic field can produce motion, while motion that changes magnetic flux can produce a voltage.

> **Direct answer.** In a motor, current and magnetic field produce a force on a conductor. In a generator, relative motion between a conductor and a field induces a potential difference. The exam requires you to identify what changes, apply the correct direction and explain the energy transfer.

![Current-carrying conductor between magnetic poles with a force couple](/assets/latex/magnetism-motor-generator.svg)

## Magnetic field and current

Field lines leave the north pole and enter the south pole. Their spacing represents strength: closer lines mean a stronger field. A current also creates a field around its conductor; around a straight wire it forms concentric circles.

In a solenoid, the fields from individual turns combine to produce a pattern similar to a bar magnet. The field becomes stronger when current increases, more turns are added per unit length or an iron core is inserted.

## Force on a conductor

A conductor of length $L$ carrying current $I$ in a field $B$ experiences, when perpendicular:

$$
F=BIL.
$$

More generally:

$$
F=BIL\\sin\\theta.
$$

The force is greatest at $90^\\circ$ and zero when the conductor is parallel to the field. Its direction is perpendicular to both current and field; use the direction rule required by your specification rather than guessing from the drawing.

## The motor effect

A rectangular coil has opposite forces on its two sides. Their rotational effects do not cancel because they act along different lines: they form a couple that turns the coil.

In a direct-current motor, the split-ring commutator reverses current every half-turn so the turning effect keeps the same direction. Brushes maintain electrical contact. Without that reversal, the coil would tend to stop and turn back.

## Quantitative example

A $0.08\\ \\mathrm m$ wire carries $3.0\\ \\mathrm A$ perpendicular to a $0.50\\ \\mathrm T$ field:

$$
F=(0.50)(3.0)(0.08)=0.12\\ \\mathrm N.
$$

If the angle were $30^\\circ$:

$$
F=0.12\\sin30^\\circ=0.060\\ \\mathrm N.
$$

A useful check is dimensional: tesla multiplied by ampere and metre gives newton.

## Induction and generators

A voltage is induced when the magnetic flux linking a conductor changes. This can happen because the magnet moves, the coil rotates, field strength varies or the effective area changes.

A faster change produces a larger voltage. A stronger field and more turns also increase it. The induced current produces an effect that opposes the change causing it, which is why generating electricity requires mechanical work.

## Transformers

An alternating current in the primary coil creates a changing field in the core. That change induces a voltage in the secondary:

$$
\\frac{V_s}{V_p}=\\frac{N_s}{N_p}.
$$

For an ideal transformer:

$$
V_pI_p=V_sI_s.
$$

Increasing voltage reduces current for the same power and therefore reduces $I^2R$ losses in transmission cables.

## Common exam mistakes

- Confusing magnetic field with magnetic force.
- Drawing field lines that cross.
- Claiming that a steady field alone induces voltage without any change.
- Forgetting that a transformer requires alternating current.
- Explaining a generator without describing mechanical-to-electrical energy transfer.

## Building a connected understanding of magnetism

Método Nebula's virtual campus connects electricity, forces, energy, motors and generators through visual theory, graded exercises and worked GCSE questions. The contact button gives access to a bilingual route where every direction rule is practised alongside its physical explanation and calculation.
`;export{e as default};
