const e=`---
title: "C++ para resolver sistemas lineales: eliminación de Gauss con pivoteo en circuitos y estructuras"
seoTitle: "C++ eliminación de Gauss con pivoteo para Ingeniería"
date: "2026-11-30"
updated: "2026-11-30"
description: "Implementa eliminación de Gauss con pivoteo parcial en C++ y úsala para sistemas de circuitos, equilibrio y estructuras: residuos, singularidad y condicionamiento."
tag: "C++"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/algebra-lineal-universidad/"
relatedPosts: "matrices-determinantes-sistemas-ecuaciones-guia,matlab-sistemas-lineales-condicionamiento-ingenieria,maxima-algebra-lineal-matrices-autovalores-ingenieria"
image: "/favicon.svg"
---

En un circuito con nodos desconocidos, en un problema de equilibrio o en una discretización sencilla, el programa termina resolviendo un sistema $Ax=b$. En C++ no conviene empezar calculando la inversa de $A$: es menos eficiente, amplifica el error y oculta el método que te pedirán justificar en Álgebra Lineal o Métodos Numéricos.

> **Objetivo.** Resolver $Ax=b$ con eliminación de Gauss y pivoteo parcial, y comprobar el residuo para saber si la solución calculada es defendible.

## Un sistema de nodos como ejemplo de Ingeniería

Supón que el análisis nodal de un circuito conduce a:

$$
\\begin{pmatrix}
4 & -1 & 0\\\\
-1 & 4 & -1\\\\
0 & -1 & 3
\\end{pmatrix}
\\begin{pmatrix}V_1\\\\V_2\\\\V_3\\end{pmatrix}
=
\\begin{pmatrix}15\\\\10\\\\10\\end{pmatrix}.
$$

Las unidades pueden ser voltios si los coeficientes se han construido con conductancias. El algoritmo no conoce las unidades: tú debes mantenerlas coherentes desde el modelo.

## Por qué hace falta pivoteo parcial

En cada columna hay que dividir por el pivote. Si el pivote es cero, el paso no se puede hacer; si es muy pequeño respecto a otros números de la columna, el redondeo puede dominar. El pivoteo parcial intercambia la fila actual por la que contiene el mayor valor absoluto en esa columna.

No convierte una matriz mal condicionada en una matriz estable, pero evita muchos fallos elementales y es la opción mínima razonable para una implementación docente.

## Implementación C++17: Gauss, sustitución y residuo

\`\`\`cpp
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <vector>

using Matrix = std::vector<std::vector<double>>;

std::vector<double> solveGauss(Matrix A, std::vector<double> b) {
    const int n = static_cast<int>(b.size());
    const double eps = 1e-12;

    for (int col = 0; col < n; ++col) {
        int pivot = col;
        for (int row = col + 1; row < n; ++row) {
            if (std::abs(A[row][col]) > std::abs(A[pivot][col])) {
                pivot = row;
            }
        }
        if (std::abs(A[pivot][col]) < eps) {
            throw std::runtime_error("Matriz singular o pivote demasiado pequeno");
        }
        std::swap(A[col], A[pivot]);
        std::swap(b[col], b[pivot]);

        for (int row = col + 1; row < n; ++row) {
            const double factor = A[row][col] / A[col][col];
            A[row][col] = 0.0;
            for (int j = col + 1; j < n; ++j) {
                A[row][j] -= factor * A[col][j];
            }
            b[row] -= factor * b[col];
        }
    }

    std::vector<double> x(n);
    for (int row = n - 1; row >= 0; --row) {
        double sum = b[row];
        for (int j = row + 1; j < n; ++j) {
            sum -= A[row][j] * x[j];
        }
        x[row] = sum / A[row][row];
    }
    return x;
}

double residualInfinityNorm(const Matrix& A, const std::vector<double>& x,
                            const std::vector<double>& b) {
    double maxResidual = 0.0;
    for (std::size_t i = 0; i < A.size(); ++i) {
        double ax = 0.0;
        for (std::size_t j = 0; j < x.size(); ++j) ax += A[i][j] * x[j];
        maxResidual = std::max(maxResidual, std::abs(ax - b[i]));
    }
    return maxResidual;
}

int main() {
    const Matrix A{{4.0, -1.0, 0.0}, {-1.0, 4.0, -1.0}, {0.0, -1.0, 3.0}};
    const std::vector<double> b{15.0, 10.0, 10.0};

    const std::vector<double> x = solveGauss(A, b);
    std::cout << std::fixed << std::setprecision(6);
    for (std::size_t i = 0; i < x.size(); ++i) {
        std::cout << "V" << i + 1 << " = " << x[i] << "\\n";
    }
    std::cout << "Norma infinito del residuo = "
              << residualInfinityNorm(A, x, b) << "\\n";
}
\`\`\`

~~~output
V1 = 5.000000
V2 = 5.000000
V3 = 5.000000
Norma infinito del residuo = 0.000000
~~~

El programa devuelve $V_1=5$, $V_2=5$ y $V_3=5$. La norma infinito del residuo debe quedar cerca de cero con este sistema pequeño. “Cerca” es importante: en coma flotante no es sensato exigir igualdad binaria exacta con \`== 0.0\`.

## Residuo pequeño no siempre significa solución precisa

El residuo es $r=Ax-b$. Si $\\|r\\|$ es grande, hay un problema claro en el código o en el modelo. Si es pequeño, el sistema se ha resuelto de forma consistente con los datos almacenados; aun así, una matriz mal condicionada puede hacer que un cambio minúsculo en $b$ altere mucho $x$.

Separa estas tres ideas en tu memoria:

- **Matriz singular:** no tiene solución única; el programa debe detenerse, no dividir por un número casi nulo sin avisar.
- **Condicionamiento:** mide sensibilidad del problema; no se arregla solo cambiando el lenguaje.
- **Estabilidad del algoritmo:** pivoteo parcial reduce una fuente concreta de error numérico.

Para una práctica grande, usa una biblioteca contrastada como Eigen y conserva este código para entender el procedimiento. En un examen o una entrega docente, además, debes explicar qué representan las filas y qué unidades tienen las incógnitas.

Refuerza la base con [matrices, determinantes y sistemas de ecuaciones](/blog/matrices-determinantes-sistemas-ecuaciones-guia/) y [mínimos cuadrados y proyección ortogonal](/blog/minimos-cuadrados-proyeccion-ortogonal-algebra-lineal/). Para implementar y depurar C++ con tu compilador, consulta las [clases de Programación universitaria](/clases-particulares/programacion-universidad/). Las [clases de Álgebra Lineal para Universidad](/clases-particulares/algebra-lineal-universidad/) pueden trabajar el sistema concreto de circuitos, estructuras o datos que aparece en tu grado.
`;export{e as default};
