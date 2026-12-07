const e=`---
title: "Método de elementos finitos: una barra unidimensional desde rigidez hasta desplazamientos"
seoTitle: "Método de elementos finitos: barra 1D y matriz de rigidez"
date: "2026-12-04"
updated: "2026-12-04"
description: "Introducción rigurosa al método de elementos finitos con una barra 1D: nodos, rigidez elemental, ensamblaje, condiciones de contorno y comprobaciones físicas."
tag: "Ingeniería"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/ingenieria/"
relatedPosts: "examen-metodos-numericos-resuelto-universidad,cpp-eliminacion-gauss-pivoteo-circuitos-estructuras,matlab-sistemas-lineales-condicionamiento-ingenieria,algebra-lineal-nucleo-imagen-rango-ejercicios"
image: "/favicon.svg"
---

El método de elementos finitos no empieza con un programa: empieza al aproximar un continuo mediante grados de libertad nodales. Para una barra axial de longitud $L$, área $A$ y módulo $E$, el elemento de dos nodos tiene matriz de rigidez

$$k_e=\\frac{AE}{L}\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}.$$

La matriz relaciona fuerzas nodales y desplazamientos, $f_e=k_eu_e$. Los signos opuestos reflejan que estirar un extremo produce una reacción en el otro; si ambos signos son positivos, el elemento no conserva equilibrio.

Al ensamblar dos elementos, los nodos compartidos suman contribuciones. Después se aplican condiciones de contorno: un apoyo con desplazamiento conocido elimina el grado de libertad o modifica el sistema de forma equivalente. Nunca intentes invertir la matriz global antes de fijar apoyos: una estructura libre tiene modos rígidos y una matriz singular.

Comprueba siempre unidades: $AE/L$ tiene unidades de N/m, y el desplazamiento debe aumentar linealmente con una carga axial en una barra uniforme. Para resolver el sistema de forma estable, conecta con [eliminación de Gauss con pivoteo](/blog/cpp-eliminacion-gauss-pivoteo-circuitos-estructuras/).
`;export{e as default};
