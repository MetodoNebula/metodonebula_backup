const e=`---
title: "Equilibrio químico: Kc, Kp y Le Châtelier con ejercicios universitarios"
seoTitle: "Equilibrio químico: Kc, Kp y Le Châtelier con ejercicios resueltos"
date: "2026-11-25"
updated: "2026-11-25"
description: "Guía de equilibrio químico para universidad: cómo calcular Kc y Kp, usar el cociente de reacción y predecir desplazamientos con Le Châtelier."
tag: "Química universitaria"
category: "Química"
relatedService: "/clases-particulares/quimica/"
relatedPosts: "estequiometria-universitaria-ejercicios-resueltos,cinetica-quimica-orden-reaccion-arrhenius-ejercicios-resueltos,disoluciones-tampon-henderson-hasselbalch-ejercicios-resueltos"
image: "/favicon.svg"
---

Los problemas de equilibrio químico dejan de parecer una colección de casos cuando separas tres preguntas: cómo se escribe la constante, hacia dónde evolucionará una mezcla y qué cambio externo estás aplicando. Kc, Kp, Q y el principio de Le Châtelier responden a preguntas relacionadas, pero no intercambiables.

> **Respuesta directa.** Kc describe la composición de equilibrio en concentraciones; Q describe la composición de la mezcla en este instante. Compara ambos: si $Q<K$, la reacción avanza hacia productos; si $Q>K$, evoluciona hacia reactivos.

## Escribe la reacción antes de usar una fórmula

Para:

$$
aA+bB\\rightleftharpoons cC+dD,
$$

la constante de equilibrio en concentración es:

$$
K_c=\\frac{[C]^c[D]^d}{[A]^a[B]^b}.
$$

Los exponentes salen de los coeficientes estequiométricos, no de las cargas ni de una regla de memoria. Las sustancias sólidas puras y los líquidos puros no aparecen en esta expresión: su actividad se toma como constante.

## Ejercicio 1: calcular Kc a partir de concentraciones

Considera:

$$
N_2O_4(g)\\rightleftharpoons 2NO_2(g).
$$

Si en equilibrio $[N_2O_4]=0{,}20\\,\\text{M}$ y $[NO_2]=0{,}60\\,\\text{M}$, entonces:

$$
K_c=\\frac{[NO_2]^2}{[N_2O_4]}=\\frac{(0{,}60)^2}{0{,}20}=1{,}8.
$$

El resultado no exige decir que «hay más productos» en cualquier situación. La interpretación correcta depende de la reacción tal como está escrita y de las condiciones de temperatura.

## Cociente de reacción: decidir el sentido de evolución

La misma expresión se usa para $Q_c$, pero se sustituyen las concentraciones actuales, que todavía pueden no ser de equilibrio.

Para la reacción anterior, si una mezcla tiene $[N_2O_4]=0{,}40$ M y $[NO_2]=0{,}20$ M:

$$
Q_c=\\frac{(0{,}20)^2}{0{,}40}=0{,}10.
$$

Como $Q_c<K_c$, faltan productos respecto al equilibrio: la reacción neta avanza hacia la derecha hasta que $Q_c=K_c$.

## Tabla ICE: una herramienta, no un ritual

Cuando el problema da concentraciones iniciales y pide las de equilibrio, organiza los datos como Inicial–Cambio–Equilibrio. Para:

$$
H_2(g)+I_2(g)\\rightleftharpoons 2HI(g),
$$

si reaccionan $x$ moles por litro de $H_2$ e $I_2$, los cambios son $-x$, $-x$ y $+2x$. Después se sustituyen las expresiones de equilibrio en $K_c$.

La parte decisiva es que los signos y los coeficientes respeten la ecuación ajustada. No rellenes una tabla ICE si $Q$ ya permite responder lo que pregunta el enunciado.

## Kp y su relación con Kc

En equilibrios gaseosos también puedes trabajar con presiones parciales:

$$
K_p=K_c(RT)^{\\Delta n},
$$

donde $\\Delta n$ es el número de moles gaseosos de productos menos el de reactivos. Solo cuentan especies gaseosas. Si $\\Delta n=0$, $K_p=K_c$ en unidades coherentes.

## Le Châtelier: predice el cambio con precisión

El principio de Le Châtelier ayuda a anticipar la respuesta de un equilibrio a una perturbación.

- Añadir un reactivo: la reacción neta tiende a consumirlo.
- Retirar un producto: la reacción neta tiende a reponerlo.
- Aumentar presión en gases: favorece el lado con menos moles gaseosos, si hay diferencia.
- Cambiar temperatura: modifica el valor de $K$; trátala como calor reactivo o producto según la reacción.
- Añadir catalizador: acelera la llegada al equilibrio, pero no desplaza su composición ni cambia $K$.

El último punto es un clásico de examen: velocidad de reacción y posición de equilibrio no son la misma pregunta.

## Errores habituales

- Invertir numerador y denominador al copiar la reacción.
- Usar concentraciones iniciales para calcular $K$.
- Incluir sólidos puros en la expresión.
- Afirmar que un catalizador «favorece productos».
- Aplicar Le Châtelier a la temperatura sin considerar si la reacción es exotérmica o endotérmica.

Para consolidar los balances de materia que aparecen en estas tablas, repasa [estequiometría universitaria con ejercicios resueltos](/blog/estequiometria-universitaria-ejercicios-resueltos/). Si necesitas preparar Química General, Ingeniería Química o Ciencias de la Salud, tienes [clases particulares de Química](/clases-particulares/quimica/) adaptadas a la asignatura y al tipo de examen.
`;export{e as default};
