const e=`---
title: "Examen de Física I de ingeniería resuelto paso a paso"
seoTitle: "Examen de Física I de ingeniería resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Física I resuelto: proyectiles, plano inclinado con rozamiento, trabajo y energía, choques, rotación, oscilaciones y estática."
tag: "Universidad"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-ingenieria/"
relatedPosts: "examen-fisica-ii-electromagnetismo-resuelto-universidad,oscilador-armonico-amortiguado-ecuaciones-diferenciales-ingenieria,examen-calculo-1-ingenieria-simulacro-resuelto,derivadas-integrales-universitarias-prueba-nivel-ejercicios-resueltos"
image: "/favicon.svg"
---

Física I de ingeniería tiene un problema de expectativas: mucha gente llega habiendo aprobado Física de 2º de Bachillerato con fórmulas memorizadas y se encuentra con una asignatura donde cada problema empieza por dibujar un diagrama de sólido libre. Lo que cambia no es el contenido, es el método. Este modelo recorre los siete bloques habituales del primer cuatrimestre.

> **Respuesta directa.** El paso que decide la nota en casi todos los problemas de Física I es el diagrama de fuerzas con los ejes elegidos antes de escribir nada. Elegir el eje $x$ paralelo al plano inclinado, y no horizontal, convierte un problema de diez minutos en uno de tres. Dibujar mal el diagrama hace que el resto del ejercicio sea irrecuperable.

## Cómo usar este modelo

Hazlo en dos horas con formulario y calculadora, usando $g=9{,}8\\ \\mathrm{m/s^2}$. Dibuja siempre, aunque te parezca obvio: en un examen corregido por apartados, el diagrama y el planteamiento suelen llevarse más puntos que el resultado numérico.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Se lanza un proyectil desde el suelo con $v_0=20\\ \\mathrm{m/s}$ y un ángulo de 30° sobre la horizontal. Calcula la altura máxima, el tiempo de vuelo y el alcance.

**Ejercicio 2 (1,5 puntos).** Un bloque de 5 kg desliza por un plano inclinado 30° con coeficiente de rozamiento cinético $\\mu=0{,}2$. Calcula la aceleración.

**Ejercicio 3 (1,5 puntos).** El bloque anterior parte del reposo y recorre 4 m por el plano. Calcula su velocidad al final del recorrido aplicando el teorema del trabajo y la energía cinética.

**Ejercicio 4 (1,5 puntos).** Un cuerpo de 2 kg que se mueve a 6 m/s choca frontalmente con otro de 4 kg en reposo y quedan unidos. Calcula la velocidad final y la energía cinética perdida.

**Ejercicio 5 (1,5 puntos).** Sobre un disco macizo de 3 kg y 0,4 m de radio, inicialmente en reposo, se aplica un momento constante de $1{,}2\\ \\mathrm{N\\cdot m}$. Calcula la aceleración angular, la velocidad angular a los 4 s y la energía cinética de rotación en ese instante.

**Ejercicio 6 (1,5 puntos).** Un cuerpo de 0,5 kg unido a un muelle de constante $k=200\\ \\mathrm{N/m}$ oscila con amplitud 0,1 m. Calcula el período, la velocidad máxima, la aceleración máxima y la energía mecánica total.

**Ejercicio 7 (1 punto).** Una barra homogénea de 4 m y 20 kg se apoya en dos soportes, uno en el extremo $A$ ($x=0$) y otro en $x=3$ m. Se coloca una masa de 10 kg en el extremo $x=4$ m. Calcula las reacciones en los dos apoyos.

---

## Soluciones paso a paso

### Ejercicio 1

Descomponemos la velocidad inicial:

$$v_{0x}=20\\cos30^\\circ\\approx17{,}32\\ \\mathrm{m/s},\\qquad v_{0y}=20\\sin30^\\circ=10\\ \\mathrm{m/s}.$$

**Altura máxima** (cuando $v_y=0$):

$$h_{\\max}=\\frac{v_{0y}^2}{2g}=\\frac{100}{19{,}6}\\approx\\mathbf{5{,}10\\ \\mathrm{m}}.$$

**Tiempo de vuelo** (el doble del tiempo de subida):

$$t=\\frac{2v_{0y}}{g}=\\frac{20}{9{,}8}\\approx\\mathbf{2{,}04\\ \\mathrm{s}}.$$

**Alcance** (movimiento uniforme en horizontal):

$$R=v_{0x}\\cdot t\\approx17{,}32\\cdot2{,}04\\approx\\mathbf{35{,}4\\ \\mathrm{m}}.$$

> En tiro parabólico los dos movimientos son independientes: uniforme en $x$ y uniformemente acelerado en $y$. Lo único que los conecta es el tiempo. Escribir las dos ecuaciones por separado desde el principio evita la mayoría de los errores.

### Ejercicio 2

Elegimos el eje $x$ **paralelo al plano** y el eje $y$ perpendicular. Así el peso se descompone y la normal queda sobre un solo eje.

$$P_x=mg\\sin30^\\circ=5\\cdot9{,}8\\cdot0{,}5=24{,}5\\ \\mathrm{N},$$
$$N=mg\\cos30^\\circ=5\\cdot9{,}8\\cdot0{,}866\\approx42{,}44\\ \\mathrm{N}.$$

Fuerza de rozamiento, opuesta al movimiento:

$$F_r=\\mu N=0{,}2\\cdot42{,}44\\approx8{,}49\\ \\mathrm{N}.$$

Segunda ley de Newton sobre el eje $x$:

$$a=\\frac{P_x-F_r}{m}=\\frac{24{,}5-8{,}49}{5}\\approx\\mathbf{3{,}20\\ \\mathrm{m/s^2}}.$$

> La normal **no** vale $mg$ en un plano inclinado. Es el error más repetido de todo el bloque de dinámica, y arrastra el valor del rozamiento y la aceleración.

### Ejercicio 3

Trabajo de cada fuerza a lo largo de los 4 m:

$$W_{\\text{peso}}=P_x\\cdot d=24{,}5\\cdot4=98\\ \\mathrm{J},\\qquad W_{\\text{roz}}=-F_r\\cdot d=-8{,}49\\cdot4\\approx-33{,}96\\ \\mathrm{J}.$$

La normal no realiza trabajo, porque es perpendicular al desplazamiento.

$$W_{\\text{neto}}\\approx64{,}04\\ \\mathrm{J}=\\Delta E_c=\\tfrac12 m v^2-0.$$

$$v=\\sqrt{\\frac{2\\cdot64{,}04}{5}}=\\sqrt{25{,}6}\\approx\\mathbf{5{,}06\\ \\mathrm{m/s}}.$$

**Comprobación por cinemática:** $v=\\sqrt{2ad}=\\sqrt{2\\cdot3{,}20\\cdot4}=\\sqrt{25{,}6}$. Coincide, como debe.

### Ejercicio 4

El choque es **perfectamente inelástico**: se conserva el momento lineal, no la energía cinética.

$$p_i=2\\cdot6+4\\cdot0=12\\ \\mathrm{kg\\,m/s}\\ \\Rightarrow\\ v_f=\\frac{12}{2+4}=\\mathbf{2\\ \\mathrm{m/s}}.$$

Energías cinéticas:

$$E_{c,i}=\\tfrac12\\cdot2\\cdot6^2=36\\ \\mathrm{J},\\qquad E_{c,f}=\\tfrac12\\cdot6\\cdot2^2=12\\ \\mathrm{J}.$$

$$\\Delta E_c=\\mathbf{-24\\ \\mathrm{J}},$$

es decir, se pierde el **66,7 %** de la energía cinética inicial, transformada en deformación y calor.

> En todo choque se conserva el momento lineal. La energía cinética solo se conserva si el choque es elástico, y el enunciado tiene que decirlo. «Quedan unidos» significa perfectamente inelástico.

### Ejercicio 5

Momento de inercia de un disco macizo respecto de su eje:

$$I=\\tfrac12 mR^2=\\tfrac12\\cdot3\\cdot0{,}4^2=\\mathbf{0{,}24\\ \\mathrm{kg\\,m^2}}.$$

$$\\alpha=\\frac{\\tau}{I}=\\frac{1{,}2}{0{,}24}=\\mathbf{5\\ \\mathrm{rad/s^2}}.$$

Partiendo del reposo, a los 4 s:

$$\\omega=\\alpha t=20\\ \\mathrm{rad/s},\\qquad E_{c,\\text{rot}}=\\tfrac12 I\\omega^2=\\tfrac12\\cdot0{,}24\\cdot400=\\mathbf{48\\ \\mathrm{J}}.$$

**Comprobación por trabajo.** El ángulo girado es $\\theta=\\tfrac12\\alpha t^2=\\tfrac12\\cdot5\\cdot16=40$ rad, y el trabajo del momento vale $W=\\tau\\theta=1{,}2\\cdot40=48$ J. Coincide con la energía cinética ganada.

### Ejercicio 6

$$\\omega=\\sqrt{\\frac{k}{m}}=\\sqrt{\\frac{200}{0{,}5}}=\\sqrt{400}=20\\ \\mathrm{rad/s}.$$

$$T=\\frac{2\\pi}{\\omega}\\approx\\mathbf{0{,}314\\ \\mathrm{s}},\\qquad f=\\frac{1}{T}\\approx3{,}18\\ \\mathrm{Hz}.$$

$$v_{\\max}=\\omega A=20\\cdot0{,}1=\\mathbf{2\\ \\mathrm{m/s}},\\qquad a_{\\max}=\\omega^2A=400\\cdot0{,}1=\\mathbf{40\\ \\mathrm{m/s^2}}.$$

$$E=\\tfrac12 kA^2=\\tfrac12\\cdot200\\cdot0{,}01=\\mathbf{1\\ \\mathrm{J}}.$$

Se puede comprobar: en el punto de equilibrio toda la energía es cinética, $\\tfrac12 m v_{\\max}^2=\\tfrac12\\cdot0{,}5\\cdot4=1$ J.

> En el movimiento armónico simple, $\\omega$ depende solo de $k$ y $m$: **no** de la amplitud. Cambiar la amplitud cambia la velocidad máxima y la energía, pero no el período. Es pregunta conceptual fija.

### Ejercicio 7

Dibujamos el diagrama de la barra con las dos reacciones verticales $N_A$ y $N_B$, el peso de la barra aplicado en su centro ($x=2$ m) y la carga de 10 kg en $x=4$ m.

**Momentos respecto de $A$** (positivos en sentido antihorario):

$$N_B\\cdot3-(20\\cdot9{,}8)\\cdot2-(10\\cdot9{,}8)\\cdot4=0.$$

$$3N_B=392+392=784\\ \\Rightarrow\\ N_B\\approx\\mathbf{261{,}3\\ \\mathrm{N}}.$$

**Equilibrio de fuerzas verticales:**

$$N_A+N_B=(20+10)\\cdot9{,}8=294\\ \\Rightarrow\\ N_A\\approx\\mathbf{32{,}7\\ \\mathrm{N}}.$$

El resultado tiene sentido físico: la carga está pasado el apoyo $B$, así que casi todo el peso recae sobre él y el apoyo $A$ apenas sostiene nada. Si la masa fuera algo mayor, $N_A$ se volvería negativa, lo que significaría que la barra volcaría.

> Elegir como centro de momentos un punto donde actúa una incógnita la elimina de la ecuación. Es el truco que convierte un sistema de dos ecuaciones en dos ecuaciones de una incógnita cada una.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Tiro parabólico | 1,5 |
| 2 | Dinámica en plano inclinado con rozamiento | 1,5 |
| 3 | Teorema del trabajo y la energía | 1,5 |
| 4 | Conservación del momento lineal | 1,5 |
| 5 | Dinámica de rotación | 1,5 |
| 6 | Movimiento armónico simple | 1,5 |
| 7 | Estática y equilibrio de momentos | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicios 2 y 7.** Si el problema es el diagrama de fuerzas, dedícale una sesión entera a dibujar sin resolver: diez enunciados, solo diagramas y ejes.
- **Ejercicio 3.** Si no distingues cuándo usar energía y cuándo cinemática, quédate con esta regla: si el enunciado no pregunta por el tiempo, casi siempre es más corto por energía.
- **Ejercicio 4.** Repasa en qué choques se conserva la energía cinética y en cuáles no, con el enunciado delante.
- **Ejercicio 6.** Vuelve a [el oscilador armónico y las ecuaciones diferenciales](/blog/oscilador-armonico-amortiguado-ecuaciones-diferenciales-ingenieria/), que conecta este bloque con Cálculo.
- **Si el cálculo te frena más que la física**, haz [la prueba de nivel de derivadas e integrales](/blog/derivadas-integrales-universitarias-prueba-nivel-ejercicios-resueltos/).

## Siguiente paso

Si los errores se repiten en el planteamiento y no en las cuentas, el bloque a cerrar es el diagrama de sólido libre, y conviene hacerlo antes del parcial porque se arrastra a Mecánica, a Resistencia de Materiales y a Teoría de Máquinas. En [clases particulares de Física para ingeniería](/clases-particulares/fisica-ingenieria/) se trabaja exactamente ese paso, con los problemas de tu asignatura.
`;export{e as default};
