const e=`---
title: "Reacciones químicas en ESO: ajusta ecuaciones y conserva átomos sin cambiar las fórmulas"
seoTitle: "Reacciones químicas en ESO: ajuste y conservación"
date: "2026-08-03"
updated: "2026-08-03"
description: "Aprende reacciones químicas en ESO: evidencias, ecuaciones, ajuste por tanteo, conservación de masa, tipos y cálculos sencillos."
tag: "Química ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "eso-fisica-quimica-formulacion-inorganica,bachillerato-fisica-quimica-mol-estequiometria,eso-fisica-quimica-mezclas-disoluciones-separacion"
image: "/assets/latex/equations-balance.svg"
---

Ajustar una reacción no consiste en modificar subíndices hasta que “salgan las cuentas”. Los subíndices definen sustancias; solo los coeficientes indican cuántas partículas reaccionan. La conservación exige el mismo número de átomos de cada elemento antes y después.

> **Respuesta directa.** Escribe fórmulas correctas, cuenta átomos y cambia únicamente coeficientes delante de las sustancias. Reduce al conjunto entero más pequeño y comprueba todos los elementos. En un sistema cerrado, la masa total se conserva.

![Balance de átomos entre reactivos y productos de una ecuación química](/assets/latex/equations-balance.svg)

## Qué indica una ecuación

$$
\\mathrm{2H_2+O_2\\to2H_2O}
$$

significa que dos moléculas —o dos moles— de hidrógeno reaccionan con una de oxígeno para formar dos de agua.

No significa 2 gramos, 1 gramo y 2 gramos. Los coeficientes dan proporciones de partículas y moles; las masas dependen de masas molares.

## Método de ajuste por tanteo

Para:

$$
\\mathrm{Fe+O_2\\to Fe_2O_3},
$$

1. El producto tiene 3 oxígenos y el reactivo aparece de 2 en 2. Usa mínimo común 6.
2. Coloca 3 delante de $O_2$ y 2 delante de $Fe_2O_3$.
3. Ahora hay 4 Fe en productos; coloca 4 delante de Fe.

Resultado:

$$
\\mathrm{4Fe+3O_2\\to2Fe_2O_3}.
$$

Comprobación: 4 Fe y 6 O a ambos lados.

## Por qué no se cambian subíndices

Cambiar $H_2O$ por $H_2O_2$ no ajusta agua: convierte la sustancia en peróxido de hidrógeno, con propiedades diferentes. Los coeficientes multiplican toda la fórmula:

$$
3H_2O
$$

contiene 6 H y 3 O.

## Conservación de masa

En una reacción química los átomos se reorganizan, no se crean ni destruyen. En un recipiente cerrado:

$$
m_{\\rm reactivos}=m_{\\rm productos}.
$$

Si al reaccionar un carbonato en un vaso abierto parece disminuir la masa, puede haberse escapado $CO_2$. El sistema medido no estaba cerrado. La ley no falla; faltó incluir el gas.

## Evidencias de reacción

Pueden observarse:

- cambio de color;
- formación de gas;
- precipitado;
- cambio de temperatura;
- emisión de luz.

Una observación sugiere reacción, pero debe interpretarse con cuidado. Hervir también forma burbujas y es un cambio físico.

## Tipos frecuentes

Combustión de hidrocarburo completa:

$$
\\text{hidrocarburo}+O_2\\to CO_2+H_2O.
$$

Neutralización:

$$
\\text{ácido}+\\text{base}\\to\\text{sal}+H_2O.
$$

Desplazamiento: un elemento más reactivo sustituye a otro en un compuesto. Precipitación: dos disoluciones forman un sólido insoluble.

## Primer cálculo de masas

En:

$$
\\mathrm{2Mg+O_2\\to2MgO},
$$

2 mol de Mg producen 2 mol de MgO: la razón es 1:1. Con masas molares aproximadas $M(Mg)=24.3$ y $M(MgO)=40.3$ g/mol, 24.3 g de Mg producen 40.3 g de MgO si hay oxígeno suficiente.

La masa aumenta porque se incorpora oxígeno del aire, no porque aparezca materia.

## Errores frecuentes

- Cambiar subíndices para ajustar.
- Olvidar multiplicar todos los átomos por el coeficiente.
- Confundir una mezcla con una reacción.
- Afirmar pérdida de masa sin considerar gases.
- Interpretar coeficientes directamente como gramos.

## Del ajuste a la química completa

El campus virtual de Método Nebula conecta ecuaciones con formulación, moles, estequiometría, energía y equilibrio. Incluye teoría, ejercicios graduados y reacciones resueltas paso a paso. El botón de contacto permite acceder a la ruta desde ESO y construir una base que siga siendo útil en Bachillerato.
`;export{e as default};
