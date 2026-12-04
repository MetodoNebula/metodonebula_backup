const e=`---
title: "A-Level Physics required practicals: uncertainty, gradients and defensible conclusions"
seoTitle: "A-Level Physics: uncertainty, gradients and practical data"
date: "2026-09-08"
updated: "2026-09-08"
description: "A-Level Physics practical guide: uncertainty, repeated measurements, gradient and intercept, error bars and conclusions supported by experimental data."
tag: "A-Level Physics"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "ib-physics-uncertainties-graphs-data-analysis-en,pau-fisica-graficas-datos-incertidumbre,ib-physics-formula-booklet-mechanics-units-worked-problems-en"
image: "/favicon.svg"
language: "en"
---

A practical conclusion is not “the graph is a straight line”. It must connect a measured gradient to a model, include uncertainty and distinguish random scatter from systematic bias.

If the model predicts $y=mx+c$, plot the variables in that form before calculating anything. For example, a force-extension experiment uses $F=kx$; the gradient of $F$ against $x$ is the spring constant $k$, with units N m$^{-1}$.

## Gradient with uncertainty

Use a large triangle across the best-fit line, not two adjacent raw points. Draw plausible steepest and shallowest lines through error bars when that is the required method:

$$\\Delta m\\approx\\frac{m_{max}-m_{min}}{2}.$$

Report $m\\pm\\Delta m$ with sensible significant figures. More decimal places do not create more precision.

## A conclusion that earns credit

Write whether the result agrees with the model _within uncertainty_. If the predicted value lies outside the interval, identify a possible systematic cause such as zero error, calibration or an unaccounted force. Do not call every disagreement “human error”: that phrase explains nothing.

The same logic appears in [IB Physics uncertainty and graph analysis](/blog/ib-physics-uncertainties-graphs-data-analysis-en/) and in [PAU graph interpretation](/blog/pau-fisica-graficas-datos-incertidumbre/).
`;export{e as default};
