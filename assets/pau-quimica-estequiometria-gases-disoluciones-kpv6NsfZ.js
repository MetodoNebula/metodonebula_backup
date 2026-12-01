const e=`---
title: "Estequiometría PAU: gases, disoluciones y reactivo limitante con un mapa que evita atajos"
seoTitle: "Estequiometría PAU: gases, disoluciones y moles"
date: "2026-09-20"
updated: "2026-09-20"
description: "Resuelve estequiometría PAU con moles, gases ideales, disoluciones, pureza, rendimiento, reactivo limitante y unidades."
tag: "PAU"
category: "Selectividad"
relatedService: "/clases-particulares/selectividad/"
relatedPosts: "bachillerato-fisica-quimica-mol-estequiometria,bachillerato-quimica-reactivo-limitante-rendimiento-pureza,pau-quimica-acido-base-ph-calculos"
image: "/assets/latex/stoichiometry-chain.svg"
---

La estequiometría no consiste en encadenar reglas de tres. Todo problema debe pasar por una magnitud común —los moles— y por la proporción de una ecuación ajustada. Esa disciplina evita mezclar gramos, litros y concentraciones como si fueran equivalentes.

> **Respuesta directa.** Ajusta la reacción, convierte cada dato a moles, decide el reactivo limitante, aplica la razón estequiométrica y transforma el resultado a la unidad pedida. Pureza y rendimiento se aplican en momentos distintos: la pureza corrige lo disponible; el rendimiento corrige lo obtenido.

![Cadena de conversiones entre datos, moles, proporción química y resultado](/assets/latex/stoichiometry-chain.svg)

## La ecuación es el centro

Para:

$$
\\mathrm{N_2+3H_2\\to2NH_3},
$$

la relación es 1 mol de $N_2$ por 3 mol de $H_2$ y 2 mol de $NH_3$. Los coeficientes relacionan cantidades de sustancia, no gramos ni litros en cualquier condición.

## Cuatro entradas habituales hacia los moles

Masa:

$$
n=\\frac mM.
$$

Disolución:

$$
n=cV,
$$

con $V$ en $\\mathrm{dm^3}$ si $c$ está en $\\mathrm{mol\\,dm^{-3}}$.

Gas ideal:

$$
pV=nRT.
$$

Partículas:

$$
N=nN_A.
$$

Escribe la unidad antes de elegir fórmula. Un volumen de gas no determina moles sin conocer las condiciones o un volumen molar especificado.

## Ejemplo con gas y disolución

Reaccionan 25.0 mL de $HCl$ 0.200 M con magnesio:

$$
\\mathrm{Mg+2HCl\\to MgCl_2+H_2}.
$$

Los moles de ácido son:

$$
n(HCl)=0.200(0.0250)=5.00\\times10^{-3}\\ \\mathrm{mol}.
$$

La proporción 2:1 produce:

$$
n(H_2)=2.50\\times10^{-3}\\ \\mathrm{mol}.
$$

A 298 K y 1.00 bar, usando $R=0.08314\\ \\mathrm{L\\,bar\\,mol^{-1}\\,K^{-1}}$:

$$
V=\\frac{nRT}{p}=0.0619\\ \\mathrm L=61.9\\ \\mathrm{mL}.
$$

La coherencia de unidades de $R$ evita introducir factores ocultos de 1000.

## Reactivo limitante sin intuiciones

Si hay varios reactivos con cantidades dadas, compara:

$$
\\frac{n_i}{\\nu_i}.
$$

El menor cociente limita el avance de reacción. No es necesariamente el reactivo con menos gramos ni menos moles. Después de identificarlo, toda cantidad de producto se calcula desde él.

## Pureza y rendimiento

Para una muestra impura:

$$
m_{\\rm puro}=m_{\\rm muestra}\\frac{\\%\\text{ pureza}}{100}.
$$

El rendimiento compara producto real y teórico:

$$
\\%\\text{ rendimiento}=\\frac{m_{\\rm real}}{m_{\\rm teórico}}100.
$$

La pureza se usa antes de convertir el reactivo a moles. El rendimiento se aplica después de obtener el máximo teórico. Invertir el porcentaje puede producir resultados mayores que el máximo posible.

## Diluciones y mezclas

En una dilución se conservan moles de soluto:

$$
c_1V_1=c_2V_2.
$$

Esta igualdad no se aplica a una reacción química que consume soluto. Si se mezclan dos disoluciones del mismo soluto sin reacción, se suman moles y volúmenes antes de calcular la concentración final, siempre que la aproximación de volúmenes aditivos sea válida.

## Comprobaciones que detectan fallos

- El limitante debe agotarse y el otro quedar en exceso.
- Un rendimiento menor del 100 % reduce producto, no lo aumenta.
- Una disolución diluida tiene concentración menor, pero los mismos moles transferidos.
- El número de cifras significativas debe respetar los datos.
- La ecuación ajustada debe conservar átomos y carga.

## Del cálculo aislado al dominio de química

El campus virtual de Método Nebula trabaja esta misma ruta en problemas de gases, valoraciones, equilibrio, electroquímica y termoquímica. Incluye teoría, ejercicios por niveles y modelos PAU completos para que las conversiones se conviertan en un procedimiento estable. El botón de contacto da acceso al itinerario y a la práctica corregida.
`;export{e as default};
