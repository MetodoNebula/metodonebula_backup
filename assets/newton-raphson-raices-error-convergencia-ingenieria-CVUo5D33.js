const e=`---
title: "Método de Newton-Raphson: raíces, convergencia y errores en Cálculo Numérico"
seoTitle: "Newton-Raphson: raíces, convergencia y errores"
date: "2026-10-21"
updated: "2026-10-21"
description: "Aprende Newton-Raphson para Cálculo Numérico: deducción geométrica, criterio de parada, orden de convergencia, elección de semilla y casos en que falla."
tag: "Métodos numéricos"
category: "Matemáticas universitarias"
relatedService: "/clases-particulares/calculo-universitario/"
relatedPosts: "examen-metodos-numericos-resuelto-universidad,examen-fisica-i-ingenieria-resuelto,matlab-fzero-integral-trapz-ingenieria,matlab-sistemas-lineales-condicionamiento-ingenieria"
image: "/assets/latex/newton-raphson-iteration.svg"
---

Newton-Raphson encuentra una raíz de $f(x)=0$ sustituyendo la curva por su recta tangente. Es rápido cerca de una raíz simple, pero esa rapidez no autoriza a empezar desde cualquier punto ni a parar porque dos números “se parecen”.

> **Objetivo.** Aplicar Newton-Raphson con un criterio de parada verificable, interpretar la semilla inicial y detectar los casos en que conviene cambiar de método.

![Dos iteraciones de Newton-Raphson sobre la curva y sus rectas tangentes](/assets/latex/newton-raphson-iteration.svg)

## De la tangente a la iteración

En una aproximación $x_k$, la recta tangente es

$$
f(x)\\approx f(x_k)+f'(x_k)(x-x_k).
$$

Si hacemos esa recta igual a cero, su corte con el eje $x$ es

$$
\\boxed{x_{k+1}=x_k-\\frac{f(x_k)}{f'(x_k)}}.
$$

La fórmula requiere $f'(x_k)\\ne0$. Un denominador pequeño produce un salto grande: no es un detalle de redondeo, es una señal de que la recta tangente está casi horizontal y proporciona poca información sobre dónde está la raíz.

## Ejemplo con una raíz física

Supón que necesitas resolver

$$
f(x)=x^3-x-1=0.
$$

La raíz real está entre 1 y 2 porque $f(1)=-1$ y $f(2)=5$. Derivamos:

$$
f'(x)=3x^2-1.
$$

Con $x_0=1.5$:

$$
x_1=1.5-\\frac{1.5^3-1.5-1}{3(1.5)^2-1}
\\approx1.347826.
$$

La siguiente iteración da aproximadamente $1.325200$, y después $1.324718$. Una tabla de entrega debe contener al menos $k$, $x_k$, $f(x_k)$ y una medida de cambio; mostrar solo la raíz final impide revisar si el proceso fue estable.

## No confundas error de paso con residuo

Dos cantidades útiles son

$$
\\Delta_k=|x_{k+1}-x_k|,
\\qquad r_k=|f(x_{k+1})|.
$$

Un paso pequeño no garantiza un residuo pequeño si la función está mal escalada o la derivada es casi nula. Un residuo pequeño tampoco garantiza por sí solo un error absoluto pequeño si la raíz es múltiple o el problema está mal condicionado. En prácticas, pide ambos cuando sea posible:

\`\`\`text
parar si |x(k+1)-x(k)| <= tol_x
y además |f(x(k+1))| <= tol_f
\`\`\`

Incluye también un número máximo de iteraciones. No es una concesión: evita un bucle infinito cuando el método oscila o diverge.

## Por qué cerca de una raíz simple es tan rápido

Si $r$ es una raíz simple y $f'(r)\\ne0$, Newton tiene convergencia cuadrática local:

$$
|e_{k+1}|\\approx C|e_k|^2.
$$

Al estar suficientemente cerca, los decimales correctos crecen muy deprisa. La palabra clave es _local_. No prueba que la primera semilla esté dentro de esa región ni que el algoritmo sea más fiable que bisección en cualquier intervalo.

## Tres situaciones en que puede fallar

### Derivada nula o casi nula

Para $f(x)=x^3$, la raíz es múltiple y

$$
x_{k+1}=x_k-\\frac{x_k^3}{3x_k^2}=\\frac23x_k.
$$

Converge, pero linealmente, no de forma cuadrática. Una raíz múltiple cambia el comportamiento del método.

### Una semilla en la cuenca equivocada

La misma ecuación puede tener varias raíces; Newton no sabe cuál deseas. Si el problema exige la raíz de un intervalo físico, primero delimítala con signos o con la interpretación del modelo.

### Un paso demasiado agresivo

Si la tangente salta fuera de la región admisible —por ejemplo, produce una temperatura negativa, una concentración imposible o un factor de fricción fuera de rango— no aceptes el valor sin más. Usa una versión amortiguada:

$$
x_{k+1}=x_k-\\lambda\\frac{f(x_k)}{f'(x_k)},
\\qquad0<\\lambda\\leq1,
$$

o combina Newton con bisección dentro de un intervalo que conserve cambio de signo.

## Implementación mínima en MATLAB

\`\`\`matlab
f  = @(x) x.^3 - x - 1;
df = @(x) 3*x.^2 - 1;

x = 1.5;
tolX = 1e-10;
tolF = 1e-10;

for k = 1:30
    fx = f(x);
    dfx = df(x);
    if abs(dfx) < 1e-14
        error('Derivada demasiado pequeña')
    end
    xNew = x - fx/dfx;
    if abs(xNew-x) <= tolX && abs(f(xNew)) <= tolF
        x = xNew;
        break
    end
    x = xNew;
end
\`\`\`

No sustituyas la comprensión del algoritmo por \`fzero\`. La función de MATLAB puede ser útil para comprobar un resultado, pero en un examen de Métodos Numéricos interesa justificar semilla, criterio de parada y estabilidad.

Para comparar la búsqueda de raíces con funciones de MATLAB, revisa [fzero, integral y trapz](/blog/matlab-fzero-integral-trapz-ingenieria/). Si una aproximación cambia mucho al alterar los datos, el problema puede ser de condicionamiento; el artículo sobre [sistemas lineales y condicionamiento](/blog/matlab-sistemas-lineales-condicionamiento-ingenieria/) explica esa diferencia.
`;export{e as default};
