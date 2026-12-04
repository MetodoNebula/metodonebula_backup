const e=`---
title: "A-Level Further Maths: complex numbers in polar form and geometric transformations"
seoTitle: "A-Level Further Maths: complex numbers and polar form"
date: "2026-08-29"
updated: "2026-08-29"
description: "Use modulus-argument form in A-Level Further Maths to multiply, divide and interpret complex numbers as rotations and dilations in the Argand diagram."
tag: "A-Level Further Maths"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "ib-mathematics-aa-numeros-complejos-forma-polar,diagonalizacion-matrices-autovalores-autovectores-ejercicios"
image: "/favicon.svg"
language: "en"
---

Polar form is not decorative notation. It turns multiplication of complex numbers into multiplication of lengths and addition of angles, which is exactly why it is useful for roots, loci and transformations.

For $z=a+bi$, define

$$|z|=\\sqrt{a^2+b^2},\\qquad z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}.$$

Take $z_1=2(\\cos30^\\circ+i\\sin30^\\circ)$ and $z_2=3(\\cos120^\\circ+i\\sin120^\\circ)$. Their product is

$$z_1z_2=6(\\cos150^\\circ+i\\sin150^\\circ).$$

Geometrically, multiplication by $z_2$ scales every point by 3 and rotates it through $120^\\circ$. Do not add moduli or multiply arguments by accident: the operations are different for sums and products.

## De Moivre and roots

De Moivre’s theorem states

$$[r(\\cos\\theta+i\\sin\\theta)]^n=r^n(\\cos n\\theta+i\\sin n\\theta).$$

For $z^3=8$, the roots have modulus 2 and arguments $0^\\circ$, $120^\\circ$ and $240^\\circ$. They form an equilateral triangle on the Argand diagram. A root answer without all three arguments is incomplete.

Useful checks: every root raised to the required power returns the original number, and the roots are equally spaced by $360^\\circ/n$. See [complex numbers in polar form for IB Mathematics](/blog/ib-mathematics-aa-numeros-complejos-forma-polar/) for worked polar conversions.
`;export{e as default};
