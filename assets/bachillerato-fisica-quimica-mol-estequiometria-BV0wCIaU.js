const a=`---
title: "Mol y estequiometría en Bachillerato: el mapa definitivo para resolver problemas"
date: "2026-10-12"
updated: "2026-11-05"
description: "Guía completa de mol y estequiometría en Bachillerato: conversiones, reactivo limitante, pureza, rendimiento y ejemplos resueltos."
tag: "Bachillerato"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-bachillerato/"
relatedPosts: "molaridad-disoluciones-1-bachillerato-ejercicios,bachillerato-quimica-reactivo-limitante-rendimiento-pureza,pau-quimica-equilibrio-quimico-estudiar"
image: "/assets/latex/mole-map.svg"
---

La estequiometría deja de parecer una sucesión de fórmulas cuando se comprende su mapa: **casi cualquier dato debe pasar por moles antes de usar la proporción química**. La ecuación ajustada es el centro del problema y las unidades indican por qué camino entrar y salir.

![Mapa de conversiones entre masa, moles, proporción química y cantidad pedida](/assets/latex/mole-map.svg)

## Qué representa un mol

El mol es una unidad de cantidad de sustancia. Conecta el número de partículas con cantidades macroscópicas. La masa molar $M$ permite convertir:

$$
n=\\frac{m}{M}.
$$

La relación no dice qué reacción ocurre; solo traduce masa a moles. La proporción entre sustancias viene después, de los coeficientes de la ecuación ajustada.

## La ruta universal

1. Escribe y ajusta la reacción.
2. Convierte el dato a moles.
3. Aplica la proporción estequiométrica.
4. Convierte los moles buscados a la unidad pedida.
5. Comprueba magnitud, unidad y cifras significativas.

## Ejemplo de masa a masa

Para:

$$
\\mathrm{2Mg+O_2\\rightarrow2MgO},
$$

calcula la masa de MgO formada a partir de 4,8 g de Mg, suponiendo oxígeno en exceso. Usa $M(Mg)=24$ g/mol y $M(MgO)=40$ g/mol.

$$
n(Mg)=\\frac{4.8}{24}=0.20\\ \\mathrm{mol}.
$$

La proporción Mg:MgO es 1:1, así que se forman 0,20 mol de MgO:

$$
m(MgO)=0.20\\cdot40=8.0\\ \\mathrm{g}.
$$

Que la masa del producto supere la del magnesio no es un error: el producto incorpora oxígeno.

## Reactivo limitante

Cuando se dan dos reactivos, convierte ambos a moles y compara cuántas unidades de reacción permite cada uno. Para $aA+bB$, puedes comparar $n(A)/a$ y $n(B)/b$. El menor valor identifica el limitante.

No lo decidas por masa. Sustancias con masas molares distintas no se comparan directamente en gramos.

## Pureza

Si una muestra tiene pureza $p\\%$, la masa de sustancia activa es:

$$
m_{pura}=m_{muestra}\\frac{p}{100}.
$$

Aplica la pureza antes de convertir a moles. El resto de la muestra no participa como la sustancia indicada, salvo información adicional.

## Rendimiento

El rendimiento porcentual compara cantidad real y teórica:

$$
\\%R=\\frac{cantidad\\ real}{cantidad\\ teórica}\\cdot100.
$$

La cantidad teórica se calcula a partir del reactivo limitante. Si obtienes más del 100%, revisa datos, pureza, humedad o interpretación experimental.

## Disoluciones y gases

En disoluciones, $n=cV$ con volumen en litros. En gases, utiliza la relación indicada por el temario y las condiciones del problema. No emplees un volumen molar sin comprobar temperatura, presión y convención del curso.

## Errores frecuentes

- Usar gramos en la proporción de coeficientes.
- No ajustar la ecuación.
- Elegir el limitante por la masa menor.
- Aplicar pureza después de hallar el producto.
- Usar mL en $n=cV$ sin convertir.
- Redondear demasiado pronto.

## Ejercicios de control

1. ¿Cuántos moles hay en 11 g de $CO_2$ si $M=44$ g/mol?
2. En $N_2+3H_2\\to2NH_3$, ¿cuántos moles de amoníaco produce 1 mol de $N_2$ con hidrógeno en exceso?
3. ¿Qué masa pura contiene una muestra de 50 g al 80%?
4. Si el rendimiento teórico es 20 g y se obtienen 15 g, ¿cuál es el porcentaje?

Respuestas: 0,25 mol; 2 mol; 40 g; 75%.

El campus virtual de Método Nebula une fundamentos, mol, gases, disoluciones y estequiometría aplicada con ejemplos, ejercicios y preguntas de examen. Si quieres sustituir fórmulas aisladas por una ruta que puedas reutilizar, utiliza el botón de contacto.
`;export{a as default};
