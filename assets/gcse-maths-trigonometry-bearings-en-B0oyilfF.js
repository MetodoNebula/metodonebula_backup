const e=`---
title: "GCSE Maths: trigonometry and bearings without impossible angles"
seoTitle: "Bearings and Trigonometry GCSE: Questions, Rules and Methods"
date: "2026-09-30"
updated: "2026-11-09"
description: "Bearings and trigonometry GCSE: north lines, SOHCAHTOA, sine and cosine rules, diagrams and exam-style questions."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-maths-algebra-graphs-revision-en,gcse-maths-revision-plan-foundation-higher-en"
image: "/assets/latex/bearing-triangle-en.svg"
language: "en"
translation: "gcse-maths-trigonometry-bearings"
---

Bearings problems combine a map, an angle convention and trigonometry. Most errors happen before the calculator is used because the angle has been drawn at the wrong point.

A bearing is measured **clockwise from north and written with three digits**. Once the diagram obeys those rules, the trigonometry becomes much safer.

![Journey through three points with north lines, a bearing and a distance triangle](/assets/latex/bearing-triangle-en.svg)

## Translating a bearing into a diagram

The bearing $056^\\circ$ from A to B has its vertex at A. Start from the north line through A and turn clockwise by $56^\\circ$; the final direction is ray AB.

It is not the angle to a horizontal and it is not measured from B. The starting point determines the vertex.

## Parallel north lines

North lines drawn at different points on a flat map are parallel. Alternate and supplementary angles can therefore reveal the internal angles of the journey triangle. This is the geometric link often missed when two bearings are given.

## Right-angled triangles: SOHCAHTOA

$$
\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}},\\qquad
\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}},
$$

$$
\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}.
$$

Label sides relative to the chosen angle before selecting a ratio. Opposite and adjacent change with the reference angle; the hypotenuse does not.

## Non-right-angled triangles

With a known opposite side–angle pair, the sine rule is often natural:

$$
\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}.
$$

With two sides and the included angle, or with three sides, use the cosine rule:

$$
a^2=b^2+c^2-2bc\\cos A.
$$

Choose from the data, not from the formula remembered first.

## Example with two legs

A boat travels 12 km on bearing $056^\\circ$ from A to B, then 8 km on bearing $124^\\circ$ from B to C. Find AC.

BA is opposite to AB, so its bearing from B is $056^\\circ+180^\\circ=236^\\circ$. The smaller difference from $124^\\circ$ is $B=112^\\circ$. Hence:

$$
AC^2=12^2+8^2-2\\cdot12\\cdot8\\cos112^\\circ,
$$

$$
AC\\approx16.73\\ \\mathrm{km}.
$$

Because the included angle is obtuse, its opposite side should be the longest. The result passes that check.

## Reverse bearing

Add or subtract $180^\\circ$ and return to $000^\\circ$–$360^\\circ$. The reverse of $056^\\circ$ is $236^\\circ$; the reverse of $310^\\circ$ is $130^\\circ$.

## Common mistakes

- Measuring from east as on coordinate axes.
- Turning anticlockwise.
- Writing $56^\\circ$ instead of $056^\\circ$.
- Subtracting bearings without checking the vertex.
- Using SOHCAHTOA in a non-right-angled triangle.
- Leaving the calculator in radians.
- Rounding an intermediate angle too early.

## Exam protocol

Use this chain: north references → clockwise turns → journey triangle → internal angles → trigonometric rule → calculation → geometric check → three-digit bearing. Every step should justify the next.

Método Nebula's virtual campus develops trigonometry, geometry and bearings through visual theory, guided exercises and exam-style questions. The contact button opens a route in which the diagram is a reasoning tool, not decoration.
`;export{e as default};
