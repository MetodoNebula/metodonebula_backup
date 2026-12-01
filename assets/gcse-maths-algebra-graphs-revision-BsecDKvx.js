const a=`---
title: "Matemáticas GCSE: domina álgebra y gráficas viendo una idea de tres formas"
date: "2026-10-14"
updated: "2026-10-28"
description: "Guía de álgebra y gráficas para Matemáticas GCSE: ecuaciones, rectas, cuadráticas, transformaciones, ejemplos y errores de examen."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-maths-revision-plan-foundation-higher,como-estudiar-matematicas-sin-memorizar"
image: "/assets/latex/function-study.svg"
language: "es"
translation: "gcse-maths-algebra-graphs-revision-en"
---

Una ecuación, una tabla y una gráfica pueden describir exactamente la misma relación. El álgebra y las gráficas se dominan cuando puedes cambiar de una representación a otra y escoger la que hace visible la información que necesitas.

![Función con puntos críticos y una secuencia de lectura gráfica](/assets/latex/function-study.svg)

## Manipular no es mover símbolos al azar

Simplificar una expresión significa escribir otra equivalente. Al expandir $3(x+2)$ obtienes $3x+6$ porque el 3 multiplica a cada término. Al factorizar $6x+12$ obtienes $6(x+2)$ porque extraes un factor común.

Estas operaciones son inversas y sirven para propósitos distintos: expandir ayuda a combinar; factorizar ayuda a encontrar estructura o raíces.

## Rectas: pendiente e intercepto

En:

$$
y=mx+c,
$$

$m$ es la pendiente y $c$ es el corte con el eje $y$. Dados $(x_1,y_1)$ y $(x_2,y_2)$:

$$
m=\\frac{y_2-y_1}{x_2-x_1}.
$$

Una pendiente positiva indica crecimiento; una negativa, descenso. Rectas paralelas tienen la misma pendiente. En preguntas de contexto, la pendiente puede representar coste por unidad, velocidad o tasa de cambio.

## Ejemplo lineal

Una tarifa cuesta £5 fijos más £2 por hora:

$$
C=2h+5.
$$

El 5 es el coste inicial; el 2 indica £2 por cada hora. Para 4 horas, $C=13$. Si la pregunta pide cuándo cuesta £21:

$$
2h+5=21\\Rightarrow h=8.
$$

La gráfica, la ecuación y la historia cuentan lo mismo.

## Cuadráticas: tres formas, tres ventajas

La forma desarrollada $ax^2+bx+c$ muestra el corte con $y$. La factorizada $a(x-r_1)(x-r_2)$ muestra las raíces. La forma de vértice $a(x-p)^2+q$ muestra el vértice y las transformaciones.

Para:

$$
y=x^2-5x+6=(x-2)(x-3),
$$

las raíces son 2 y 3. El eje de simetría está en $x=2.5$. No necesitas una tabla enorme para hacer un boceto razonado.

## Intersecciones

El punto donde dos gráficas se cruzan satisface ambas ecuaciones. Puedes resolver el sistema algebraicamente o estimar desde el dibujo si se permite. Comprueba sustituyendo la solución en las dos relaciones.

## Transformaciones

- $y=f(x)+a$: desplazamiento vertical.
- $y=f(x-a)$: desplazamiento horizontal hacia la derecha.
- $y=af(x)$: escala vertical.
- $y=f(ax)$: escala horizontal inversa.

El signo dentro del argumento suele causar errores. Comprueba un punto conocido de la gráfica original en lugar de confiar solo en memoria.

## Desigualdades y regiones

Resolver una desigualdad produce un intervalo, no solo un número. Si multiplicas o divides por una cantidad negativa, invierte el sentido. En una gráfica bidimensional, prueba un punto para decidir qué semiplano sombrear.

## Errores frecuentes

- Sumar términos no semejantes.
- Distribuir un signo negativo solo al primer término.
- Leer mal la escala de un eje.
- Confundir raíz con intercepto en $y$.
- Aplicar un desplazamiento horizontal en dirección contraria.
- Aceptar una raíz que no encaja en el contexto.

## Práctica que conecta

Toma una relación lineal y exprésala como historia, ecuación, tabla y gráfica. Repite con una cuadrática. Después resuelve una pregunta donde dos modelos se intersecten. Esa transferencia prepara mejor que una página de expansiones idénticas.

El campus virtual de Método Nebula desarrolla números, álgebra y gráficas, geometría analítica y funciones con teoría, ejemplos, práctica y preguntas de examen. Si quieres convertir errores dispersos en una ruta de nivel básico o avanzado, utiliza el botón de contacto.
`;export{a as default};
