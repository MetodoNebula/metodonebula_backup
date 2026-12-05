const e=`---
title: "A-Level Maths: parametric differentiation and tangent equations worked examples"
seoTitle: "A-Level Maths parametric differentiation: worked examples"
date: "2026-12-05"
updated: "2026-12-05"
description: "Differentiate parametric curves, find tangents and stationary points, and recognise when dividing by dx/dt is invalid."
tag: "A-Level Maths"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "a-level-maths-integration-by-parts-differential-equations-en,regla-cadena-ejercicios-resueltos,derivacion-implicita-ejercicios-resueltos"
image: "/favicon.svg"
language: "en"
---

A parametric curve gives both coordinates in terms of a third variable. To find its tangent, the key is to calculate **both** rates with respect to the same parameter before dividing.

## The chain rule in parametric form

If $x=x(t)$ and $y=y(t)$, the chain rule gives $dy/dt=(dy/dx)(dx/dt)$. Wherever $dx/dt\\ne0$,

$$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}.$$

Consider $x=t^2+1$ and $y=t^3-3t$. Then

$$\\frac{dx}{dt}=2t,\\qquad \\frac{dy}{dt}=3t^2-3,\\qquad \\frac{dy}{dx}=\\frac{3t^2-3}{2t}.$$

At $t=2$, the point is $(5,2)$ and the gradient is $9/4$. The tangent is therefore

$$y-2=\\frac94(x-5).$$

Checking both coordinates matters: substituting $t=2$ into $x$ but leaving $y$ as a function of $t$ does not identify a point on the diagram.

## Stationary and vertical tangents

A horizontal tangent requires $dy/dt=0$ **and** $dx/dt\\ne0$. Here $t=\\pm1$ gives the points $(2,-2)$ and $(2,2)$. They have the same $x$ coordinate but are distinct points on the curve.

At $t=0$, division by $2t$ is invalid. However, $dx/dt=0$ and $dy/dt=-3\\ne0$: the curve has a vertical tangent, $x=1$. If both derivatives vanish, this test is inconclusive; further analysis is needed.

## Second derivative

Differentiate the gradient with respect to $t$, then divide by $dx/dt$ again. For this curve,

$$\\frac{d^2y}{dx^2}=\\frac{1}{2t}\\frac{d}{dt}\\left(\\frac32t-\\frac{3}{2t}\\right)=\\frac{3(t^2+1)}{4t^3},\\qquad t\\ne0.$$

At $t=1$ the second derivative is positive; at $t=-1$ it is negative. Because $dx/dt$ is nonzero at both points, these are respectively a local minimum and a local maximum of $y$ as a function of $x$ locally.

## Try it yourself

For $x=2t+1$ and $y=t^2$, find the tangent at $t=2$. The point is $(5,4)$, the gradient is $t=2$, and the answer is $y-4=2(x-5)$. Differentiate the original parametric equations to verify the gradient before expanding the line.
`;export{e as default};
