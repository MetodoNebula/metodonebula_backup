const e=`---
title: "Ecuaciones bicuadradas de 4º ESO: guía y ejercicios resueltos"
seoTitle: "Ecuaciones bicuadradas 4º ESO: ejercicios resueltos"
date: 2026-10-29
updated: 2026-11-05
description: "Aprende a resolver ecuaciones bicuadradas en 4º ESO mediante cambio de variable, restricciones y ejercicios resueltos."
tag: "ESO"
category: "Matemáticas ESO y Bachillerato"
relatedService: "/clases-particulares/matematicas-eso/"
relatedPosts: "examen-matematicas-4-eso-academicas-resuelto,ecuaciones-segundo-grado-3-eso-ejercicios-resueltos,fracciones-algebraicas-4-eso-ejercicios"
image: "/favicon.svg"
---

Una ecuación bicuadrada parece de cuarto grado, pero se resuelve como una ecuación de segundo grado si aparece \\(x^4\\), \\(x^2\\) y términos independientes.

> **Respuesta directa.** Sustituye \\(u=x^2\\). Resuelve la ecuación de segundo grado en \\(u\\), vuelve a \\(x\\) y descarta valores negativos de \\(u\\), porque \\(x^2\\) no puede ser negativo en los números reales.

## Método

Para:

$$
x^4-5x^2+4=0,
$$

tomamos \\(u=x^2\\):

$$
u^2-5u+4=0.
$$

Factorizamos \\((u-1)(u-4)=0\\). Por tanto, \\(u=1\\) o \\(u=4\\). Al volver:

$$
x^2=1\\Rightarrow x=\\pm1,\\qquad x^2=4\\Rightarrow x=\\pm2.
$$

## Cuándo no hay solución real

Si aparece \\(x^2=-3\\), no hay solución real. No escribas \\(\\pm\\sqrt{-3}\\) si el ejercicio se trabaja en reales: indica que ese valor de \\(u\\) se descarta.

## Ejemplo

$$
x^4+x^2-6=0.
$$

Con \\(u=x^2\\), queda \\(u^2+u-6=0\\), es decir \\((u+3)(u-2)=0\\). El valor \\(u=-3\\) se descarta y \\(u=2\\) da \\(x=\\pm\\sqrt2\\).

## Errores frecuentes

- Sustituir \\(u=x\\) en vez de \\(u=x^2\\).
- Olvidar las dos raíces al resolver \\(x^2=a\\).
- Aceptar una raíz negativa para \\(u\\).
- No comprobar la estructura: si aparece \\(x^3\\), no es bicuadrada.

## Ejercicios

1. \\(x^4-10x^2+9=0\\).
2. \\(x^4-4x^2=0\\).
3. \\(x^4+2x^2+5=0\\).

## Soluciones

1. \\(x=\\pm1,\\pm3\\).
2. \\(x=0,\\pm2\\).
3. No tiene soluciones reales.

En el [Campus de Método Nebula](/campus/) las ecuaciones se organizan desde segundo grado hasta bicuadradas, con ejercicios graduados y comprobaciones para elegir el método correcto.
`;export{e as default};
