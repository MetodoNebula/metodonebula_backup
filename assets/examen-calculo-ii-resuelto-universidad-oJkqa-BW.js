const e=`---
title: "Examen de Cálculo II resuelto: modelo de varias variables"
seoTitle: "Examen de Cálculo II resuelto paso a paso"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Cálculo II resuelto: derivadas parciales, extremos, multiplicadores de Lagrange, integrales dobles, cambio de orden y teorema de Green."
tag: "Universidad"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/calculo-universitario/"
relatedPosts: "derivadas-parciales-gradiente-ejercicios,integrales-dobles-ejercicios-resueltos,multiplicadores-lagrange-extremos-restricciones-ejercicios"
image: "/favicon.svg"
---

Cálculo II es la asignatura donde mucha gente descubre que aprobó Cálculo I por mecánica. Mientras hubo una sola variable, bastaba con reconocer la técnica; en varias variables hay que decidir qué objeto se está calculando antes de calcular nada. Este modelo cubre los seis bloques que entran en casi todos los exámenes de la asignatura.

> **Respuesta directa.** Los dos apartados que más suspenden Cálculo II son los extremos con restricción y el cambio de orden de integración. No por dificultad de cálculo, sino porque ambos exigen dibujar el recinto o escribir la condición antes de operar. Si entras a calcular sin haber dibujado, el ejercicio ya está perdido.

## Cómo usar este modelo

Hazlo en dos horas, sin apuntes y sin software. Escribe el desarrollo completo: en un examen universitario el planteamiento suele llevarse el grueso de cada apartado, y un resultado correcto sin justificación puntúa mucho menos de lo que parece.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Dada $f(x,y)=x^2y-y^3+3x$, calcula las derivadas parciales de primer orden, el gradiente en el punto $(1,2)$ y la derivada direccional en ese punto según el vector unitario $\\vec{u}=\\left(\\tfrac35,\\tfrac45\\right)$.

**Ejercicio 2 (1,5 puntos).** Halla y clasifica los extremos relativos de $f(x,y)=x^3+y^3-3xy$.

**Ejercicio 3 (1,5 puntos).** Usando multiplicadores de Lagrange, calcula los valores máximo y mínimo de $f(x,y)=xy$ sobre la circunferencia $x^2+y^2=8$.

**Ejercicio 4 (1,5 puntos).** Calcula, pasando a coordenadas polares:

$$\\iint_D (x^2+y^2)\\,dA,\\qquad D=\\{(x,y): x^2+y^2\\le 4,\\ x\\ge0,\\ y\\ge0\\}.$$

**Ejercicio 5 (1,5 puntos).** Cambia el orden de integración y calcula:

$$\\int_0^1\\!\\!\\int_x^1 e^{y^2}\\,dy\\,dx.$$

**Ejercicio 6 (1,5 puntos).** Aplicando el teorema de Green, calcula

$$\\oint_C \\left(y^2\\,dx + x^2\\,dy\\right)$$

donde $C$ es el borde del cuadrado $[0,1]\\times[0,1]$ recorrido en sentido positivo.

**Ejercicio 7 (1 punto).** Halla la ecuación del plano tangente a la superficie $z=x^2+y^2$ en el punto $(1,2,5)$ y las ecuaciones de la recta normal en ese punto.

---

## Soluciones paso a paso

### Ejercicio 1

Derivando respecto de cada variable y tratando la otra como constante:

$$f_x = 2xy+3,\\qquad f_y = x^2-3y^2.$$

En el punto $(1,2)$:

$$f_x(1,2)=2\\cdot1\\cdot2+3=7,\\qquad f_y(1,2)=1-3\\cdot4=-11.$$

$$\\nabla f(1,2)=\\mathbf{(7,-11)}.$$

La derivada direccional es el producto escalar del gradiente por el vector unitario:

$$D_{\\vec u}f(1,2)=(7,-11)\\cdot\\left(\\tfrac35,\\tfrac45\\right)=\\frac{21-44}{5}=\\mathbf{-\\frac{23}{5}}=-4{,}6.$$

> El vector tiene que ser unitario. Si el enunciado da una dirección sin normalizar, normalizarla es parte del ejercicio y olvidarlo cuesta el apartado entero.

### Ejercicio 2

Puntos críticos: anulamos las dos parciales.

$$f_x=3x^2-3y=0\\ \\Rightarrow\\ y=x^2,\\qquad f_y=3y^2-3x=0\\ \\Rightarrow\\ x=y^2.$$

Sustituyendo: $x=(x^2)^2=x^4$, es decir $x^4-x=x(x^3-1)=0$, luego $x=0$ o $x=1$. Los puntos críticos son $(0,0)$ y $(1,1)$.

Segundas derivadas y hessiano:

$$f_{xx}=6x,\\quad f_{yy}=6y,\\quad f_{xy}=-3,\\qquad H=f_{xx}f_{yy}-f_{xy}^2=36xy-9.$$

- En $(0,0)$: $H=-9<0$ → **punto de silla**.
- En $(1,1)$: $H=27>0$ y $f_{xx}=6>0$ → **mínimo relativo**, con $f(1,1)=-1$.

> Cuando $H>0$ hay extremo y el signo de $f_{xx}$ dice cuál; cuando $H<0$ es silla; cuando $H=0$ el criterio no decide y hay que estudiarlo aparte. Escribir esas tres líneas antes de sustituir evita la mayoría de los errores de clasificación.

### Ejercicio 3

Planteamos $\\nabla f=\\lambda\\nabla g$ con $g(x,y)=x^2+y^2-8$:

$$(y,x)=\\lambda(2x,2y)\\ \\Rightarrow\\ y=2\\lambda x,\\quad x=2\\lambda y.$$

Sustituyendo la segunda en la primera: $y=4\\lambda^2 y$, es decir $y(1-4\\lambda^2)=0$.

Si $y=0$, entonces $x=0$, que no cumple la restricción. Luego $\\lambda=\\pm\\tfrac12$.

- $\\lambda=\\tfrac12$ → $y=x$, y con $x^2+y^2=8$ queda $x=\\pm2$: puntos $(2,2)$ y $(-2,-2)$, con $f=4$.
- $\\lambda=-\\tfrac12$ → $y=-x$: puntos $(2,-2)$ y $(-2,2)$, con $f=-4$.

El máximo es $\\mathbf{4}$ y el mínimo $\\mathbf{-4}$.

### Ejercicio 4

En polares, $x^2+y^2=r^2$ y el elemento de área es $dA=r\\,dr\\,d\\theta$. El recinto es el cuarto de disco de radio 2 en el primer cuadrante: $0\\le r\\le 2$, $0\\le\\theta\\le\\tfrac{\\pi}{2}$.

$$\\int_0^{\\pi/2}\\!\\!\\int_0^2 r^2\\cdot r\\,dr\\,d\\theta=\\int_0^{\\pi/2}\\left[\\frac{r^4}{4}\\right]_0^2 d\\theta=\\int_0^{\\pi/2} 4\\,d\\theta=\\mathbf{2\\pi}.$$

> El factor $r$ del jacobiano es el error más repetido de todo el bloque de integrales múltiples. Escribirlo al mismo tiempo que se cambia el integrando, y no después, lo resuelve.

### Ejercicio 5

La función $e^{y^2}$ no tiene primitiva elemental respecto de $y$, así que el ejercicio **obliga** a cambiar el orden. Dibujamos el recinto: $0\\le x\\le 1$ y $x\\le y\\le 1$, es decir, el triángulo bajo la recta $y=x$ y sobre ella hasta $y=1$.

Leído por franjas horizontales: $0\\le y\\le 1$ y $0\\le x\\le y$.

$$\\int_0^1\\!\\!\\int_0^y e^{y^2}\\,dx\\,dy=\\int_0^1 y\\,e^{y^2}\\,dy.$$

Con el cambio $t=y^2$, $dt=2y\\,dy$:

$$\\frac12\\int_0^1 e^t\\,dt=\\frac{e-1}{2}\\approx\\mathbf{0{,}859}.$$

> Si aparece $e^{y^2}$, $\\sin(y^2)$ o $\\tfrac{\\sin y}{y}$ dentro de una integral doble, el enunciado está pidiendo el cambio de orden. Es una señal, no una casualidad.

### Ejercicio 6

Con $P=y^2$ y $Q=x^2$, el teorema de Green transforma la integral de línea en una doble sobre el recinto encerrado:

$$\\oint_C P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA=\\iint_D (2x-2y)\\,dA.$$

$$\\int_0^1\\!\\!\\int_0^1 (2x-2y)\\,dx\\,dy=\\int_0^1\\left[x^2-2yx\\right]_0^1 dy=\\int_0^1 (1-2y)\\,dy=\\left[y-y^2\\right]_0^1=\\mathbf{0}.$$

El resultado es cero por la simetría del recinto respecto de la diagonal, no por un error de cálculo.

### Ejercicio 7

Para $z=f(x,y)=x^2+y^2$:

$$f_x=2x\\ \\Rightarrow\\ f_x(1,2)=2,\\qquad f_y=2y\\ \\Rightarrow\\ f_y(1,2)=4.$$

Plano tangente:

$$z-5=2(x-1)+4(y-2)\\ \\Rightarrow\\ \\mathbf{z=2x+4y-5}.$$

El vector normal es $(f_x,f_y,-1)=(2,4,-1)$, así que la recta normal es:

$$(x,y,z)=(1,2,5)+t\\,(2,4,-1).$$

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Parciales, gradiente y derivada direccional | 1,5 |
| 2 | Extremos relativos y criterio del hessiano | 1,5 |
| 3 | Multiplicadores de Lagrange | 1,5 |
| 4 | Integral doble en polares | 1,5 |
| 5 | Cambio de orden de integración | 1,5 |
| 6 | Teorema de Green | 1,5 |
| 7 | Plano tangente y recta normal | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Vuelve a [derivadas parciales y gradiente](/blog/derivadas-parciales-gradiente-ejercicios/) y asegúrate de normalizar siempre la dirección.
- **Ejercicio 2.** Si el problema es clasificar, escribe el criterio del hessiano completo antes de sustituir números.
- **Ejercicio 3.** Repasa [multiplicadores de Lagrange](/blog/multiplicadores-lagrange-extremos-restricciones-ejercicios/): el sistema casi siempre se resuelve factorizando, no despejando.
- **Ejercicios 4 y 5.** Repasa [integrales dobles](/blog/integrales-dobles-ejercicios-resueltos/) y [el cambio de variables con jacobiano](/blog/cambio-variables-jacobiano-integrales-dobles/). Dibuja el recinto siempre, aunque parezca obvio.
- **Ejercicio 6.** Si el teorema de Green te resulta ajeno, vuelve a [integrales de línea y teorema de Green](/blog/integrales-linea-teorema-green-ingenieria-ejercicios/).

## Siguiente paso

Si los fallos se concentran en los ejercicios 4, 5 y 6, el bloque a cerrar es integración múltiple, y conviene hacerlo antes del parcial porque es el que más puntos reparte en la segunda mitad del curso. En [clases particulares de Cálculo universitario](/clases-particulares/calculo-universitario/) se parte de un modelo corregido como este para decidir qué trabajar primero.
`;export{e as default};
