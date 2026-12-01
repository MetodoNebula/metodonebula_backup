const e=`---
title: "GCSE Maths Similarity: length, area and volume scale factors with worked questions"
seoTitle: "Similarity and Scale Factors GCSE: Worked Questions and Answers"
date: "2026-08-16"
updated: "2026-11-30"
description: "GCSE Maths similarity and scale factors: worked questions on length, area and volume, similar triangles, missing lengths and inverse problems."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-maths-trigonometry-bearings-en,gcse-maths-transformations-vectors-en,gcse-maths-algebra-graphs-revision-en"
image: "/assets/latex/similarity-scale-factors.svg"
language: "en"
translation: "gcse-maths-similarity-area-volume-scale-factors"
---

Similar shapes have the same shape but not necessarily the same size. The most common mistake is to apply the linear scale factor directly to areas or volumes, ignoring that two or three dimensions are involved.

> **Direct answer.** If the length scale factor is $k$, the area factor is $k^2$ and the volume factor is $k^3$. To recover a linear factor from areas take a square root; from volumes, take a cube root.

![Similar triangles and relationships between length, area and volume factors](/assets/latex/similarity-scale-factors.svg)

## What similarity means

For similar polygons:

- corresponding angles are equal;
- corresponding sides are proportional;
- orientation may change, but correspondence remains consistent.

It is not enough for two figures to “look alike”. One scale factor must connect every pair of corresponding lengths.

## Finding corresponding sides

A small triangle has sides 3, 4 and 5, while the larger triangle has hypotenuse 15. The linear factor is:

$$
k=\\frac{15}{5}=3.
$$

The other sides are 9 and 12. Comparing 15 with 3 would give a wrong factor because those sides do not correspond.

Angles and relative positions help match sides before calculation.

## Area scale factor

If every length is multiplied by $k$, both base and height change:

$$
A_2=(kb)(kh)=k^2A_1.
$$

For $k=3$, area is multiplied by 9. If areas are 20 and 45:

$$
k=\\sqrt{\\frac{45}{20}}=1.5.
$$

$45/20$ is not the length factor.

## Volume scale factor

Three dimensions scale:

$$
V_2=k^3V_1.
$$

If a similar solid doubles every length, volume is multiplied by 8. If volumes are in ratio $125:8$:

$$
k=\\sqrt[3]{\\frac{125}{8}}=\\frac52.
$$

## Mass and density

For similar solids made from the same material, density is equal and mass is proportional to volume:

$$
\\frac{m_2}{m_1}=k^3.
$$

If material changes, geometry alone is insufficient:

$$
m=\\rho V.
$$

The question must state or allow density to be found.

## Similarity in triangles

Triangles are similar through conditions such as:

- AA: two equal angles;
- SAS: proportional sides with equal included angle;
- SSS: three proportional side pairs.

Once similarity is established, write ratios in one consistent order. Changing order halfway through reverses factors.

## Inverse example

Two similar containers have surface areas 144 $\\mathrm{cm^2}$ and 225 $\\mathrm{cm^2}$. From smaller to larger:

$$
k=\\sqrt{\\frac{225}{144}}=\\frac54.
$$

The volume factor is:

$$
k^3=\\frac{125}{64}.
$$

If the small container holds 640 mL, the large one holds 1250 mL.

## GCSE worked question: use the area ratio first

Two similar triangles have areas of $18\\ \\mathrm{cm^2}$ and $98\\ \\mathrm{cm^2}$. A side on the smaller triangle measures $9\\ \\mathrm{cm}$. Find the corresponding side on the larger triangle.

The area ratio from small to large is:

$$
\\frac{98}{18}=\\frac{49}{9}.
$$

Area uses the square of the length factor, so recover the linear factor before scaling the side:

$$
k=\\sqrt{\\frac{49}{9}}=\\frac73.
$$

Therefore the required side is:

$$
9\\times\\frac73=21\\ \\mathrm{cm}.
$$

In an exam, show the square root step. Writing $9\\times49/9$ would use an area factor as if it were a length factor and loses the method marks.

## Common mistakes

- Using the length factor for areas.
- Taking a square root of a volume ratio.
- Comparing non-corresponding sides.
- Assuming equal mass without checking density.
- Rounding the factor before raising it to a power.

## Turning scales into a GCSE method

Método Nebula's virtual campus connects similarity, geometry, trigonometry and mensuration through visual theory, graded exercises and GCSE questions. Use the contact button to access a bilingual route where linear, square and cubic factors are trained with checks and worked models.
`;export{e as default};
