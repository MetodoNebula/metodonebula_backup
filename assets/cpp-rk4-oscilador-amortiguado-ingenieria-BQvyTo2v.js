const e=`---
title: "C++ y RK4 para un oscilador amortiguado: simulación de vibraciones paso a paso"
seoTitle: "C++ RK4: oscilador amortiguado y vibraciones en Ingeniería"
date: "2026-11-30"
updated: "2026-11-30"
description: "Implementa Runge-Kutta de orden 4 en C++ para un oscilador masa-muelle amortiguado: estado, paso temporal, energía, CSV y comprobaciones físicas."
tag: "C++"
category: "Física y Química"
relatedService: "/clases-particulares/ingenieria/"
relatedPosts: "oscilador-armonico-amortiguado-ecuaciones-diferenciales-ingenieria,matlab-ode45-oscilador-amortiguado-ingenieria,circuitos-rlc-fasores-resonancia-ingenieria"
image: "/favicon.svg"
---

Programar un oscilador amortiguado en C++ es un ejercicio muy habitual en Física, Vibraciones y Métodos Numéricos. El interés no está en obtener una curva bonita: está en traducir correctamente la ecuación de segundo orden a un estado, elegir un paso temporal y detectar cuándo un resultado numérico contradice la física.

> **Objetivo.** Construir un integrador RK4 para $m x''+c x'+kx=0$, guardar la solución en CSV y usar la energía como comprobación de que el programa tiene sentido.

## El modelo que debe entrar en el programa

Para una masa $m$, un amortiguador viscoso $c$ y un muelle $k$:

$$
m x''+c x'+kx=0.
$$

RK4 no recibe una ecuación de segundo orden. Define posición y velocidad:

$$
y=\\begin{pmatrix}x\\\\v\\end{pmatrix},\\qquad
\\frac{dy}{dt}=\\begin{pmatrix}v\\\\-(c/m)v-(k/m)x\\end{pmatrix}.
$$

El primer componente de la derivada es la velocidad, no la posición. Confundir ambos compila sin error y produce una simulación físicamente absurda.

## Código C++17 completo con Runge-Kutta de orden 4

El siguiente programa usa \`std::array\` para que las dos componentes del estado estén siempre juntas. Compila con \`g++ -std=c++17 -O2 oscilador.cpp -o oscilador\`.

\`\`\`cpp
#include <array>
#include <cmath>
#include <fstream>
#include <iomanip>
#include <iostream>

using State = std::array<double, 2>; // {x, v}

struct Params {
    double m;
    double c;
    double k;
};

State derivative(const State& y, const Params& p) {
    const double x = y[0];
    const double v = y[1];
    return {v, -(p.c / p.m) * v - (p.k / p.m) * x};
}

State addScaled(const State& y, const State& slope, double scale) {
    return {y[0] + scale * slope[0], y[1] + scale * slope[1]};
}

State rk4Step(const State& y, double dt, const Params& p) {
    const State k1 = derivative(y, p);
    const State k2 = derivative(addScaled(y, k1, dt / 2.0), p);
    const State k3 = derivative(addScaled(y, k2, dt / 2.0), p);
    const State k4 = derivative(addScaled(y, k3, dt), p);

    return {
        y[0] + dt * (k1[0] + 2.0*k2[0] + 2.0*k3[0] + k4[0]) / 6.0,
        y[1] + dt * (k1[1] + 2.0*k2[1] + 2.0*k3[1] + k4[1]) / 6.0
    };
}

double energy(const State& y, const Params& p) {
    return 0.5 * p.m * y[1] * y[1] + 0.5 * p.k * y[0] * y[0];
}

int main() {
    const Params p{1.0, 0.8, 20.0};
    const double dt = 0.001;
    const double tEnd = 10.0;
    State y{0.10, 0.0};

    std::ofstream out("oscilador.csv");
    out << "t,x,v,E\\n";
    out << std::setprecision(12);

    for (double t = 0.0; t <= tEnd + 0.5 * dt; t += dt) {
        out << t << ',' << y[0] << ',' << y[1] << ',' << energy(y, p) << '\\n';
        y = rk4Step(y, dt, p);
    }

    std::cout << "Archivo oscilador.csv generado. Energia inicial = "
              << 0.5 * p.k * 0.10 * 0.10 << " J\\n";
}
\`\`\`

~~~output
Archivo oscilador.csv generado. Energia inicial = 0.1 J
~~~

## Qué representan \`k1\`, \`k2\`, \`k3\` y \`k4\`

No son cuatro estados distintos en el mismo instante. Son estimaciones de la pendiente dentro del intervalo $[t,t+\\Delta t]$. RK4 pondera la pendiente al principio, dos pendientes intermedias y la pendiente al final. Por eso, para un mismo paso, suele ser mucho más preciso que Euler explícito.

No uses esa frase como sustituto de una comprobación: RK4 también falla si \`dt\` es demasiado grande para la frecuencia del sistema. Con los valores del programa,

$$
\\omega_n=\\sqrt{k/m}=\\sqrt{20}\\approx4.47\\ \\mathrm{rad/s}.
$$

El periodo sin amortiguamiento es aproximadamente $1.40$ s. Un paso de $0.001$ s ofrece muchos puntos por periodo; un paso de $0.5$ s no describe bien la oscilación aunque el código sea el mismo.

## La prueba física: la energía debe decrecer

La energía mecánica es

$$
E(t)=\\frac12mv^2+\\frac12kx^2.
$$

Al no haber fuerza externa, su derivada es $dE/dt=-cv^2\\leq0$. Por tanto, en el CSV la columna \`E\` debe disminuir en conjunto. Pequeñísimas oscilaciones de redondeo pueden aparecer, pero si la energía crece sostenidamente revisa, en este orden:

1. El signo del término de amortiguamiento: debe ser \`-(c/m)*v\`.
2. Que el estado sea \`{x, v}\`, no \`{v, x}\`.
3. Que \`m\`, \`c\` y \`k\` estén en unidades compatibles.
4. Que el paso sea suficientemente pequeño.

Esta comprobación es más útil que comparar solo una cifra con la salida de un compañero: verifica una propiedad de toda la solución.

## Cómo abrir el CSV sin falsear el análisis

El archivo contiene cabecera y una fila por instante. Puedes representarlo en Python, Excel, GNUplot o MATLAB. Para una entrega, muestra al menos $x(t)$ y $E(t)$, indica \`dt\` y explica el régimen de amortiguamiento. Aquí $c^2-4mk=0.64-80<0$, así que la respuesta debe ser subamortiguada: cruza el equilibrio varias veces y su amplitud disminuye.

No afirmes que el resultado es “exacto porque RK4 es bueno”. Repite la simulación con \`dt = 0.0005\` y compara una magnitud concreta, por ejemplo el primer máximo o $x(5)$, antes de declarar que el paso es adecuado.

Para entender el modelo analítico y plantear ejercicios de Vibraciones, consulta [el oscilador armónico amortiguado](/blog/oscilador-armonico-amortiguado-ecuaciones-diferenciales-ingenieria/). Si el bloqueo está en compilar, estructurar el estado o depurar C++, revisa las [clases de Programación universitaria](/clases-particulares/programacion-universidad/). Para conectar el código con el modelo y los ejercicios de la asignatura, las [clases de Física e Ingeniería](/clases-particulares/fisica-ingenieria/) pueden trabajar desde las ecuaciones hasta la validación numérica.
`;export{e as default};
