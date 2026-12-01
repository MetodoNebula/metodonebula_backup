const e=`---
title: "Matemáticas GCSE: semejanza y factores de escala de longitud, área y volumen sin mezclarlos"
seoTitle: "Matemáticas GCSE: semejanza y factores de escala"
date: "2026-08-16"
updated: "2026-08-16"
description: "Domina semejanza GCSE: factores de escala lineal, de área y volumen, triángulos semejantes, longitudes y problemas inversos."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-maths-trigonometry-bearings,gcse-maths-transformations-vectors,gcse-maths-algebra-graphs-revision"
image: "/assets/latex/similarity-scale-factors.svg"
language: "es"
translation: "gcse-maths-similarity-area-volume-scale-factors-en"
---

Dos figuras semejantes tienen la misma forma, pero no necesariamente el mismo tamaño. El error más común es aplicar el factor lineal directamente a áreas o volúmenes, ignorando que intervienen dos o tres dimensiones.

> **Respuesta directa.** Si el factor de longitud es $k$, el factor de área es $k^2$ y el de volumen es $k^3$. Para recuperar el factor lineal desde áreas toma raíz cuadrada; desde volúmenes, raíz cúbica.

![Triángulos semejantes y relaciones entre factores de longitud, área y volumen](/assets/latex/similarity-scale-factors.svg)

## Qué significa semejanza

En polígonos semejantes:

- ángulos correspondientes son iguales;
- lados correspondientes son proporcionales;
- la orientación puede cambiar, pero las correspondencias se conservan.

No basta con que dos figuras “se parezcan”. Debe existir un único factor entre todas las longitudes correspondientes.

## Encontrar lados correspondientes

Si un triángulo pequeño tiene lados 3, 4 y 5, y el mayor tiene hipotenusa 15, el factor lineal es:

$$
k=\\frac{15}{5}=3.
$$

Los otros lados son 9 y 12. Comparar el lado 15 con el 3 produciría un factor incorrecto porque no son correspondientes.

Los ángulos o la posición relativa ayudan a emparejar lados antes de calcular.

## Factor de área

Si cada longitud se multiplica por $k$, base y altura también:

$$
A_2=(kb)(kh)=k^2A_1.
$$

Con $k=3$, el área se multiplica por 9. Si las áreas son 20 y 45:

$$
k=\\sqrt{\\frac{45}{20}}=1.5.
$$

No se toma $45/20$ como factor de longitud.

## Factor de volumen

Tres dimensiones se escalan:

$$
V_2=k^3V_1.
$$

Si un sólido semejante duplica sus longitudes, su volumen se multiplica por 8. Si los volúmenes están en razón $125:8$:

$$
k=\\sqrt[3]{\\frac{125}{8}}=\\frac52.
$$

## Masa y densidad

Para sólidos semejantes del mismo material, la densidad es igual y la masa es proporcional al volumen:

$$
\\frac{m_2}{m_1}=k^3.
$$

Si cambia el material, ya no basta el factor geométrico:

$$
m=\\rho V.
$$

El problema debe indicar o permitir deducir la densidad.

## Semejanza en triángulos

Dos triángulos son semejantes si cumplen, por ejemplo:

- AA: dos ángulos iguales;
- LAL proporcional con ángulo incluido igual;
- LLL: tres pares de lados proporcionales.

Una vez demostrada la semejanza, se escriben razones en el mismo orden. Cambiar el orden a mitad de ecuación invierte factores.

## Ejemplo inverso

Dos recipientes semejantes tienen superficies de 144 $\\mathrm{cm^2}$ y 225 $\\mathrm{cm^2}$. El factor lineal del menor al mayor es:

$$
k=\\sqrt{\\frac{225}{144}}=\\frac54.
$$

El factor de volumen será:

$$
k^3=\\frac{125}{64}.
$$

Si el pequeño contiene 640 mL, el grande contiene 1250 mL.

## Errores frecuentes

- Usar el factor de longitud para áreas.
- Tomar raíz cuadrada de una razón de volúmenes.
- Comparar lados no correspondientes.
- Suponer misma masa sin comprobar densidad.
- Redondear el factor antes de elevarlo.

## Convertir escalas en un método GCSE

El campus virtual de Método Nebula conecta semejanza, geometría, trigonometría y medidas mediante teoría visual, ejercicios graduados y preguntas GCSE. El botón de contacto permite acceder a una ruta bilingüe donde los factores lineal, cuadrático y cúbico se entrenan con comprobaciones y modelos resueltos.
`;export{e as default};
