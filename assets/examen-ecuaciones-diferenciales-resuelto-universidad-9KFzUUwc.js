const e=`---
title: "Examen de Ecuaciones Diferenciales resuelto paso a paso"
seoTitle: "Examen de Ecuaciones Diferenciales resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Ecuaciones Diferenciales resuelto: separables, lineales, exactas, coeficientes indeterminados, resonancia, Laplace y un modelo aplicado."
tag: "Universidad"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/ecuaciones-diferenciales-universidad/"
relatedPosts: "ecuaciones-diferenciales-identificar-metodo-correcto,transformada-laplace-edo-condiciones-iniciales-ingenieria,oscilador-armonico-amortiguado-ecuaciones-diferenciales-ingenieria"
image: "/favicon.svg"
---

En Ecuaciones Diferenciales el examen rara vez dice de qué tipo es cada ecuación. Esa es toda la dificultad: quien sabe clasificar en treinta segundos resuelve el examen entero, y quien no, prueba métodos al azar hasta que se acaba el tiempo. Este modelo está pensado precisamente para entrenar esa decisión.

> **Respuesta directa.** El orden de comprobación que resuelve el 90 % de las ecuaciones de primer orden es siempre el mismo: primero mira si puedes separar las variables; si no, comprueba si es lineal en $y$; si tampoco, verifica si es exacta. Solo si fallan las tres conviene pensar en cambios de variable o factores integrantes.

## Cómo usar este modelo

Hazlo en dos horas. Antes de resolver nada, dedica cinco minutos a escribir al lado de cada enunciado de qué tipo es la ecuación. Esa clasificación inicial vale más que cualquier otra cosa que hagas en el examen.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Resuelve el problema de valor inicial:

$$y'=\\frac{xy}{1+x^2},\\qquad y(0)=2.$$

**Ejercicio 2 (1,5 puntos).** Resuelve, para $x>0$:

$$y'+\\frac{2}{x}\\,y=x^3,\\qquad y(1)=1.$$

**Ejercicio 3 (1,5 puntos).** Comprueba que la ecuación siguiente es exacta y resuélvela:

$$(2xy+3)\\,dx+(x^2-1)\\,dy=0.$$

**Ejercicio 4 (1,5 puntos).** Halla la solución general de:

$$y''-3y'+2y=e^{3x}.$$

**Ejercicio 5 (1,5 puntos).** Halla la solución general de:

$$y''+4y=\\sin(2x).$$

**Ejercicio 6 (1,5 puntos).** Resuelve mediante transformada de Laplace:

$$y''+4y'+3y=0,\\qquad y(0)=1,\\ y'(0)=1.$$

**Ejercicio 7 (1 punto).** Un cuerpo a 100 °C se deja en una habitación a 20 °C y al cabo de 10 minutos está a 60 °C. Según la ley de enfriamiento de Newton, ¿cuánto tarda en llegar a 30 °C?

---

## Soluciones paso a paso

### Ejercicio 1

**Clasificación: variables separables.** Separamos y escribimos cada variable en un miembro:

$$\\frac{dy}{y}=\\frac{x}{1+x^2}\\,dx.$$

Integrando ambos lados (en el segundo, el numerador es la mitad de la derivada del denominador):

$$\\ln|y|=\\tfrac12\\ln(1+x^2)+C\\ \\Rightarrow\\ y=K\\sqrt{1+x^2}.$$

Con la condición inicial $y(0)=2$: $2=K\\cdot1$, luego $K=2$.

$$y=\\mathbf{2\\sqrt{1+x^2}}.$$

**Comprobación:** $y'=\\dfrac{2x}{\\sqrt{1+x^2}}$ y $\\dfrac{xy}{1+x^2}=\\dfrac{2x\\sqrt{1+x^2}}{1+x^2}=\\dfrac{2x}{\\sqrt{1+x^2}}$. Coinciden.

### Ejercicio 2

**Clasificación: lineal de primer orden**, en la forma $y'+P(x)y=Q(x)$ con $P=\\tfrac2x$ y $Q=x^3$.

Factor integrante:

$$\\mu(x)=e^{\\int \\frac2x\\,dx}=e^{2\\ln x}=x^2.$$

Multiplicando toda la ecuación por $\\mu$, el miembro izquierdo se convierte en una derivada de un producto:

$$\\left(x^2y\\right)'=x^2\\cdot x^3=x^5\\ \\Rightarrow\\ x^2y=\\frac{x^6}{6}+C.$$

$$y=\\frac{x^4}{6}+\\frac{C}{x^2}.$$

Con $y(1)=1$: $\\tfrac16+C=1$, luego $C=\\tfrac56$.

$$y=\\mathbf{\\frac{x^4}{6}+\\frac{5}{6x^2}}.$$

> El sentido entero del factor integrante es que el miembro izquierdo se convierta en $(\\mu y)'$. Si al multiplicar no aparece esa derivada, el factor integrante está mal calculado y conviene parar ahí.

### Ejercicio 3

Con $M=2xy+3$ y $N=x^2-1$:

$$\\frac{\\partial M}{\\partial y}=2x,\\qquad \\frac{\\partial N}{\\partial x}=2x.$$

Coinciden, así que la ecuación **es exacta** y existe una función potencial $F(x,y)$ con $F_x=M$ y $F_y=N$.

$$F=\\int (2xy+3)\\,dx = x^2y+3x+g(y).$$

Derivando respecto de $y$ e igualando a $N$:

$$F_y=x^2+g'(y)=x^2-1\\ \\Rightarrow\\ g'(y)=-1\\ \\Rightarrow\\ g(y)=-y.$$

La solución implícita es:

$$\\mathbf{x^2y+3x-y=C}.$$

### Ejercicio 4

**Ecuación homogénea.** La ecuación característica es $r^2-3r+2=0$, con raíces $r=1$ y $r=2$:

$$y_h=C_1e^{x}+C_2e^{2x}.$$

**Solución particular.** El término independiente es $e^{3x}$ y $3$ **no** es raíz de la característica, así que probamos $y_p=Ae^{3x}$:

$$9A-9A+2A=1\\ \\Rightarrow\\ A=\\tfrac12.$$

$$y=\\mathbf{C_1e^{x}+C_2e^{2x}+\\tfrac12 e^{3x}}.$$

> Antes de proponer la particular, siempre: ¿el exponente del término independiente coincide con alguna raíz de la característica? Si coincide, hay que multiplicar por $x$. Saltarse esa comprobación es el error que más ejercicios enteros cuesta.

### Ejercicio 5

**Homogénea.** $r^2+4=0$ da $r=\\pm2i$, luego:

$$y_h=C_1\\cos 2x+C_2\\sin 2x.$$

**Particular.** Aquí $\\sin 2x$ **sí** aparece en la homogénea: estamos en el caso de resonancia y hay que multiplicar por $x$. Probamos $y_p=x\\,(A\\cos 2x+B\\sin 2x)$. Derivando dos veces y sustituyendo, todos los términos con $x$ se cancelan y queda:

$$y_p''+4y_p=-4A\\sin 2x+4B\\cos 2x.$$

Igualando a $\\sin 2x$: $-4A=1$ y $4B=0$, es decir $A=-\\tfrac14$ y $B=0$.

$$y=\\mathbf{C_1\\cos 2x+C_2\\sin 2x-\\frac{x}{4}\\cos 2x}.$$

El término $-\\tfrac{x}{4}\\cos 2x$ crece sin límite: es exactamente la resonancia, y en un problema físico significa que el sistema se rompe.

### Ejercicio 6

Aplicamos la transformada a los dos miembros, usando $\\mathcal{L}\\{y''\\}=s^2Y-sy(0)-y'(0)$ y $\\mathcal{L}\\{y'\\}=sY-y(0)$:

$$\\left(s^2Y-s-1\\right)+4\\left(sY-1\\right)+3Y=0.$$

$$\\left(s^2+4s+3\\right)Y=s+5\\ \\Rightarrow\\ Y=\\frac{s+5}{(s+1)(s+3)}.$$

Descomponiendo en fracciones simples:

$$Y=\\frac{2}{s+1}-\\frac{1}{s+3}.$$

Antitransformando:

$$y(t)=\\mathbf{2e^{-t}-e^{-3t}}.$$

**Comprobación:** $y(0)=2-1=1$ y $y'(0)=-2+3=1$. Las dos condiciones iniciales se cumplen.

> Lo difícil de Laplace casi nunca es transformar: es volver. Las fracciones simples son el verdadero contenido del ejercicio, y conviene practicarlas aparte.

### Ejercicio 7

La ley de enfriamiento de Newton da $T'=-k\\,(T-20)$, una ecuación separable cuya solución es:

$$T(t)=20+80\\,e^{-kt},$$

donde el $80$ sale de la condición inicial $T(0)=100$.

Con $T(10)=60$:

$$80e^{-10k}=40\\ \\Rightarrow\\ e^{-10k}=\\tfrac12\\ \\Rightarrow\\ k=\\frac{\\ln 2}{10}.$$

Para $T=30$:

$$80e^{-kt}=10\\ \\Rightarrow\\ e^{-kt}=\\tfrac18\\ \\Rightarrow\\ kt=\\ln 8=3\\ln 2.$$

$$t=\\frac{3\\ln 2}{\\ln 2/10}=\\mathbf{30\\ \\text{minutos}}.$$

Tiene sentido: cada 10 minutos la diferencia con la temperatura ambiente se reduce a la mitad, y pasar de 80 a 10 grados de diferencia son tres reducciones.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Variables separables con condición inicial | 1,5 |
| 2 | Lineal de primer orden y factor integrante | 1,5 |
| 3 | Ecuación exacta | 1,5 |
| 4 | Coeficientes indeterminados | 1,5 |
| 5 | Resonancia | 1,5 |
| 6 | Transformada de Laplace | 1,5 |
| 7 | Modelo de enfriamiento | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicios 1, 2 y 3.** Si el fallo fue de clasificación y no de cálculo, repasa [cómo identificar el método correcto](/blog/ecuaciones-diferenciales-identificar-metodo-correcto/) y haz veinte ecuaciones diciendo solo de qué tipo son, sin resolverlas.
- **Ejercicios 4 y 5.** El problema casi siempre es no comprobar si el término independiente está en la homogénea. Escribe esa comprobación como paso fijo.
- **Ejercicio 6.** Repasa [la transformada de Laplace con condiciones iniciales](/blog/transformada-laplace-edo-condiciones-iniciales-ingenieria/) y practica fracciones parciales por separado.
- **Ejercicio 7.** Vuelve a [el oscilador amortiguado y los modelos con ecuaciones diferenciales](/blog/oscilador-armonico-amortiguado-ecuaciones-diferenciales-ingenieria/).

## Siguiente paso

Si los errores están repartidos pero siempre aparecen después de elegir el método, el bloque a cerrar no es el cálculo: es la clasificación. En [clases particulares de Ecuaciones Diferenciales](/clases-particulares/ecuaciones-diferenciales-universidad/) se empieza con una prueba de clasificación como la de este modelo para decidir qué trabajar antes del parcial.
`;export{e as default};
