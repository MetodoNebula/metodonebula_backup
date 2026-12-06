const e=`---
title: "Leyes de Newton en ESO: el diagrama que convierte fuerzas en una ecuación con sentido"
seoTitle: "Leyes de Newton en ESO: fuerzas y diagramas"
date: "2026-10-26"
updated: "2026-11-05"
description: "Aprende las leyes de Newton en ESO con diagramas de fuerzas, resultante, rozamiento, peso, normal y ejercicios resueltos."
tag: "Física ESO"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-eso/"
relatedPosts: "ley-hooke-muelles-4-eso-ejercicios,energia-mecanica-rozamiento-4-eso-problemas,plano-inclinado-1-bachillerato-ejercicios-resueltos"
image: "/assets/latex/forces-free-body.svg"
---

La segunda ley de Newton no empieza con $F=ma$. Empieza aislando el cuerpo y decidiendo qué interacciones actúan sobre él. Sin ese diagrama, los signos se convierten en adivinanzas.

> **Respuesta directa.** La aceleración tiene la dirección de la fuerza resultante: $\\sum\\vec F=m\\vec a$. Si las fuerzas se equilibran, la aceleración es cero; el objeto puede estar quieto o moverse con velocidad constante.

![Diagrama de cuerpo libre con peso, normal, fuerza aplicada y rozamiento](/assets/latex/forces-free-body.svg)

## Primera ley: equilibrio no significa reposo

Si:

$$
\\sum\\vec F=0,
$$

entonces $a=0$. La velocidad no cambia. Un cuerpo en movimiento puede estar en equilibrio dinámico.

## Segunda ley

En un eje:

$$
\\sum F_x=ma_x.
$$

Antes de sustituir, elige el sentido positivo. Las fuerzas opuestas aparecen con signo contrario por la geometría, no porque “el rozamiento siempre sea negativo”.

## Tercera ley

Las fuerzas de acción y reacción:

- tienen igual módulo;
- sentidos opuestos;
- actúan sobre cuerpos distintos;
- pertenecen a la misma interacción.

Peso y normal no forman un par de acción y reacción porque actúan sobre el mismo cuerpo y proceden de interacciones diferentes.

## Fuerzas habituales

- Peso: $P=mg$, vertical hacia abajo.
- Normal: perpendicular a la superficie.
- Rozamiento: se opone al deslizamiento o a su tendencia.
- Tensión: a lo largo de la cuerda.
- Fuerza elástica: $F=-kx$ en el modelo de Hooke.

La normal no es siempre igual al peso.

## Ejemplo resuelto

Una caja de 5 kg recibe 20 N hacia la derecha y sufre 5 N de rozamiento hacia la izquierda:

$$
F_{\\rm R}=20-5=15\\ \\mathrm{N}.
$$

$$
a=\\frac{F_{\\rm R}}m=\\frac{15}{5}=3\\ \\mathrm{m/s^2}.
$$

Verticalmente, si no acelera:

$$
N-mg=0\\Rightarrow N=mg.
$$

## Plano inclinado

El peso se descompone:

$$
P_\\parallel=mg\\sin\\theta,
\\qquad
P_\\perp=mg\\cos\\theta.
$$

Conviene elegir ejes paralelo y perpendicular al plano. Así la normal aparece solo en el eje perpendicular.

## Por qué la normal puede cambiar

La normal es la respuesta de contacto de una superficie, no una fuerza de valor fijo. En un ascensor que acelera hacia arriba:

$$
N-mg=ma\\quad\\Rightarrow\\quad N=m(g+a),
$$

por lo que la lectura de una báscula aumenta. Si el ascensor acelera hacia abajo, $N=m(g-a)$ y la lectura disminuye. El peso $mg$ no ha cambiado: cambia la fuerza que ejerce el suelo. Este ejemplo separa dos ideas que suelen confundirse.

## Del diagrama a una predicción

Supón ahora que la caja del ejemplo recibe la misma fuerza de 20 N, pero su masa se duplica y el rozamiento permanece en 5 N. La resultante sigue siendo 15 N, mientras que:

$$
a=\\frac{15}{10}=1.5\\ \\mathrm{m/s^2}.
$$

Duplicar la masa reduce a la mitad la aceleración solo porque la resultante se ha mantenido. Si el rozamiento también dependiera de la normal y cambiase, habría que recalcularlo antes de aplicar la segunda ley.

Una respuesta rigurosa distingue siempre datos, modelo y conclusión: primero identifica fuerzas, después calcula la resultante y al final interpreta el signo de la aceleración. Así es posible anticipar si el objeto acelera, frena o conserva su velocidad.

## Errores frecuentes

- Dibujar fuerzas que el cuerpo ejerce sobre otros.
- Añadir una “fuerza del movimiento”.
- Igualar normal y peso en cualquier situación.
- Sumar módulos sin considerar direcciones.
- Colocar acción y reacción en el mismo diagrama.

## Procedimiento

1. Aísla un solo cuerpo.
2. Dibuja interacciones reales.
3. Elige ejes.
4. Proyecta fuerzas.
5. Aplica Newton por eje.
6. Comprueba unidad, signo y sentido.

El campus de Método Nebula trabaja fuerzas y dinámica desde diagramas hasta problemas graduados de ESO y Bachillerato. Contacta para detectar si el bloqueo está en el dibujo, el álgebra o la interpretación.
`;export{e as default};
