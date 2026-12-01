const e=`---
title: "GCSE Physics: motion graphs and stopping distance without mixing up gradient and area"
seoTitle: "GCSE Physics: motion graphs and stopping distance"
date: "2026-08-29"
updated: "2026-08-29"
description: "Master GCSE distance-time and velocity-time graphs, acceleration, stopping distance, thinking distance and braking distance."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-physics-forces-exam-questions-en,gcse-physics-energy-work-power-efficiency-en,gcse-physics-waves-refraction-en"
image: "/assets/latex/motion-graphs-stopping.svg"
language: "en"
translation: "gcse-physics-motion-graphs-stopping-distance"
---

On a motion graph, gradient and area answer different questions. Memorising that “gradient is speed” without checking the axes causes errors: the meaning depends on which quantity each axis displays.

> **Direct answer.** On a distance–time graph, gradient is speed. On a velocity–time graph, gradient is acceleration and area is displacement. Stopping distance is thinking distance plus braking distance.

![Velocity-time graph with thinking and braking distances represented by areas](/assets/latex/motion-graphs-stopping.svg)

## Distance–time graphs

Mean speed is:

$$
v=\\frac{\\Delta s}{\\Delta t}.
$$

The gradient of a distance–time graph therefore gives speed. A horizontal line means distance is unchanged, so the object is stationary. A steeper line represents greater speed.

On a curve, gradient changes. Draw a tangent to estimate instantaneous speed and calculate its gradient. A curve becoming progressively steeper shows increasing speed.

## Velocity–time graphs

Acceleration is:

$$
a=\\frac{\\Delta v}{\\Delta t}.
$$

A horizontal line above the axis means constant velocity, not rest. A negative gradient means negative acceleration; it may represent slowing down or gaining speed in the negative direction, depending on the velocity sign.

Displacement is the area between the graph and the time axis. For a triangular section:

$$
s=\\frac12\\times\\text{base}\\times\\text{height}.
$$

## Complete reading example

A car accelerates uniformly from 0 to 20 m/s in 5 s:

$$
a=\\frac{20-0}{5}=4\\ \\mathrm{m/s^2}.
$$

The travelled distance is the triangular area:

$$
s=\\frac12(5)(20)=50\\ \\mathrm m.
$$

The same graph gives acceleration from gradient and displacement from area; their units distinguish the results.

## Thinking distance

During reaction time, the driver has not yet applied the brakes. For initial speed $v$ and reaction time $t_r$:

$$
d_r=vt_r.
$$

Tiredness, alcohol, drugs, distractions and some medicines increase reaction time. Greater speed also directly increases the distance covered before braking begins.

## Braking distance

During braking, kinetic energy must be transferred:

$$
E_c=\\frac12mv^2.
$$

Because this depends on $v^2$, doubling speed may approximately quadruple braking distance when braking force is similar. Wet or icy roads, worn tyres, poor brakes and greater mass can increase the distance.

Total stopping distance is:

$$
d_{\\rm stopping}=d_r+d_b.
$$

## Calculation from a graph

A car travels at 18 m/s for a 0.8 s reaction time and then brakes uniformly to rest in 3.2 s:

$$
d_r=18(0.8)=14.4\\ \\mathrm m,
$$

$$
d_b=\\frac12(3.2)(18)=28.8\\ \\mathrm m.
$$

The stopping distance is therefore 43.2 m. In the figure, the two contributions are a rectangle and a triangle.

## Common mistakes

- Using area on a distance–time graph.
- Calling velocity–time gradient “speed”.
- Forgetting to add thinking and braking distances.
- Assuming doubled speed only doubles kinetic energy.
- Saying a negative gradient always means slowing without checking $v$.

## From one graph to an exam plan

Método Nebula's virtual campus connects motion, forces, energy and road safety through structured theory, conceptual graph work and graded GCSE questions. Use the contact button to access a bilingual route with exercises and model answers so gradient, area and units become one reliable method.
`;export{e as default};
