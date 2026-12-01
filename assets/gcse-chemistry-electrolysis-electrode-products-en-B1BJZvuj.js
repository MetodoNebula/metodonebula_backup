const e=`---
title: "GCSE Chemistry: electrolysis and electrode products without memorising lists"
date: "2026-10-07"
updated: "2026-10-28"
description: "Electrolysis for GCSE Chemistry: mobile ions, anode, cathode, products in melts and solutions, half-equations and common errors."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-bonding-revision-en,gcse-chemistry-equations-moles-revision-en"
image: "/assets/latex/electrolysis-cell-en.svg"
language: "en"
translation: "gcse-chemistry-electrolysis-electrode-products"
---

Electrolysis becomes confusing when every compound is memorised separately. The general method is shorter: **list the mobile species, decide which electrode attracts each ion and write the electron transfer**.

![Electrolytic cell with a positive anode, negative cathode and ion migration](/assets/latex/electrolysis-cell-en.svg)

## What electrolysis requires

An electrolyte contains ions that can move. It may be a molten ionic compound or an aqueous solution. In an ionic solid, ions occupy fixed positions and cannot carry charge, so continuous electrolysis cannot occur.

A direct-current supply drives a non-spontaneous reaction:

- The **cathode is negative** and attracts cations.
- The **anode is positive** and attracts anions.
- Reduction occurs at the cathode.
- Oxidation occurs at the anode.

The redox rule is unchanged: reduction is gain of electrons; oxidation is loss of electrons.

## Molten compound: only two ions compete

Molten lead bromide contains $\\mathrm{Pb^{2+}}$ and $\\mathrm{Br^-}$.

At the cathode:

$$
\\mathrm{Pb^{2+}+2e^-\\rightarrow Pb}.
$$

At the anode:

$$
\\mathrm{2Br^-\\rightarrow Br_2+2e^-}.
$$

Electrons cancel when the half-equations are added. The compound decomposes into lead and bromine.

## Aqueous solution: water introduces competition

Species from water can also be discharged. At the cathode, a metal more reactive than hydrogen normally gives hydrogen instead of the metal. Less reactive metals, such as copper, may be deposited.

At the anode, concentrated halides normally produce the corresponding halogen. If no suitable halide is present, oxygen is usually formed from hydroxide ions.

Apply these rules to the complete set of ions, not merely to the solute's name.

## Example: aqueous sodium chloride

The relevant species are $\\mathrm{Na^+}$, $\\mathrm{Cl^-}$ and species from water. Hydrogen forms at the cathode because sodium is too reactive to be deposited from water:

$$
\\mathrm{2H_2O+2e^-\\rightarrow H_2+2OH^-}.
$$

For concentrated brine, chlorine forms at the anode:

$$
\\mathrm{2Cl^-\\rightarrow Cl_2+2e^-}.
$$

The remaining solution becomes richer in $\\mathrm{Na^+}$ and $\\mathrm{OH^-}$, producing sodium hydroxide.

## Example: copper(II) sulfate with inert electrodes

Copper is deposited at the cathode:

$$
\\mathrm{Cu^{2+}+2e^-\\rightarrow Cu}.
$$

Oxygen forms at the anode. The cathode gains mass and the blue colour can fade as the $\\mathrm{Cu^{2+}}$ concentration falls. With copper electrodes, the anode may dissolve:

$$
\\mathrm{Cu\\rightarrow Cu^{2+}+2e^-}.
$$

The electrode material is therefore part of the experimental model.

## How to write a half-equation

Fix the starting species and product first. Balance atoms before balancing charge with electrons. The final position of those electrons identifies reduction or oxidation and checks whether the assigned electrode is consistent.

$\\mathrm{Al^{3+}+3e^-\\to Al}$ is reduction because electrons appear on the left. $\\mathrm{2Cl^-\\to Cl_2+2e^-}$ is oxidation because they appear on the right.

## Use observations as evidence

A metal deposit changes the appearance or mass of the cathode; a gas produces bubbles and can be identified by a suitable test. Hydrogen gives a squeaky pop with a lit splint; oxygen relights a glowing splint; chlorine bleaches damp indicator paper after turning it red.

Tests do not replace half-equations. A precise extended answer distinguishes **predicted product**, **observation** and **identification test**.

## Common mistakes

- Claiming that electrons cross the electrolyte.
- Sending anions to the cathode.
- Predicting sodium metal from aqueous NaCl.
- Forgetting that halogens are diatomic.
- Writing a half-equation that does not conserve charge.
- Applying inert-electrode rules when an electrode reacts.

Método Nebula's virtual campus develops electrochemistry with particle models, product prediction, half-equations, copper electrodes and fuel cells, supported by exercises and exam questions. The contact button opens a study route designed to reason out each product instead of memorising tables.
`;export{e as default};
