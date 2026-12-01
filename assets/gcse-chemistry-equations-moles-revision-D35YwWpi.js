const e=`---
title: "Química GCSE: domina ecuaciones y moles con una ruta que evita los errores típicos"
date: "2026-09-12"
updated: "2026-10-28"
description: "Aprende a conectar fórmulas, ecuaciones y moles en Química GCSE con un método estable, un ejemplo completo y práctica de examen."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-bonding-revision,ib-gcse-como-preparar-examenes-internacionales,fisica-y-quimica-como-plantear-problemas"
image: "/assets/latex/mole-map.svg"
language: "es"
translation: "gcse-chemistry-equations-moles-revision-en"
---

En Química GCSE hay preguntas que parecen hablar de cosas distintas —fórmulas, masas, partículas, ecuaciones— pero en realidad recorren el mismo puente. El estudiante que domina ese puente puede resolver problemas nuevos; quien memoriza fórmulas aisladas suele bloquearse cuando el dato llega en una unidad diferente.

La idea central es sencilla: **la ecuación ajustada relaciona moles, y los moles conectan el lenguaje microscópico con las cantidades que se miden en el laboratorio.**

![Mapa de conversiones entre masa, moles, proporción química y cantidad pedida](/assets/latex/mole-map.svg)

## Los tres idiomas de una pregunta de química

Antes de calcular, identifica en qué nivel está cada dato:

- **partículas:** átomos, moléculas, iones y electrones;
- **símbolos:** fórmulas y ecuaciones ajustadas;
- **medidas:** masa, volumen, concentración, moles o número de partículas.

Una respuesta completa traduce de un nivel a otro sin saltos. Los subíndices describen la composición de una sustancia; los coeficientes indican cuántas unidades reaccionan. Cambiar \`H2O\` por \`H2O2\` para ajustar una ecuación no es corregir una cuenta: es convertir agua en peróxido de hidrógeno.

## Cómo ajustar una ecuación sin probar números al azar

1. Escribe correctamente las fórmulas de reactivos y productos.
2. Cuenta los átomos de cada elemento en ambos lados.
3. Ajusta primero los elementos que aparecen en menos sustancias.
4. Deja hidrógeno y oxígeno para el final cuando facilite el proceso.
5. Reduce los coeficientes a la proporción entera más sencilla.
6. Vuelve a contar todos los átomos.

Para la combustión del metano:

$$
\\mathrm{CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O}.
$$

La ecuación dice que un mol de metano necesita dos moles de oxígeno y produce un mol de dióxido de carbono y dos de agua.

## El mapa seguro de los cálculos

La mayoría de los problemas pueden escribirse como una cadena:

$$
\\text{dato}\\rightarrow\\text{moles}\\rightarrow\\text{proporción}\\rightarrow\\text{moles buscados}\\rightarrow\\text{respuesta}.
$$

Si el dato es una masa, usa:

$$
n=\\frac{m}{M_r}.
$$

Si se pide una masa, vuelve mediante $m=nM_r$. Si se pregunta por partículas, utiliza $N=nN_A$ cuando ese contenido forme parte del curso. Escribe la unidad en cada flecha: ayuda a detectar factores invertidos.

## Ejemplo completo: descomposición de carbonato de calcio

Considera:

$$
\\mathrm{CaCO_3 \\rightarrow CaO + CO_2}.
$$

¿Qué masa de $\\mathrm{CO_2}$ puede obtenerse a partir de 10,0 g de $\\mathrm{CaCO_3}$, suponiendo reacción completa? Usamos masas relativas aproximadas: $M_r(\\mathrm{CaCO_3})=100$ y $M_r(\\mathrm{CO_2})=44$.

Primero convertimos a moles:

$$
n(\\mathrm{CaCO_3})=\\frac{10.0}{100}=0.100\\ \\mathrm{mol}.
$$

La proporción es 1:1, así que se forman 0,100 mol de $\\mathrm{CO_2}$. Finalmente:

$$
m(\\mathrm{CO_2})=0.100\\cdot44=4.40\\ \\mathrm{g}.
$$

La respuesta no es solo 4,40. Incluye unidad, sustancia y la hipótesis de reacción completa.

## Cuando hay dos reactivos: encuentra el limitante

No elijas el reactivo limitante porque “tiene menos gramos”. Convierte ambos a moles y compara cuántas veces podría cumplirse la proporción de la ecuación. El que permita menos ciclos estequiométricos limita la cantidad de producto.

Después comprueba que el otro reactivo queda en exceso. Esta verificación convierte un procedimiento memorizado en un razonamiento químico.

## Errores que el examen castiga

- Aplicar una proporción antes de ajustar la ecuación.
- Confundir coeficientes con subíndices.
- Usar gramos directamente en una razón molar.
- Olvidar paréntesis al calcular una masa relativa.
- Redondear en cada paso en lugar de hacerlo al final.
- Entregar un número sin unidad ni sustancia.

## Práctica graduada

1. Ajusta $\\mathrm{Mg+O_2\\rightarrow MgO}$.
2. Calcula los moles contenidos en 9 g de agua si $M_r=18$.
3. Explica por qué 2 mol de $\\mathrm{H_2}$ requieren 1 mol de $\\mathrm{O_2}$.
4. Decide qué información necesitas para convertir una masa de reactivo en volumen de gas.
5. Resuelve una pregunta mixta y subraya cada conversión de unidades.

Las respuestas esenciales son: $\\mathrm{2Mg+O_2\\rightarrow2MgO}$; 0,50 mol; la proporción procede de la ecuación ajustada; y hace falta conocer la proporción molar y la relación volumen-mol aplicable en las condiciones indicadas.

## Una ruta de estudio más completa

El campus virtual de Método Nebula conecta fundamentos, fórmulas y cantidades, enlaces, reacciones y práctica de examen. Incluye teoría por capas, ejemplos, ejercicios, preguntas de opción múltiple, errores comunes y preguntas de examen para que el salto entre concepto y cálculo no dependa de una hoja suelta.

Si las ecuaciones “se entienden” por separado pero se desordenan en un problema largo, el botón de contacto sirve para plantear el caso, revisar el nivel y construir una ruta de Química GCSE con un objetivo y una fecha claros.
`;export{e as default};
