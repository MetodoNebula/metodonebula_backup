const a=`---
title: "Disoluciones y molaridad en 1º Bachillerato: problemas resueltos"
seoTitle: "Molaridad y disoluciones: ejercicios resueltos"
date: 2026-11-05
updated: 2026-11-05
description: "Aprende a calcular molaridad, moles, masa y volumen en disoluciones con ejercicios resueltos de 1º Bachillerato y control de unidades."
tag: "Bachillerato"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-bachillerato/"
relatedPosts: "bachillerato-fisica-quimica-mol-estequiometria,bachillerato-quimica-reactivo-limitante-rendimiento-pureza,estequiometria-universitaria-ejercicios-resueltos"
image: "/assets/latex/mole-map.svg"
---

La molaridad no es una fórmula aislada: expresa cuántos moles de soluto hay en cada litro de disolución. La mayoría de errores se deben a usar mililitros como si fueran litros o a confundir masa de soluto con masa total de la disolución.

> **Respuesta directa.** La concentración molar es \\(M=n/V\\): moles de soluto divididos entre litros de disolución. Si tienes masa, primero calcula \\(n=m/M_m\\). Convierte siempre el volumen a litros antes de dividir.

## Las magnitudes que intervienen

| Magnitud | Símbolo | Unidad habitual |
| --- | --- | --- |
| Cantidad de sustancia | \\(n\\) | mol |
| Masa de soluto | \\(m\\) | g |
| Masa molar | \\(M_m\\) | g/mol |
| Volumen de disolución | \\(V\\) | L |
| Concentración molar | \\(c\\) o \\(M\\) | mol/L |

Las dos relaciones básicas son:

$$
n=\\frac{m}{M_m},\\qquad c=\\frac{n}{V}.
$$

Puedes reorganizarlas para encontrar la incógnita que falte. Por ejemplo, \\(n=cV\\) y \\(m=cVM_m\\).

## Ejemplo 1 — calcular la molaridad desde la masa

Se disuelven \\(5{,}85\\text{ g}\\) de cloruro de sodio, NaCl, hasta completar \\(500\\text{ mL}\\) de disolución. La masa molar de NaCl es \\(58{,}5\\text{ g/mol}\\).

Primero:

$$
n=\\frac{5{,}85}{58{,}5}=0{,}100\\text{ mol}.
$$

Después convertimos el volumen: \\(500\\text{ mL}=0{,}500\\text{ L}\\). Por tanto:

$$
c=\\frac{0{,}100}{0{,}500}=0{,}200\\text{ mol/L}.
$$

La concentración es \\(0{,}200\\text{ M}\\).

## Ejemplo 2 — hallar la masa necesaria

¿Qué masa de glucosa, \\(C_6H_{12}O_6\\), se necesita para preparar \\(250\\text{ mL}\\) de una disolución de \\(0{,}40\\text{ M}\\)? La masa molar de la glucosa es \\(180\\text{ g/mol}\\).

Convertimos \\(250\\text{ mL}\\) a \\(0{,}250\\text{ L}\\). Los moles requeridos son:

$$
n=cV=0{,}40\\cdot0{,}250=0{,}100\\text{ mol}.
$$

Finalmente:

$$
m=nM_m=0{,}100\\cdot180=18{,}0\\text{ g}.
$$

## Ejemplo 3 — dilución

Al añadir agua, los moles de soluto no cambian; cambia el volumen y, por tanto, la concentración. Para una dilución:

$$
c_1V_1=c_2V_2.
$$

Se toman \\(100\\text{ mL}\\) de una disolución de \\(1{,}5\\text{ M}\\) y se diluyen hasta \\(500\\text{ mL}\\). Usamos las mismas unidades de volumen a ambos lados:

$$
c_2=\\frac{1{,}5\\cdot100}{500}=0{,}30\\text{ M}.
$$

La concentración baja porque el mismo soluto queda repartido en más volumen.

## Cómo elegir el método

1. Escribe qué dato se refiere al soluto y qué dato se refiere a la disolución.
2. Pasa mililitros a litros si vas a usar molaridad.
3. Si hay gramos, convierte a moles con la masa molar.
4. Si se añade agua, conserva los moles o aplica \\(c_1V_1=c_2V_2\\).
5. Revisa la unidad final: una molaridad debe terminar en mol/L o M.

## Errores frecuentes

- Dividir moles entre mililitros y llamar al resultado molaridad.
- Usar la masa molar de otro compuesto.
- Cambiar los moles durante una dilución: solo se añade disolvente.
- Olvidar que el volumen final de la disolución es el que aparece en la fórmula.
- Usar \\(c_1V_1=c_2V_2\\) si ha ocurrido una reacción química.

## Ejercicios propuestos

1. Calcula la molaridad de \\(0{,}25\\text{ mol}\\) de soluto en \\(750\\text{ mL}\\) de disolución.
2. ¿Cuántos moles contiene \\(1{,}20\\text{ L}\\) de una disolución \\(0{,}50\\text{ M}\\)?
3. Calcula la masa de NaOH, \\(40{,}0\\text{ g/mol}\\), para preparar \\(200\\text{ mL}\\) de una disolución \\(0{,}30\\text{ M}\\).
4. Se diluyen \\(50\\text{ mL}\\) de una disolución \\(2{,}0\\text{ M}\\) hasta \\(400\\text{ mL}\\). Calcula la concentración final.

## Soluciones

1. \\(c=0{,}25/0{,}750=0{,}333\\text{ M}\\).
2. \\(n=cV=0{,}50\\cdot1{,}20=0{,}60\\text{ mol}\\).
3. \\(n=0{,}30\\cdot0{,}200=0{,}060\\text{ mol}\\); \\(m=0{,}060\\cdot40{,}0=2{,}4\\text{ g}\\).
4. \\(c_2=(2{,}0\\cdot50)/400=0{,}25\\text{ M}\\).

La [guía de mol y estequiometría](/blog/bachillerato-fisica-quimica-mol-estequiometria/) explica las conversiones que se usan antes y después de una reacción. Para practicar química con ejercicios de tu nivel, consulta las [clases particulares de Química](/clases-particulares/quimica/).
`;export{a as default};
