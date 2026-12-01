const e=`---
title: "Examen de Cálculo I para Ingeniería: simulacro resuelto y criterios de corrección"
seoTitle: "Examen Cálculo I Ingeniería: simulacro resuelto y corrección"
date: 2026-10-21
updated: 2026-11-30
description: "Simulacro de examen de Cálculo I para Ingeniería con límites, derivadas, integrales y crecimiento: soluciones, errores y criterios de corrección."
tag: "Cálculo"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/calculo-universitario/"
relatedPosts: "como-aprobar-calculo-i-ingenieria-seis-semanas,que-son-las-derivadas-y-para-que-se-utilizan,que-son-las-integrales-y-para-que-se-utilizan,integracion-por-sustitucion-cambio-variable-ejercicios"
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

## Cómo se puntuaría

Una corrección razonable para este simulacro separa método y resultado:

| Bloque | Qué se valora | Puntos orientativos |
| --- | --- | --- |
| Límite | Formar correctamente el límite notable y conservar el factor 3 | 2 |
| Derivada | Aplicar producto y simplificar sin perder términos | 2 |
| Integral | Elegir el cambio, transformar el diferencial y añadir constante | 3 |
| Crecimiento | Factorizar la derivada, construir el signo e interpretar intervalos | 3 |

Si llegas al resultado correcto sin dejar visible el método, un examen puede penalizarte. Si el método es correcto pero hay un error aritmético aislado, todavía conservas una parte importante de la puntuación.

## Cómo corregirte después

- Comprueba las hipótesis del método.
- Separa un error conceptual de uno aritmético.
- Anota el primer paso que no sabías decidir.
- Repite ejercicios del mismo patrón con números distintos.

Después de corregirte, clasifica cada fallo: reconocimiento de método, álgebra, derivada o integral, lectura del enunciado, o revisión final. Repite al día siguiente un ejercicio del mismo patrón con números distintos; repetir exactamente la misma solución memoriza el recorrido, pero no entrena la decisión.

Para preparar Cálculo I o Análisis Matemático con tu formato real de examen, consulta las [clases particulares de Cálculo universitario](/clases-particulares/calculo-universitario/). Puedes completar el bloque de integrales con la guía de [sustitución y cambio de variable](/blog/integracion-por-sustitucion-cambio-variable-ejercicios/) y el plan de [seis semanas para aprobar Cálculo I](/blog/como-aprobar-calculo-i-ingenieria-seis-semanas/).
`;export{e as default};
