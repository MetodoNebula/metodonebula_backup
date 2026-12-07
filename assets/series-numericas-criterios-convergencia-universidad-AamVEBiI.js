const e=`---
title: Series numéricas y criterios de convergencia: guía para Cálculo y Análisis Matemático
date: 2026-11-24
updated: 2026-12-06
description: Decide la convergencia de series numéricas en Cálculo universitario: tabla de criterios, comparación, cociente, raíz, integral, alternadas y 8 ejemplos resueltos.
tag: Series numéricas
category: Matemáticas universitarias
relatedService: /clases-particulares/calculo-universitario/
relatedPosts: series-taylor-maclaurin-ejercicios-resueltos,integrales-impropias-convergencia-ejercicios,como-aprobar-calculo-i-ingenieria-seis-semanas
image: /favicon.svg
---

Las **series numéricas** suelen bloquear en Análisis Matemático porque hay muchos criterios y todos parecen aplicables. La forma más eficaz de estudiar no es memorizar una tabla: es identificar la estructura de $a_n$ y elegir una comparación que responda a esa estructura.

Una serie tiene la forma

$$
\\sum_{n=1}^{\\infty}a_n.
$$

La pregunta no es si los términos “se hacen pequeños”, sino si las sumas parciales se acercan a un límite finito. Que $a_n\\to0$ es necesario para converger, pero no suficiente: la serie armónica $\\sum 1/n$ es el contraejemplo básico.

## Un árbol de decisión para elegir criterio

Antes de escribir fórmulas, revisa estas pistas:

1. **Potencias de $n$:** compara con una p-serie, $\\sum 1/n^p$.
2. **Factoriales o exponenciales:** prueba el criterio del cociente o de la raíz.
3. **Términos positivos parecidos a una expresión conocida:** usa comparación directa o por el límite.
4. **Signos alternos:** comprueba Leibniz antes de buscar algo más complicado.
5. **Logaritmos, radicales o fracciones poco claras:** intenta estimar el comportamiento dominante para $n$ grande.

La elección tiene que escribirse en la solución. “Aplicamos el criterio del cociente” no basta: indica qué límite calculas y qué conclusión permite.

## Tabla de criterios: qué pide y qué decide cada uno

| Criterio | Cuándo se usa | Qué se calcula | Conclusión |
| --- | --- | --- | --- |
| Término general | Siempre, lo primero | $\\lim a_n$ | Si $\\neq0$, **diverge**. Si $=0$, no decide |
| p-serie | $a_n=1/n^p$ | el valor de $p$ | Converge si $p>1$ |
| Comparación directa | $0\\le a_n\\le b_n$ conocida | la desigualdad | $\\sum b_n$ converge $\\Rightarrow\\sum a_n$ converge |
| Comparación por el límite | Términos positivos parecidos | $\\lim a_n/b_n=L$ | Si $0<L<\\infty$, las dos hacen lo mismo |
| Cociente | Factoriales y exponenciales | $\\lim\\lvert a_{n+1}/a_n\\rvert$ | $<1$ converge, $>1$ diverge, $=1$ **no decide** |
| Raíz | $a_n$ con exponente $n$ | $\\lim\\sqrt[n]{\\lvert a_n\\rvert}$ | igual que el cociente |
| Integral | $a_n=f(n)$, $f$ positiva decreciente | $\\int_1^{\\infty}f$ | La serie y la integral hacen lo mismo |
| Leibniz | Signos alternos | monotonía y $\\lim a_n$ | Si decrece y tiende a 0, converge |

La columna que más puntos vale es la última: **cociente y raíz no concluyen nada cuando el límite vale 1**, y ese es el caso más frecuente de todos. Si pasa eso, hay que cambiar de criterio, no forzar la conclusión.

## Lo primero, siempre: el término general

Antes de cualquier criterio, comprueba si $a_n\\to0$. Para

$$
\\sum_{n=1}^{\\infty}\\frac{n}{n+1},
$$

se tiene $a_n\\to1\\neq0$, así que la serie **diverge** y el ejercicio está terminado en dos líneas. Empezar aquí ahorra tiempo en el examen y evita aplicar criterios a series que no lo necesitan.

Cuidado con el recíproco: que $a_n\\to0$ no demuestra nada. Es la mitad de la condición, no la condición.

## Por qué el cociente igual a 1 no decide

Toma las dos series más conocidas:

$$
\\sum\\frac{1}{n}\\quad\\text{(diverge)},\\qquad \\sum\\frac{1}{n^2}\\quad\\text{(converge)}.
$$

En las dos, el cociente $a_{n+1}/a_n$ tiende a 1. Un criterio que da el mismo límite para una serie divergente y otra convergente no puede estar decidiendo nada. Concluir «converge porque el cociente tiende a 1» es el error más penalizado del bloque.

## Ejemplo: comparación por el límite

$$
\\sum_{n=1}^{\\infty}\\frac{2n+1}{n^3+5}.
$$

Para $n$ grande el numerador se comporta como $2n$ y el denominador como $n^3$, así que el término se parece a $2/n^2$. Comparamos con $b_n=1/n^2$:

$$
\\lim_{n\\to\\infty}\\frac{a_n}{b_n}=\\lim_{n\\to\\infty}\\frac{n^2(2n+1)}{n^3+5}=2.
$$

El límite es finito y no nulo, así que ambas series tienen el mismo comportamiento. Como $\\sum1/n^2$ converge ($p=2>1$), la serie dada **converge**.

**Lo que se corrige aquí** es la elección de $b_n$: hay que justificar de dónde sale, mirando el grado dominante del numerador y del denominador. Escribir el límite sin explicar la elección deja el apartado a medias.

## Ejemplo: criterio del cociente

Estudia la serie

$$
\\sum_{n=1}^{\\infty}\\frac{3^n}{n!}.
$$

Si $a_n=3^n/n!$, entonces

$$
\\left|\\frac{a_{n+1}}{a_n}\\right|
=\\frac{3^{n+1}}{(n+1)!}\\frac{n!}{3^n}
=\\frac{3}{n+1}\\longrightarrow0.
$$

Como el límite es menor que uno, la serie converge absolutamente. El dato decisivo no es que aparezca un factorial: es mostrar que ese factorial crece más rápido que la potencia.

## Ejemplo: cociente con un límite que no es 0 ni infinito

$$
\\sum_{n=1}^{\\infty}\\frac{n!}{n^n}.
$$

$$
\\frac{a_{n+1}}{a_n}=\\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{n!}
=\\frac{n^n}{(n+1)^n}=\\frac{1}{\\left(1+\\frac1n\\right)^n}\\longrightarrow\\frac{1}{e}.
$$

Como $1/e\\approx0{,}368<1$, la serie **converge**. Es el ejemplo clásico donde el límite del cociente no es ni 0 ni $\\infty$, y hay que reconocer el límite $(1+1/n)^n\\to e$ para cerrarlo.

## Ejemplo: criterio de la raíz

$$
\\sum_{n=1}^{\\infty}\\left(\\frac{n}{2n+1}\\right)^{n}.
$$

Cuando todo el término está elevado a $n$, la raíz $n$-ésima lo simplifica de golpe:

$$
\\sqrt[n]{a_n}=\\frac{n}{2n+1}\\longrightarrow\\frac12<1,
$$

así que la serie **converge**. Intentar esto con el criterio del cociente es posible pero mucho más laborioso: la pista es el exponente $n$ que afecta a toda la expresión.

## Ejemplo: cuando solo funciona el criterio integral

$$
\\sum_{n=2}^{\\infty}\\frac{1}{n\\ln n}.
$$

Aquí $a_n\\to0$, el cociente tiende a 1 y la raíz también: ninguno de los dos criterios rápidos decide. La función $f(x)=1/(x\\ln x)$ es positiva y decreciente en $[2,\\infty)$, así que se puede aplicar el criterio integral:

$$
\\int_2^{\\infty}\\frac{dx}{x\\ln x}=\\Big[\\ln(\\ln x)\\Big]_2^{\\infty}=\\infty.
$$

La integral diverge, luego la serie **diverge**. Y lo hace muy despacio: la suma de los primeros cien mil términos es apenas 3,24, lo que explica por qué la intuición numérica engaña tanto en este bloque.

## Ejemplo: una serie alternada no siempre converge absolutamente

Para

$$
\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}{n},
$$

los términos $1/n$ disminuyen y tienden a cero, así que la serie converge por Leibniz. Sin embargo, al quitar los signos queda la serie armónica, que diverge. Por eso se dice que la convergencia es condicional, no absoluta.

En un examen, diferenciar esos dos casos suele ser más importante que escribir una definición larga.

Un segundo caso del mismo tipo:

$$
\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{\\sqrt{n}}.
$$

Los términos $1/\\sqrt{n}$ decrecen y tienden a cero, así que converge por Leibniz. Pero $\\sum1/\\sqrt{n}$ es una p-serie con $p=1/2\\le1$ y diverge, de modo que la convergencia es de nuevo **condicional**.

**El procedimiento correcto con series alternadas** tiene siempre dos partes: primero se estudia la serie de valores absolutos; si converge, se acabó, la convergencia es absoluta. Solo si diverge se recurre a Leibniz para decidir si hay convergencia condicional. Hacerlo en el orden inverso suele llevar a dejar el apartado incompleto.

## Procedimiento que conviene memorizar

1. ¿$a_n\\to0$? Si no, diverge y hemos terminado.
2. ¿Hay signos alternos? Entonces estudia primero $\\sum\\lvert a_n\\rvert$.
3. ¿Hay factoriales o exponenciales? Cociente.
4. ¿Todo el término está elevado a $n$? Raíz.
5. ¿Es un cociente de polinomios o radicales? Comparación por el límite con la p-serie del grado dominante.
6. ¿El cociente y la raíz dan 1 y aparece un logaritmo? Criterio integral.
7. Escribe la conclusión nombrando el criterio **y** el límite que lo justifica.

## Errores frecuentes al estudiar convergencia

- Concluir que una serie converge solo porque $a_n\\to0$.
- Aplicar un criterio sin comprobar sus hipótesis.
- Olvidar que el cociente o la raíz no decide nada cuando el límite vale uno.
- Confundir la convergencia de una serie con la de una sucesión.
- No justificar la comparación elegida.

Un buen entrenamiento consiste en clasificar diez series antes de resolverlas por completo. Escribe primero “p-serie”, “factorial”, “alternada” o “comparación”, y después calcula. Así conviertes la elección de criterio en una decisión rápida y razonada.

Las series se conectan con integrales impropias, desarrollos de Taylor y modelos de aproximación. Si necesitas preparar Análisis Matemático con ejercicios de tu facultad, consulta las [clases de Cálculo universitario](/clases-particulares/calculo-universitario/) o envía tu temario y fecha de examen mediante [contacto](/contacto/).
`;export{e as default};
