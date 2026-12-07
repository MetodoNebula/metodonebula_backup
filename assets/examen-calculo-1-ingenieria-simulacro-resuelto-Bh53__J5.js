const e=`---
title: "Examen de Cálculo I para Ingeniería: simulacro resuelto y criterios de corrección"
seoTitle: "Examen Cálculo I Ingeniería: simulacro resuelto y corrección"
date: 2026-10-21
updated: 2026-12-06
description: "Simulacro de examen de Cálculo I para Ingeniería resuelto: límites, derivadas, integrales, optimización, partes y criterios de corrección reales."
tag: "Cálculo"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/calculo-universitario/"
relatedPosts: "examen-fisica-i-ingenieria-resuelto,como-aprobar-calculo-i-ingenieria-seis-semanas,que-son-las-derivadas-y-para-que-se-utilizan,que-son-las-integrales-y-para-que-se-utilizan"
image: "/favicon.svg"
---

Un simulacro útil mide si eliges el método, justificas pasos y distribuyes el tiempo, no solo si recuerdas fórmulas.

> **Respuesta directa.** Divide el examen en límites, derivadas e integrales; resuelve primero los ejercicios reconocibles y reserva minutos para comprobar dominio, signos y constantes.

## Simulacro de 45 minutos

Trabaja sin apuntes durante 35 minutos y reserva los 10 últimos para revisar. El objetivo no es repetir una colección de fórmulas: cada apartado exige reconocer una estructura y justificar el paso que permite avanzar.

1. \\(\\lim_{x\\to0}\\frac{\\sin(3x)}x\\).
2. Deriva \\(y=x^2e^x\\).
3. Calcula \\(\\int 2x\\cos(x^2)\\,dx\\).
4. Estudia dónde crece \\(f(x)=x^3-3x\\).

## Soluciones explicadas

### 1. Límite trigonométrico

\\[
\\lim_{x\\to0}\\frac{\\sin(3x)}x
=3\\lim_{x\\to0}\\frac{\\sin(3x)}{3x}=3.
\\]

El paso importante es introducir el factor 3 para obtener el límite notable. Escribir directamente que el límite vale 1 confunde \\(\\sin(3x)/x\\) con \\(\\sin(3x)/(3x)\\).

### 2. Derivada de un producto

\\[
y=x^2e^x,\\qquad y'=2xe^x+x^2e^x=e^x(x^2+2x).
\\]

Factorizar \\(e^x\\) no es obligatorio, pero deja la expresión preparada para estudiar signos o extremos después.

### 3. Integral con cambio de variable

\\[
\\int 2x\\cos(x^2)\\,dx.
\\]

Tomamos \\(u=x^2\\), por lo que \\(du=2x\\,dx\\). Entonces:

\\[
\\int \\cos(u)\\,du=\\sin(u)+C=\\sin(x^2)+C.
\\]

La comprobación rápida es derivar \\(\\sin(x^2)\\): recupera exactamente \\(2x\\cos(x^2)\\).

### 4. Crecimiento de una función

\\[
f(x)=x^3-3x,\\qquad f'(x)=3x^2-3=3(x-1)(x+1).
\\]

Los puntos críticos son \\(x=-1\\) y \\(x=1\\). El signo de \\(f'\\) es positivo en \\(( -\\infty,-1)\\) y \\((1,\\infty)\\), y negativo en \\((-1,1)\\). Por tanto, la función crece si \\(x<-1\\) o \\(x>1\\), y decrece entre ambos puntos.

## Segunda tanda: tres ejercicios de nivel de examen real

Los cuatro anteriores miden si reconoces las estructuras básicas. Un parcial de ingeniería suele llevar además apartados de este tipo, con varias decisiones encadenadas. Dedícales 35 minutos más.

5. Calcula \\(\\lim_{x\\to0}\\dfrac{e^x-1-x}{x^2}\\).
6. Calcula \\(\\int x\\ln x\\,dx\\).
7. Un depósito cilíndrico sin tapa superior debe contener 1000 cm³. Halla el radio y la altura que minimizan la superficie de material.

### 5. Indeterminación con dos aplicaciones de L'Hôpital

El cociente es \\(0/0\\), así que L'Hôpital es aplicable:

\\[
\\lim_{x\\to0}\\frac{e^x-1-x}{x^2}
=\\lim_{x\\to0}\\frac{e^x-1}{2x}
=\\lim_{x\\to0}\\frac{e^x}{2}=\\frac12.
\\]

El paso intermedio sigue siendo \\(0/0\\), de ahí la segunda aplicación. **Comprobar que la indeterminación persiste antes de volver a derivar es parte del procedimiento**: aplicar L'Hôpital a un cociente que ya no es indeterminado da resultados falsos y suele anular el apartado.

La vía alternativa, y más rápida si se tiene Taylor: \\(e^x = 1 + x + x^2/2 + O(x^3)\\), luego el numerador es \\(x^2/2 + O(x^3)\\) y el cociente tiende a \\(1/2\\). Saber las dos vías permite usar una como comprobación de la otra.

### 6. Integración por partes con un logaritmo

Aquí la decisión es cuál factor se deriva. Con un logaritmo en el integrando, casi siempre se toma \\(u=\\ln x\\), porque derivarlo lo elimina:

\\[
u=\\ln x,\\quad du=\\frac{dx}{x},\\qquad dv=x\\,dx,\\quad v=\\frac{x^2}{2}.
\\]

\\[
\\int x\\ln x\\,dx=\\frac{x^2}{2}\\ln x-\\int \\frac{x^2}{2}\\cdot\\frac{1}{x}\\,dx
=\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+C.
\\]

Comprobación derivando: \\(x\\ln x + \\frac{x}{2} - \\frac{x}{2} = x\\ln x\\). Recupera el integrando, así que la primitiva es correcta.

**El criterio general que conviene fijar:** si en el integrando aparece un logaritmo, un arcotangente o un arcoseno, ese es el factor que se deriva. Con un polinomio por una exponencial o por un seno, se deriva el polinomio. Esas dos reglas cubren la gran mayoría de las integrales por partes de un primer curso.

### 7. Optimización con restricción

Variables: radio \\(r\\) y altura \\(h\\). La restricción es el volumen y la función objetivo es la superficie de un cilindro **sin tapa superior** (base más lateral):

\\[
V=\\pi r^2h=1000,\\qquad A=\\pi r^2+2\\pi r h.
\\]

Despejando \\(h=1000/(\\pi r^2)\\) y sustituyendo queda una función de una variable:

\\[
A(r)=\\pi r^2+\\frac{2000}{r}.
\\]

\\[
A'(r)=2\\pi r-\\frac{2000}{r^2}=0 \\;\\Longrightarrow\\; r^3=\\frac{1000}{\\pi}\\;\\Longrightarrow\\; r=6{,}83\\ \\text{cm}.
\\]

Con ese radio, \\(h=1000/(\\pi r^2)=6{,}83\\) cm y \\(A=439{,}4\\) cm².

**Dos cosas que se corrigen y casi nadie escribe.** La primera: justificar que es un mínimo, y no un máximo. Como \\(A''(r)=2\\pi+4000/r^3>0\\) para todo \\(r>0\\), el punto crítico es mínimo. La segunda: interpretar el resultado. Sale \\(h=r\\), es decir, la altura iguala al radio. En el depósito **con** tapa el resultado sería \\(h=2r\\), la altura igual al diámetro. Comentar esa diferencia demuestra que el modelo se ha entendido y no solo derivado.

**Error típico:** usar la superficie del cilindro cerrado cuando el enunciado dice «sin tapa». El planteamiento es la mitad de la nota en los problemas de optimización, y se decide en la primera línea.

## Cómo se puntuaría

Una corrección razonable para este simulacro separa método y resultado:

| Bloque | Qué se valora | Puntos orientativos |
| --- | --- | --- |
| Límite | Formar correctamente el límite notable y conservar el factor 3 | 2 |
| Derivada | Aplicar producto y simplificar sin perder términos | 2 |
| Integral | Elegir el cambio, transformar el diferencial y añadir constante | 3 |
| Crecimiento | Factorizar la derivada, construir el signo e interpretar intervalos | 3 |

Si llegas al resultado correcto sin dejar visible el método, un examen puede penalizarte. Si el método es correcto pero hay un error aritmético aislado, todavía conservas una parte importante de la puntuación.

La segunda tanda se corrige con un criterio distinto, porque cada ejercicio encadena decisiones:

| Bloque | Qué se valora | Puntos orientativos |
| --- | --- | --- |
| L'Hôpital | Verificar la indeterminación en cada paso, no solo al principio | 3 |
| Partes | Elegir qué factor se deriva y justificarlo | 3 |
| Optimización | Plantear la restricción correcta, justificar que es mínimo e interpretar el resultado | 4 |

En optimización, el reparto habitual es un 50 % al planteamiento (variables, restricción y función objetivo) y un 50 % al resto. Un alumno que deriva impecablemente una función objetivo equivocada se queda en la mitad, y es el fallo más frecuente del bloque.

## Cómo corregirte después

- Comprueba las hipótesis del método.
- Separa un error conceptual de uno aritmético.
- Anota el primer paso que no sabías decidir.
- Repite ejercicios del mismo patrón con números distintos.

Después de corregirte, clasifica cada fallo: reconocimiento de método, álgebra, derivada o integral, lectura del enunciado, o revisión final. Repite al día siguiente un ejercicio del mismo patrón con números distintos; repetir exactamente la misma solución memoriza el recorrido, pero no entrena la decisión.

Para preparar Cálculo I o Análisis Matemático con tu formato real de examen, consulta las [clases particulares de Cálculo universitario](/clases-particulares/calculo-universitario/). Puedes completar el bloque de integrales con la guía de [sustitución y cambio de variable](/blog/integracion-por-sustitucion-cambio-variable-ejercicios/) y el plan de [seis semanas para aprobar Cálculo I](/blog/como-aprobar-calculo-i-ingenieria-seis-semanas/).
`;export{e as default};
