const n=`---
title: "A-Level Maths: integration by parts and differential equations without losing the model"
seoTitle: "A-Level Maths: integration by parts and differential equations"
date: "2026-08-20"
updated: "2026-08-20"
description: "A-Level Maths guide to integration by parts and first-order differential equations: choosing u and dv, separating variables, initial conditions and checking a model."
tag: "A-Level Maths"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "metodos-de-integracion-como-elegir,ecuaciones-diferenciales-identificar-metodo-correcto,ib-mathematics-aa-differential-equations-modelling-en"
image: "/favicon.svg"
language: "en"
---

Integration by parts and differential equations are often taught as separate chapters, yet they meet in the same kind of question: a rate is given, an initial value matters and the final answer needs an interpretation. A correct antiderivative with the wrong constant or domain is not a complete model.

## Integration by parts: make the choice visible

Use

$$\\int u\\,dv=uv-\\int v\\,du.$$

For $\\int x e^{2x}\\,dx$, choose $u=x$ and $dv=e^{2x}dx$. Then $du=dx$ and $v=\\frac12e^{2x}$:

$$
\\int xe^{2x}dx=\\frac12xe^{2x}-\\frac12\\int e^{2x}dx
=\\frac14e^{2x}(2x-1)+C.
$$

Differentiate the final line. This catches the common error of forgetting that integrating $e^{2x}$ introduces a factor $1/2$.

## A separable model with an initial condition

Suppose a quantity grows according to

$$\\frac{dy}{dt}=0.3y,$$

with $y(0)=40$. Separate variables before integrating:

$$
\\frac{1}{y}dy=0.3dt,
\\qquad \\ln|y|=0.3t+C.
$$

Exponentiation gives $y=Ae^{0.3t}$. The initial condition fixes $A=40$, so

$$\\boxed{y=40e^{0.3t}.}$$

Writing $\\ln y$ is only justified when the model gives $y>0$. State that assumption if the quantity is a population, mass or concentration.

## What exam answers should show

- the substitution or separation, not only the final formula;
- the initial condition used to determine the constant;
- units for the rate constant and the independent variable;
- a check by differentiating or substituting into the original equation.

For a larger bank of integration decisions, use [how to choose an integration method](/blog/metodos-de-integracion-como-elegir/). The modelling perspective continues in [IB differential equations](/blog/ib-mathematics-aa-differential-equations-modelling-en/).
`;export{n as default};
