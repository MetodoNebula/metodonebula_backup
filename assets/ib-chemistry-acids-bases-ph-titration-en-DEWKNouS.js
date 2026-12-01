const e=`---
title: "IB Chemistry acids, bases, pH and titration calculations"
seoTitle: "IB Chemistry Acids, Bases, pH and Titration Calculations"
date: "2026-10-24"
updated: "2026-11-10"
description: "IB Chemistry acids and bases explained with pH, conjugate pairs, strong and weak acids, titration calculations and worked examples."
tag: "IB Chemistry"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "ib-chemistry-stoichiometry-moles-limiting-reagent-en,ib-chemistry-equilibrium-kc-le-chatelier-en,gcse-chemistry-acids-bases-salts-en"
image: "/favicon.svg"
language: "en"
---

Acid–base questions become manageable when three ideas remain separate: the reaction equation, the amount of substance and the logarithmic pH scale. Mixing them too early is the usual reason a correct-looking calculation produces the wrong answer.

> **Direct answer.** Start from the relevant equation, convert titre and concentration into moles, use the stoichiometric ratio at equivalence, and only then calculate the requested concentration or pH. State whether the acid or base is strong before using a shortcut involving complete dissociation.

## Brønsted–Lowry pairs in an equation

An acid donates a proton and a base accepts one. In

$$
\\mathrm{HA}+\\mathrm{H_2O}\\rightleftharpoons\\mathrm{A^-}+\\mathrm{H_3O^+},
$$

$\\mathrm{HA}$ and $\\mathrm{A^-}$ are a conjugate pair: losing one proton turns the acid into its conjugate base. Water acts as a base in this equation because it accepts the proton. The labels come from the direction being considered, not from a substance having one permanent role in every reaction.

## pH is logarithmic

For an aqueous solution,

$$
\\mathrm{pH}=-\\log_{10}[\\mathrm{H_3O^+}].
$$

If $[\\mathrm{H_3O^+}]=2.5\\times10^{-3}\\ \\mathrm{mol\\,dm^{-3}}$, then $\\mathrm{pH}=2.60$. A change of one pH unit is a factor of ten in hydronium-ion concentration, not an additive change in acidity.

For a strong monoprotic acid at an appropriate concentration, the acid concentration can be used as $[\\mathrm{H_3O^+}]$ because dissociation is effectively complete. That shortcut does not apply automatically to a weak acid; equilibrium matters there.

## Worked titration: finding an unknown concentration

$25.0\\ \\mathrm{cm^3}$ of hydrochloric acid is neutralized by $18.60\\ \\mathrm{cm^3}$ of $0.150\\ \\mathrm{mol\\,dm^{-3}}$ sodium hydroxide. The ionic reaction is

$$
\\mathrm{H_3O^+}+\\mathrm{OH^-}\\rightarrow2\\mathrm{H_2O}.
$$

The ratio is 1:1. First convert the base titre to dm$^3$ and find its amount:

$$
n(\\mathrm{OH^-})=0.150\\times0.01860=2.79\\times10^{-3}\\ \\mathrm{mol}.
$$

At equivalence, the acid amount is the same. The acid concentration is therefore

$$
c=\\frac{2.79\\times10^{-3}}{0.0250}=0.112\\ \\mathrm{mol\\,dm^{-3}}.
$$

The key is not the memorised formula $c_1V_1=c_2V_2$; that shortcut works here only because the balanced equation has a 1:1 ratio.

## When the coefficients are not 1:1

For sulfuric acid and sodium hydroxide,

$$
\\mathrm{H_2SO_4}+2\\mathrm{NaOH}\\rightarrow\\mathrm{Na_2SO_4}+2\\mathrm{H_2O},
$$

two moles of hydroxide react for each mole of sulfuric acid. If the alkali amount is $0.0200\\ \\mathrm{mol}$, the acid amount at equivalence is $0.0100\\ \\mathrm{mol}$. Writing the balanced equation before inserting values prevents the common factor-of-two error.

## Weak acids and equilibrium language

A weak acid is not simply a dilute acid. Weak refers to incomplete dissociation; dilute refers to low concentration. A concentrated weak acid and a dilute strong acid are both possible. For a weak acid, the equilibrium constant describes the balance between undissociated acid and ions, so the concentration of acid is not identical to $[\\mathrm{H_3O^+}]$.

Use the equilibrium reasoning from [the equilibrium-constant guide](/blog/ib-chemistry-equilibrium-kc-le-chatelier-en/) when an acid-dissociation calculation requires it: define the species, construct the expression and check whether an approximation is justified.

## Titration data need interpretation

Select concordant titres before calculating a mean, and report the volume to the precision allowed by the apparatus. A colour change tells you an indicator endpoint has been reached; it is an experimental estimate of the equivalence point, not a magic proof that every measurement is exact. A rough titre is useful for locating the endpoint but should not normally be included in the final mean.

## Checks before committing to an answer

- Convert every titre from cm$^3$ to dm$^3$ before using $n=cV$.
- Use the balanced equation, even if a shortcut seems familiar.
- Give pH to an appropriate number of decimal places after using the logarithm.
- Keep strength, concentration and amount as different ideas.
- Ask whether the question concerns an equivalence point, an endpoint or an equilibrium mixture.

For original calculation practice and feedback on chemical explanations, use [GCSE and IB preparation](/clases-particulares/gcse-ib/).
`;export{e as default};
