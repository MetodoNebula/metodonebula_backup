const a=`---
title: "Elasticidad precio de la demanda e ingreso total: ejercicios resueltos de Microeconomía"
seoTitle: "Elasticidad de la demanda e ingreso total: ejercicios de Microeconomía"
date: "2026-11-25"
updated: "2026-11-25"
description: "Elasticidad precio de la demanda explicada con ejercicios de Microeconomía: cálculo, interpretación e ingreso total para alumnos de ADE y Economía."
tag: "Microeconomía"
category: "Economía y ADE"
relatedService: "/clases-particulares/economia-ade/"
relatedPosts: "microeconomia-i-tipos-problemas-examen,como-aprobar-matematicas-i-ade-economia,economia-ade-matematicas-sin-perderse"
image: "/favicon.svg"
---

La elasticidad precio de la demanda aparece en exámenes de Microeconomía I porque obliga a conectar tres cosas: un cálculo, una gráfica y una decisión. El objetivo no es decir que un número es «alto» o «bajo», sino explicar qué ocurrirá con la cantidad y con el ingreso cuando cambie el precio.

> **Respuesta directa.** La elasticidad precio mide el cambio porcentual de la cantidad demandada ante un cambio porcentual del precio. Si su valor absoluto es mayor que 1, la demanda es elástica; si es menor que 1, es inelástica.

## La fórmula y el signo

Para una función de demanda $Q(P)$, la elasticidad puntual es:

$$
E_p=\\frac{dQ}{dP}\\cdot\\frac{P}{Q}.
$$

Como la demanda ordinaria suele tener pendiente negativa, $E_p$ normalmente sale negativa. En la interpretación se utiliza el valor absoluto $|E_p|$:

- $|E_p|>1$: demanda elástica.
- $|E_p|=1$: elasticidad unitaria.
- $|E_p|<1$: demanda inelástica.

No omitas el signo al calcular; indica la relación inversa entre precio y cantidad. Solo se pasa al valor absoluto para clasificar la sensibilidad.

## Ejercicio resuelto con una demanda lineal

Supón que:

$$
Q=120-3P.
$$

Queremos calcular la elasticidad en $P=20$. Primero obtenemos la cantidad:

$$
Q=120-3(20)=60.
$$

La derivada es $dQ/dP=-3$. Por tanto:

$$
E_p=-3\\cdot\\frac{20}{60}=-1.
$$

En ese punto la demanda tiene elasticidad unitaria. Una variación porcentual pequeña del precio genera una variación porcentual de igual magnitud, en sentido contrario, de la cantidad.

## Elasticidad e ingreso total

El ingreso total es:

$$
IT=P\\cdot Q.
$$

Esta relación permite comprobar si el razonamiento económico tiene sentido:

| Tipo de demanda | Si el precio sube | Efecto habitual sobre el ingreso total |
| --- | --- | --- |
| Elástica | La cantidad cae proporcionalmente más | El ingreso total baja |
| Inelástica | La cantidad cae proporcionalmente menos | El ingreso total sube |
| Unitaria | Compensa exactamente | El ingreso total no cambia |

No memorices la tabla sin pensarla. Si los compradores reaccionan mucho al precio, una subida puede hacer perder tantas ventas que la recaudación final disminuya.

## Otro ejercicio: ¿conviene subir el precio?

Una empresa vende 100 unidades a 10 euros. Al elevar el precio un 5 %, las ventas bajan un 2 %.

La elasticidad aproximada es:

$$
E_p\\approx\\frac{-2\\%}{5\\%}=-0{,}4.
$$

La demanda es inelástica. El nuevo ingreso aproximado es:

$$
IT_0=10\\cdot100=1\\,000,
$$

$$
IT_1=10{,}5\\cdot98=1\\,029.
$$

El ingreso aumenta. Eso no implica que el beneficio aumente automáticamente: para decidir sobre beneficio faltaría incorporar costes.

## Elasticidad arco: cuando tienes dos observaciones

En muchos ejercicios no se entrega una función, sino dos precios y dos cantidades. En ese caso usa la elasticidad arco con el método del punto medio:

$$
E_{arco}=\\frac{\\frac{Q_2-Q_1}{(Q_1+Q_2)/2}}{\\frac{P_2-P_1}{(P_1+P_2)/2}}.
$$

El punto medio evita que el resultado cambie solo por escoger como base el precio inicial o el final. Es una buena señal de examen si indicas qué método estás usando y por qué.

## Qué desplaza la elasticidad

La elasticidad no depende solo de una fórmula. Suele ser mayor cuando hay sustitutos cercanos, cuando el bien ocupa una parte relevante del presupuesto o cuando el consumidor tiene tiempo para ajustarse. Puede ser menor cuando el bien se percibe como necesario o hay pocas alternativas.

## Errores frecuentes

- Confundir pendiente con elasticidad: una recta tiene la misma pendiente, pero no la misma elasticidad en todos los puntos.
- Olvidar sustituir el precio y la cantidad del punto estudiado.
- Concluir sobre beneficio cuando solo se ha calculado ingreso total.
- Usar porcentajes con bases diferentes en una elasticidad arco.
- Escribir «elástica» sin conectar el resultado con una decisión económica.

Para practicar la conexión entre cálculos y gráficas, continúa con [los problemas esenciales de Microeconomía I](/blog/microeconomia-i-tipos-problemas-examen/) o revisa las [clases particulares de Economía y ADE](/clases-particulares/economia-ade/) para trabajar ejercicios de tu universidad.
`;export{a as default};
