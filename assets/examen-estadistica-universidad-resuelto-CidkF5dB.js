const a=`---
title: "Examen de Estadística de universidad resuelto paso a paso"
seoTitle: "Examen de Estadística universitaria resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Estadística universitaria resuelto: descriptiva, Bayes, binomial y Poisson, normal, intervalos de confianza, contrastes y regresión."
tag: "Universidad"
category: "Estadística"
relatedService: "/clases-particulares/estadistica-universidad/"
relatedPosts: "que-prueba-estadistica-utilizar-guia-test-correcto,p-valor-intervalo-confianza-tamano-efecto-ejemplo,probabilidad-condicionada-bayes-problemas-resueltos"
image: "/favicon.svg"
---

El examen de Estadística de primer curso casi nunca pide cálculos difíciles. Pide decidir: qué distribución modela este experimento, qué fórmula de intervalo corresponde a estos datos, qué hipótesis nula se contrasta aquí. Quien entiende el enunciado acaba sobrado; quien solo se ha aprendido las fórmulas se queda bloqueado en el primer apartado.

> **Respuesta directa.** Los dos apartados que más puntos reparten son el intervalo de confianza y el contraste de hipótesis, y están conectados: si el valor que propone la hipótesis nula cae fuera del intervalo de confianza, el contraste bilateral lo rechaza al mismo nivel. Comprobar esa coherencia al final del examen detecta la mayoría de los errores de signo.

## Cómo usar este modelo

Hazlo en dos horas, con calculadora y tablas de la normal. Escribe siempre qué distribución estás usando y por qué: en Estadística el planteamiento es el ejercicio, y las operaciones son la parte menor.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Dados los datos $4, 6, 6, 8, 10, 12, 12, 14$, calcula la media, la mediana, la cuasidesviación típica muestral y el coeficiente de variación. Interpreta este último.

**Ejercicio 2 (1,5 puntos).** Una fábrica produce piezas en tres máquinas: $A$ fabrica el 50 %, $B$ el 30 % y $C$ el 20 %. El porcentaje de piezas defectuosas es del 2 %, 3 % y 5 % respectivamente. Se toma una pieza al azar.

$$a)\\ \\text{Probabilidad de que sea defectuosa.}\\qquad b)\\ \\text{Si es defectuosa, probabilidad de que venga de } A.$$

**Ejercicio 3 (1,5 puntos).** En un proceso, la probabilidad de que una pieza sea defectuosa es $0{,}2$. Se toman 10 piezas de forma independiente.

$$a)\\ P(X=2)\\qquad b)\\ P(X\\ge1)\\qquad c)\\ E[X]\\ \\text{y}\\ \\mathrm{Var}(X)$$

Por otro lado, el número de llamadas que recibe una centralita en un minuto sigue una Poisson de media 3. Calcula $P(Y=0)$ y $P(Y\\le1)$.

**Ejercicio 4 (1,5 puntos).** La altura de una población sigue una $N(170, 8)$ en centímetros. Calcula la probabilidad de superar 180 cm, la probabilidad de estar entre 162 y 178 cm, y el percentil 90.

**Ejercicio 5 (1,5 puntos).** En una muestra de $n=36$ individuos se obtiene $\\bar{x}=52$ y $s=6$. Construye un intervalo de confianza al 95 % para la media poblacional.

**Ejercicio 6 (1,5 puntos).** Con los datos del ejercicio anterior, contrasta al 5 % la hipótesis $H_0:\\mu=50$ frente a $H_1:\\mu\\neq50$. Calcula el $p$-valor e interpreta el resultado.

**Ejercicio 7 (1 punto).** En una muestra de $n=10$ pares de datos se obtiene $\\sum x=50$, $\\sum y=100$, $\\sum xy=600$, $\\sum x^2=300$ y $\\sum y^2=1300$. Halla la recta de regresión de $y$ sobre $x$ y el coeficiente de correlación.

---

## Soluciones paso a paso

### Ejercicio 1

La suma de los ocho datos es 72, luego:

$$\\bar{x}=\\frac{72}{8}=\\mathbf{9}.$$

Los datos ya están ordenados y son ocho, así que la **mediana** es la media del cuarto y el quinto valor:

$$\\mathrm{Me}=\\frac{8+10}{2}=\\mathbf{9}.$$

Para la cuasivarianza sumamos los cuadrados de las desviaciones: $25+9+9+1+1+9+9+25=88$.

$$s^2=\\frac{88}{7}\\approx12{,}571\\ \\Rightarrow\\ s\\approx\\mathbf{3{,}546}.$$

$$CV=\\frac{s}{\\bar{x}}=\\frac{3{,}546}{9}\\approx\\mathbf{0{,}394}=39{,}4\\ \\%.$$

**Interpretación:** la dispersión equivale al 39 % de la media. El coeficiente de variación no tiene unidades, y por eso sirve para comparar la dispersión de dos variables medidas en escalas distintas, cosa que la desviación típica no permite.

> Divide entre $n-1$ cuando trabajas con una muestra y entre $n$ solo si los datos son toda la población. Es el error silencioso más común del bloque descriptivo.

### Ejercicio 2

**a)** Por el teorema de la probabilidad total:

$$P(D)=0{,}5\\cdot0{,}02+0{,}3\\cdot0{,}03+0{,}2\\cdot0{,}05=0{,}010+0{,}009+0{,}010=\\mathbf{0{,}029}.$$

**b)** Por el teorema de Bayes:

$$P(A\\mid D)=\\frac{P(D\\mid A)\\,P(A)}{P(D)}=\\frac{0{,}010}{0{,}029}=\\frac{10}{29}\\approx\\mathbf{0{,}345}.$$

Obsérvese que $C$ también aporta $0{,}010$ al total: aunque fabrica mucho menos, su tasa de defectos es más del doble.

> El árbol de probabilidades resuelve este ejercicio sin recordar ninguna fórmula: la probabilidad total es la suma de las ramas y Bayes es una rama dividida entre esa suma.

### Ejercicio 3

**Binomial $B(10;0{,}2)$.**

$$P(X=2)=\\binom{10}{2}(0{,}2)^2(0{,}8)^8=45\\cdot0{,}04\\cdot0{,}16777\\approx\\mathbf{0{,}302}.$$

$$P(X\\ge1)=1-P(X=0)=1-(0{,}8)^{10}=1-0{,}1074\\approx\\mathbf{0{,}893}.$$

$$E[X]=np=\\mathbf{2},\\qquad \\mathrm{Var}(X)=np(1-p)=\\mathbf{1{,}6}.$$

**Poisson con $\\lambda=3$.**

$$P(Y=0)=e^{-3}\\approx\\mathbf{0{,}0498},\\qquad P(Y\\le1)=e^{-3}(1+3)=4e^{-3}\\approx\\mathbf{0{,}199}.$$

> «Al menos uno» se calcula siempre por el suceso contrario. Sumar los diez casos favorables da el mismo número y tarda diez veces más.

### Ejercicio 4

Tipificamos con $Z=\\dfrac{X-170}{8}$.

$$P(X>180)=P\\!\\left(Z>\\tfrac{10}{8}\\right)=P(Z>1{,}25)=1-0{,}8944=\\mathbf{0{,}1056}.$$

$$P(162<X<178)=P(-1<Z<1)=0{,}8413-0{,}1587=\\mathbf{0{,}6826}.$$

Para el **percentil 90** buscamos $z$ tal que $\\Phi(z)=0{,}90$, que es $z\\approx1{,}2816$:

$$x=170+1{,}2816\\cdot8\\approx\\mathbf{180{,}25\\ \\text{cm}}.$$

### Ejercicio 5

Con $n=36$ la muestra es suficientemente grande para usar la normal. El error estándar es:

$$\\mathrm{EE}=\\frac{s}{\\sqrt n}=\\frac{6}{6}=1.$$

$$IC_{95\\%}=\\bar{x}\\pm z_{0{,}975}\\cdot \\mathrm{EE}=52\\pm1{,}96\\cdot1=\\mathbf{(50{,}04;\\ 53{,}96)}.$$

**Interpretación correcta:** si repitiésemos el muestreo muchas veces, el 95 % de los intervalos construidos así contendría la media poblacional. No es que haya un 95 % de probabilidad de que la media esté en *este* intervalo concreto.

### Ejercicio 6

Estadístico de contraste bajo $H_0$:

$$z=\\frac{\\bar{x}-\\mu_0}{s/\\sqrt n}=\\frac{52-50}{1}=\\mathbf{2}.$$

Al ser bilateral con $\\alpha=0{,}05$, la región crítica es $|z|>1{,}96$. Como $2>1{,}96$, **se rechaza $H_0$**.

$$p=2\\left(1-\\Phi(2)\\right)=2(1-0{,}9772)=\\mathbf{0{,}0455}.$$

Como $p<0{,}05$, la conclusión coincide. Obsérvese además que $50$ queda fuera del intervalo del ejercicio anterior: intervalo y contraste bilateral al mismo nivel siempre dan la misma respuesta.

**Redacción que puntúa:** «Con un nivel de significación del 5 %, hay evidencia suficiente para rechazar que la media poblacional sea 50.» No vale escribir que se ha demostrado que la media es 52.

### Ejercicio 7

$$\\bar{x}=5,\\qquad \\bar{y}=10.$$

$$S_{xy}=\\sum xy-n\\bar{x}\\bar{y}=600-500=100,$$
$$S_{xx}=\\sum x^2-n\\bar{x}^2=300-250=50,$$
$$S_{yy}=\\sum y^2-n\\bar{y}^2=1300-1000=300.$$

**Recta de regresión:**

$$b=\\frac{S_{xy}}{S_{xx}}=\\frac{100}{50}=2,\\qquad a=\\bar{y}-b\\bar{x}=10-10=0\\ \\Rightarrow\\ \\mathbf{\\hat{y}=2x}.$$

**Coeficiente de correlación:**

$$r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}=\\frac{100}{\\sqrt{15\\,000}}\\approx\\mathbf{0{,}816}.$$

Como $r^2\\approx0{,}667$, la recta explica aproximadamente el 67 % de la variabilidad de $y$.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Descriptiva y coeficiente de variación | 1,5 |
| 2 | Probabilidad total y Bayes | 1,5 |
| 3 | Binomial y Poisson | 1,5 |
| 4 | Distribución normal | 1,5 |
| 5 | Intervalo de confianza para la media | 1,5 |
| 6 | Contraste de hipótesis y $p$-valor | 1,5 |
| 7 | Regresión y correlación | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 2.** Repasa [probabilidad condicionada y Bayes](/blog/probabilidad-condicionada-bayes-problemas-resueltos/) dibujando siempre el árbol antes de aplicar la fórmula.
- **Ejercicios 5 y 6.** Vuelve a [p-valor, intervalo de confianza y tamaño del efecto](/blog/p-valor-intervalo-confianza-tamano-efecto-ejemplo/): la interpretación es lo que más se corrige.
- **Si el bloqueo fue elegir la herramienta**, repasa [qué prueba estadística utilizar](/blog/que-prueba-estadistica-utilizar-guia-test-correcto/) y [errores comunes en inferencia](/blog/errores-comunes-inferencia-estadistica/).
- **Ejercicio 7.** Repasa [regresión lineal y ANOVA: cuándo usar cada una](/blog/regresion-lineal-anova-cuando-utilizar-interpretar-resultados/).

## Siguiente paso

Si los fallos están en los ejercicios 5 y 6, el problema no es el cálculo: es la interpretación, que es justo lo que más puntúa en esta asignatura y lo que menos se practica. En [clases particulares de Estadística universitaria](/clases-particulares/estadistica-universidad/) se parte de un examen corregido como este para decidir qué cerrar antes de la convocatoria.
`;export{a as default};
