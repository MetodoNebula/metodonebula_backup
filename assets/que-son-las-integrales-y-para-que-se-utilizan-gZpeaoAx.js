const a=`---
title: Qué son las integrales: explicación fácil con ejemplos y dibujos
seoTitle: "Qué son las integrales: explicación fácil con ejemplos y dibujos (2026)"
date: 2026-06-21
updated: 2026-11-30
description: Entiende qué son las integrales, qué acumulan y cómo se interpretan con dibujos, aplicaciones y ejemplos resueltos paso a paso.
tag: Cálculo
category: Matemáticas universitarias
relatedService: /clases-particulares/calculo-universitario/
relatedPosts: integrales-trigonometricas-ejercicios-resueltos,teorema-fundamental-calculo-ejemplos-ejercicios,integral-definida-e-indefinida-diferencias-ejemplos
image: /favicon.svg
---

Una integral mide **acumulación**. Si la derivada responde a "a qué ritmo cambia algo", la integral responde a "cuánto se ha acumulado en total".

Por eso las integrales aparecen cuando queremos calcular áreas, distancias recorridas, trabajo, masa, probabilidad acumulada, consumo total o cualquier cantidad que se obtiene sumando pequeñas contribuciones.

> **Respuesta directa.** Una integral suma contribuciones infinitesimales para obtener una cantidad total. Sirve para calcular áreas, desplazamientos, trabajo, masa o probabilidad acumulada. La integral indefinida busca primitivas; la definida evalúa una acumulación entre dos límites. Es una idea central en Cálculo I y Análisis Matemático.

## La idea geométrica

La integral definida de una función positiva entre \\(a\\) y \\(b\\) representa el área bajo la curva:

$$
\\int_a^b f(x)\\,dx
$$

![Área bajo una curva entre dos límites](/assets/latex/integral-area.svg)

La notación \\(dx\\) recuerda que estamos acumulando tiras muy estrechas. Cada tira tiene una altura aproximada \\(f(x)\\) y una anchura muy pequeña.

## La idea de acumulación

Si \\(v(t)\\) es una velocidad, entonces:

$$
\\int_{t_1}^{t_2} v(t)\\,dt
$$

representa la distancia acumulada entre los instantes \\(t_1\\) y \\(t_2\\), siempre que la velocidad sea positiva. Si una máquina consume energía a una tasa \\(p(t)\\), la integral de \\(p(t)\\) calcula el consumo total.

La integral no solo mira un punto: suma lo que ocurre en todo un intervalo.

## Relación con las derivadas

Derivadas e integrales están conectadas por el [teorema fundamental del cálculo](/blog/teorema-fundamental-calculo-ejemplos-ejercicios/). Si \\(F\\) es una primitiva de \\(f\\), es decir, si:

$$
F'(x)=f(x)
$$

entonces:

$$
\\int_a^b f(x)\\,dx = F(b)-F(a)
$$

Esto permite calcular acumulaciones sin sumar infinitas tiras una por una.

## Para qué se utilizan

Las integrales se usan en contextos muy distintos:

1. **Física.** Trabajo, energía, carga eléctrica, centro de masa o distancia recorrida.
2. **Economía.** Costes acumulados, ingresos totales o excedente del consumidor.
3. **Estadística.** Probabilidad acumulada en distribuciones continuas.
4. **Ingeniería.** Flujos, señales, presión acumulada y modelos continuos.
5. **Datos.** Medidas agregadas cuando una magnitud cambia de forma continua.

Cuando la magnitud depende de dos coordenadas, la acumulación se realiza sobre una región mediante [integrales dobles](/blog/integrales-dobles-ejercicios-resueltos/). Así se calculan, por ejemplo, volúmenes bajo superficies y masas de láminas con densidad variable.

## Ejemplo básico

Si:

$$
f(x)=2x
$$

una primitiva es:

$$
F(x)=x^2
$$

Por tanto:

$$
\\begin{aligned}
\\int_1^3 2x\\,dx &= F(3)-F(1)\\\\
&=9-1=8
\\end{aligned}
$$

El resultado no es solo un número. Representa la acumulación de \\(2x\\) entre \\(1\\) y \\(3\\), o el área bajo esa recta en ese intervalo.

## Cómo estudiarlas mejor

Antes de resolver, pregúntate:

- Qué se está acumulando.
- Entre qué límites ocurre.
- Qué unidades tiene el resultado.
- Si la integral representa área, distancia, probabilidad, coste u otra magnitud.

Cuando entiendes la integral como acumulación, las técnicas de cálculo dejan de parecer recetas sueltas y empiezan a tener sentido.

## Pregunta frecuente: ¿la cantidad acumulada es siempre posición?

No. Si integras velocidad respecto del tiempo, obtienes **desplazamiento**, no necesariamente posición. Para calcular la posición hay que sumar la posición inicial: $x(t)=x(t_0)+\\int_{t_0}^{t}v(s)\\,ds$. En otros contextos, la cantidad acumulada puede ser trabajo, carga, masa, probabilidad, coste o cualquier magnitud compatible con las unidades del integrando y del diferencial.

## Integrales en Matemáticas de Selectividad

En PAU, una integral puede pedir una primitiva, un área o la interpretación de una cantidad acumulada. Antes de elegir una técnica, dibuja o describe qué representa el integrando, marca los límites si los hay y comprueba las unidades al final. Si necesitas ordenar ese trabajo con modelos y simulacros, revisa la [preparación online de Matemáticas para Selectividad 2027](/preparacion-examenes/matematicas-selectividad/).

El paso siguiente es distinguir con claridad la [integral definida de la indefinida](/blog/integral-definida-e-indefinida-diferencias-ejemplos/) y aprender a reconocer la estructura del integrando. La guía de [métodos de integración y elección de técnica](/blog/metodos-de-integracion-como-elegir/) organiza ese diagnóstico; después puedes profundizar en [fracciones parciales](/blog/integrales-funciones-racionales-fracciones-parciales/) y aplicar la integral definida al [área entre dos curvas](/blog/area-entre-dos-curvas-ejercicios-resueltos/).

Puedes leer también [qué son las derivadas y para qué se utilizan](/blog/que-son-las-derivadas-y-para-que-se-utilizan/) y comprobar cómo se combinan límites, derivadas e integrales en un [simulacro de examen de Cálculo I para Ingeniería](/blog/examen-calculo-1-ingenieria-simulacro-resuelto/). Si preparas Cálculo I o Análisis Matemático y necesitas practicar integrales con el formato de tu examen, consulta las [clases particulares de Cálculo universitario](/clases-particulares/calculo-universitario/).
`;export{a as default};
