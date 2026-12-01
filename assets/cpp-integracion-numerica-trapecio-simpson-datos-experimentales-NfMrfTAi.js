const e=`---
title: "C++ para integración numérica: trapecio, Simpson y datos experimentales de Física"
seoTitle: "C++ integración numérica: trapecio y Simpson en Física"
date: "2026-11-30"
updated: "2026-11-30"
description: "Calcula integrales en C++ con trapecio y Simpson, interpreta el error y usa datos experimentales no uniformes para trabajo, carga o energía."
tag: "C++"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/ingenieria/"
relatedPosts: "integracion-por-partes-formula-ejercicios-resueltos,integrales-impropias-convergencia-ejercicios,matlab-fzero-integral-trapz-ingenieria"
image: "/favicon.svg"
---

En una práctica de Física o Ingeniería es frecuente tener una tabla de fuerza frente a desplazamiento, corriente frente a tiempo o una señal muestreada. Ahí la integral deja de ser una primitiva que se busca a mano: sirve para estimar trabajo, carga, masa o energía a partir de datos. C++ es útil si necesitas repetir el cálculo con muchos ficheros, pero el método elegido debe respetar cómo se tomaron las medidas.

> **Objetivo.** Implementar regla del trapecio y Simpson compuesto en C++, distinguir cuándo cada una es válida y no aplicar Simpson a datos que no cumplen sus hipótesis.

## Del área al significado físico

Si $F(x)$ es una fuerza colineal con el desplazamiento, el trabajo entre $a$ y $b$ es:

$$
W=\\int_a^bF(x)\\,dx.
$$

Para $F(t)$, integrar respecto a tiempo no da trabajo automáticamente: hay que saber qué magnitud se mide. Por ejemplo, $\\int I(t)\\,dt$ es carga eléctrica. Escribe las unidades antes de ejecutar el programa; es la manera más rápida de detectar una variable equivocada.

## Regla del trapecio: también funciona con pasos desiguales

Entre dos medidas consecutivas $(x_i,y_i)$ y $(x_{i+1},y_{i+1})$, el área aproximada es:

$$
\\frac{x_{i+1}-x_i}{2}(y_i+y_{i+1}).
$$

Al sumar todos los intervalos puedes trabajar con una malla no uniforme, exactamente la situación habitual de un sensor o una toma manual de datos:

\`\`\`cpp
#include <cmath>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <vector>

double trapezoid(const std::vector<double>& x, const std::vector<double>& y) {
    if (x.size() != y.size() || x.size() < 2) {
        throw std::invalid_argument("Se necesitan al menos dos pares x,y");
    }
    double area = 0.0;
    for (std::size_t i = 0; i + 1 < x.size(); ++i) {
        const double h = x[i + 1] - x[i];
        if (h <= 0.0) throw std::invalid_argument("x debe estar ordenada");
        area += h * (y[i] + y[i + 1]) / 2.0;
    }
    return area;
}

double simpsonUniform(const std::vector<double>& y, double h) {
    const std::size_t intervals = y.size() - 1;
    if (y.size() < 3 || intervals % 2 != 0) {
        throw std::invalid_argument("Simpson requiere un numero par de intervalos");
    }
    double sum = y.front() + y.back();
    for (std::size_t i = 1; i < intervals; ++i) {
        sum += (i % 2 == 0 ? 2.0 : 4.0) * y[i];
    }
    return h * sum / 3.0;
}

int main() {
    // Fuerza (N) medida frente a desplazamiento (m), con pasos no uniformes.
    const std::vector<double> x{0.0, 0.10, 0.25, 0.40, 0.50};
    const std::vector<double> force{0.0, 2.1, 5.0, 8.1, 10.0};

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Trabajo por trapecios = " << trapezoid(x, force) << " J\\n";

    // Para Simpson se usa una malla uniforme distinta: f(x)=x^2 en [0, 1].
    const std::vector<double> y{0.0, 0.0625, 0.25, 0.5625, 1.0};
    std::cout << "Integral de x^2 por Simpson = " << simpsonUniform(y, 0.25)
              << " (exacta: " << 1.0 / 3.0 << ")\\n";
}
\`\`\`

~~~output
Trabajo por trapecios = 2.525000 J
Integral de x^2 por Simpson = 0.333333 (exacta: 0.333333)
~~~

Con las fuerzas de ejemplo, la primera salida es un trabajo aproximado de $2.525$ J. No sustituyas ese valor por una fórmula de Simpson: las posiciones no son equiespaciadas. En cambio, en el segundo ejemplo los cinco valores de $x^2$ están separados por $h=0.25$ y hay cuatro intervalos, que es un número par; por eso Simpson compuesto es aplicable y da exactamente $1/3$ para este polinomio cuadrático.

## Cuándo Simpson no es una mejora automática

La regla de Simpson compuesto requiere puntos igualmente espaciados y un número par de subintervalos. Tener un vector de longitud impar no basta si la malla es irregular. Interpolar datos experimentales solo para poder usar Simpson puede introducir más suposiciones que las que elimina.

El trapecio suele ser la opción honesta cuando:

- los instantes o posiciones medidos no son regulares;
- los datos contienen ruido y no justifican una curva suave de orden alto;
- quieres integrar directamente una tabla recibida del laboratorio.

Si tienes una expresión analítica suave o una malla uniforme que tú controlas, compara ambos métodos al refinar $h$. La diferencia entre dos pasos es una señal de convergencia, no una garantía absoluta de exactitud.

## Errores que cambian el resultado sin dar un error de compilación

- Ordenar la columna \`x\` sin reordenar a la vez la columna de medidas \`y\`.
- Integrar una fuerza respecto al tiempo y llamar al resultado “trabajo”.
- Pasar a Simpson un número impar de intervalos o un paso \`h\` que no es constante.
- Ignorar el signo: fuerza y desplazamiento opuestos producen trabajo negativo.
- Presentar demasiados decimales cuando la precisión del sensor no los justifica.

Antes de automatizar, resuelve una versión pequeña a mano y comprueba dimensiones. Después compara el resultado de C++ con el de una hoja de cálculo o con una estimación de orden de magnitud.

Para dominar las técnicas analíticas que hay detrás de una integración numérica, revisa [integración por partes con ejercicios](/blog/integracion-por-partes-formula-ejercicios-resueltos/) y [convergencia de integrales impropias](/blog/integrales-impropias-convergencia-ejercicios/). Para trabajar C++, lectura de ficheros o pruebas del programa, consulta las [clases de Programación universitaria](/clases-particulares/programacion-universidad/). Las [clases de Cálculo I y Análisis Matemático](/clases-particulares/calculo-universitario/) pueden ayudarte a decidir el método, justificar el error y adaptar el código a la práctica de tu asignatura.
`;export{e as default};
