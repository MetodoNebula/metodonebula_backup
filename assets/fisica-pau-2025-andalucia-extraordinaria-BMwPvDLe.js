const e=`---
title: Física · PAU 2025 · Extraordinaria · Andalucía — examen resuelto
seoTitle: PAU Física Andalucía 2025 · Extraordinaria resuelta paso a paso
date: 2025-06-01
updated: 2026-11-05
description: Examen de Física de Andalucía 2025 · Extraordinaria resuelto paso a paso para 2.º de Bachillerato.
tag: Física PAU
category: Selectividad
relatedService: "/preparacion-examenes/fisica-selectividad/"
---

> **Sobre este modelo.** Los enunciados están elaborados en el formato, el nivel y los bloques de la prueba oficial de Física de Andalucía (2025 en la convocatoria extraordinaria), pero no son una transcripción literal de ese examen. Los enunciados originales y sus criterios de corrección los publica la administración de tu comunidad y la universidad coordinadora: aquí tienes [cómo localizar tu modelo oficial](/blog/pau-ebau-evau-selectividad-modelo-oficial/).

## Ejercicio 1

### Enunciado

Discuta razonadamente si son verdaderas o falsas:

**(i)** Si se realiza trabajo sobre una partícula, su energía cinética aumenta.
**(ii)** Las fuerzas conservativas siempre realizan trabajo nulo.

### Solución explicada

**(i) FALSA.**
El teorema de la energía cinética dice que es el **trabajo neto** el que iguala a $\\Delta E_c$: $W_{neto}=\\Delta E_c$. Si el trabajo (neto) es negativo (fuerza que se opone al movimiento, p. ej. un frenado), la energía cinética **disminuye**. Sólo aumenta si el trabajo neto es positivo.

**(ii) FALSA.**
Una fuerza conservativa realiza trabajo $W=-\\Delta E_p$, que en general es distinto de cero (p. ej. la gravedad al caer un cuerpo hace trabajo positivo). El trabajo de una fuerza conservativa es nulo **sólo** a lo largo de una trayectoria cerrada, o entre puntos de igual energía potencial.

## Ejercicio 2

### Enunciado

Dos masas puntuales de $200\\ \\text{kg}$ están en $A(0,-3)\\ \\text{m}$ y $B(0,3)\\ \\text{m}$.

**(i)** El campo gravitatorio en $C(4,0)\\ \\text{m}$ (apoyándose en un esquema).
**(ii)** La fuerza sobre una masa de $3\\ \\text{kg}$ situada en el origen.


### Esquema para el apartado gráfico

![Esquema de líneas de campo eléctrico y de campo magnético alrededor de un conductor](/assets/latex/pau-fisica-fields.svg)
### Solución explicada

**(i) Campo en $C(4,0)$.**
Cada masa dista de $C$: $r=\\sqrt{4^2+3^2}=5\\ \\text{m}$. Módulo de cada campo:
$$g_A=g_B=\\dfrac{G\\,m}{r^2}=\\dfrac{6{,}67\\cdot10^{-11}\\cdot200}{25}=5{,}34\\cdot10^{-10}\\ \\text{N}\\cdot\\text{kg}^{-1}$$
Los campos apuntan de $C$ hacia cada masa. Por simetría las componentes $y$ se cancelan y sólo queda componente $x$ (hacia el origen, es decir $-x$). El coseno del ángulo con el eje $x$ es $4/5$:
$$\\vec g = -2\\,g_A\\dfrac{4}{5}\\,\\vec i = -2\\cdot5{,}34\\cdot10^{-10}\\cdot0{,}8\\,\\vec i = -8{,}54\\cdot10^{-10}\\,\\vec i\\ \\text{N}\\cdot\\text{kg}^{-1}$$

**(ii) Fuerza sobre $3\\ \\text{kg}$ en el origen.**
El origen equidista de ambas masas ($3\\ \\text{m}$), situadas simétricamente sobre el eje $y$. Los dos campos son iguales y opuestos, de modo que el campo resultante es nulo:
$$\\vec g(0,0)=\\vec 0\\ \\Rightarrow\\ \\vec F = m\\,\\vec g = \\vec 0\\ \\text{N}$$

## Ejercicio 3

### Enunciado

Un satélite de $1400\\ \\text{kg}$ en órbita circular tarda un día y medio en dar una vuelta a la Tierra.

**(i)** El radio de la órbita.
**(ii)** La velocidad mínima que hay que suministrarle para que abandone el campo gravitatorio terrestre desde esa órbita.

### Solución explicada

**(i) Radio de la órbita (3.ª ley de Kepler).**
$$T^2=\\dfrac{4\\pi^2 r^3}{G M_T}\\ \\Rightarrow\\ r=\\sqrt[3]{\\dfrac{G M_T T^2}{4\\pi^2}}=\\sqrt[3]{\\dfrac{6{,}67\\cdot10^{-11}\\cdot5{,}98\\cdot10^{24}\\,(1{,}296\\cdot10^{5})^2}{4\\pi^2}}$$
$$r = 5{,}54\\cdot10^{7}\\ \\text{m}$$

**(ii) Velocidad para escapar desde la órbita.**
La velocidad de escape desde el radio $r$ es:
$$v_{esc}=\\sqrt{\\dfrac{2 G M_T}{r}}=\\sqrt{\\dfrac{2\\cdot6{,}67\\cdot10^{-11}\\cdot5{,}98\\cdot10^{24}}{5{,}54\\cdot10^{7}}}=3{,}80\\cdot10^{3}\\ \\text{m}\\cdot\\text{s}^{-1}$$
La velocidad orbital es $v_{orb}=\\sqrt{G M_T/r}=2{,}68\\cdot10^{3}\\ \\text{m}\\cdot\\text{s}^{-1}$, de modo que el incremento necesario es $\\Delta v=v_{esc}-v_{orb}=1{,}11\\cdot10^{3}\\ \\text{m}\\cdot\\text{s}^{-1}$.

## Ejercicio 4

### Enunciado

Discuta la veracidad:

**(i)** Si no existe flujo magnético a través de una superficie, no existe campo magnético en esa región.
**(ii)** Si el flujo magnético es muy grande, la f.e.m. inducida en una espira será también muy grande.

### Solución explicada

**(i) FALSA.**
El flujo es $\\phi=B S\\cos\\theta$. Puede ser cero con $B\\ne0$: por ejemplo si el campo es paralelo a la superficie ($\\theta=90^\\circ$, $\\cos\\theta=0$), o si las líneas que entran son iguales a las que salen (flujo neto nulo en una superficie cerrada). Flujo nulo no implica campo nulo.

**(ii) FALSA.**
La f.e.m. inducida depende de la **variación** del flujo con el tiempo, $\\varepsilon=-d\\phi/dt$, no de su valor. Un flujo muy grande pero constante no induce ninguna f.e.m.; una pequeña variación rápida sí puede inducir una f.e.m. apreciable.

## Ejercicio 5

### Enunciado

Dos conductores rectilíneos muy largos son paralelos al eje $OZ$. El primero pasa por $A(0,1)\\ \\text{m}$ con $1\\ \\text{A}$ y el segundo por $B(0,4)\\ \\text{m}$ con $2\\ \\text{A}$, ambos hacia $+z$.

**(i)** El campo magnético total en $C(0,3)\\ \\text{m}$ (con esquema).
**(ii)** La fuerza por unidad de longitud sobre el conductor de $2\\ \\text{A}$.


### Esquema para el apartado gráfico

![Esquema de líneas de campo eléctrico y de campo magnético alrededor de un conductor](/assets/latex/pau-fisica-fields.svg)
### Solución explicada

**(i) Campo en $C(0,3)$.**
Hilo 1 dista $r_1=|3-1|=2\\ \\text{m}$; $C$ está en $+y$ respecto al hilo. Con $\\vec I\\parallel+z$, el campo en $C$ apunta en $-x$:
$$B_1=\\dfrac{\\mu_0 I_1}{2\\pi r_1}=\\dfrac{4\\pi\\cdot10^{-7}\\cdot1}{2\\pi\\cdot2}=1{,}0\\cdot10^{-7}\\ \\text{T}\\ \\Rightarrow\\ \\vec B_1=-1{,}0\\cdot10^{-7}\\,\\vec i\\ \\text{T}$$
Hilo 2 dista $r_2=|3-4|=1\\ \\text{m}$; $C$ está en $-y$ respecto al hilo. El campo en $C$ apunta en $+x$:
$$B_2=\\dfrac{\\mu_0 I_2}{2\\pi r_2}=\\dfrac{4\\pi\\cdot10^{-7}\\cdot2}{2\\pi\\cdot1}=4{,}0\\cdot10^{-7}\\ \\text{T}\\ \\Rightarrow\\ \\vec B_2=+4{,}0\\cdot10^{-7}\\,\\vec i\\ \\text{T}$$
$$\\vec B_C=(-1{,}0+4{,}0)\\cdot10^{-7}\\,\\vec i=3{,}0\\cdot10^{-7}\\,\\vec i\\ \\text{T}$$

**(ii) Fuerza por unidad de longitud sobre el hilo de $2\\ \\text{A}$.**
Distancia entre hilos $d=|4-1|=3\\ \\text{m}$. Corrientes paralelas (mismo sentido) $\\Rightarrow$ atracción:
$$\\dfrac{F}{\\ell}=\\dfrac{\\mu_0 I_1 I_2}{2\\pi d}=\\dfrac{4\\pi\\cdot10^{-7}\\cdot1\\cdot2}{2\\pi\\cdot3}=1{,}33\\cdot10^{-7}\\ \\text{N}\\cdot\\text{m}^{-1}$$
dirigida hacia el hilo 1 (sentido $-y$).

## Ejercicio 6

### Enunciado

Una carga $q_1=2\\cdot10^{-9}\\ \\text{C}$ está fija en el origen y $q_2=-4\\cdot10^{-9}\\ \\text{C}$ en $A(2,0)\\ \\text{m}$.

**(i)** El campo eléctrico de ambas cargas en $B(4,0)\\ \\text{m}$.
**(ii)** El trabajo de las fuerzas del campo para trasladar $q_3=1\\cdot10^{-9}\\ \\text{C}$ desde $B$ hasta $C(0,4)\\ \\text{m}$; interprete el signo.

### Solución explicada

**(i) Campo en $B(4,0)$.**
De $q_1$ (origen) a $B$: $r=4\\ \\text{m}$, campo hacia $+x$:
$$E_1=K\\dfrac{q_1}{4^2}=9\\cdot10^{9}\\dfrac{2\\cdot10^{-9}}{16}=1{,}125\\ \\text{N}\\cdot\\text{C}^{-1}\\ (+x)$$
De $q_2$ (en $(2,0)$, negativa) a $B$: $r=2\\ \\text{m}$, campo hacia la carga, es decir $-x$:
$$E_2=K\\dfrac{|q_2|}{2^2}=9\\cdot10^{9}\\dfrac{4\\cdot10^{-9}}{4}=9{,}0\\ \\text{N}\\cdot\\text{C}^{-1}\\ (-x)$$
$$\\vec E_B=(1{,}125-9{,}0)\\,\\vec i=-7{,}88\\,\\vec i\\ \\text{N}\\cdot\\text{C}^{-1}$$

**(ii) Trabajo de $B$ a $C$.**
Potencial en $B$ (distancias $4$ y $2\\ \\text{m}$):
$$V_B=K\\dfrac{q_1}{4}+K\\dfrac{q_2}{2}=9\\cdot10^{9}\\!\\left(\\dfrac{2\\cdot10^{-9}}{4}+\\dfrac{-4\\cdot10^{-9}}{2}\\right)=-13{,}5\\ \\text{V}$$
Potencial en $C(0,4)$ (distancia a $q_1$ es $4\\ \\text{m}$; a $q_2$ es $\\sqrt{2^2+4^2}=\\sqrt{20}=4{,}47\\ \\text{m}$):
$$V_C=9\\cdot10^{9}\\!\\left(\\dfrac{2\\cdot10^{-9}}{4}+\\dfrac{-4\\cdot10^{-9}}{4{,}47}\\right)=-3{,}55\\ \\text{V}$$
$$W_{B\\to C}=q_3\\,(V_B-V_C)=10^{-9}\\,(-13{,}5-(-3{,}55))=-9{,}95\\cdot10^{-9}\\ \\text{J}$$
El trabajo del campo es **negativo**: el campo se opone al desplazamiento de $q_3$ de $B$ a $C$ (habría que aportar energía externa para moverla).

## Ejercicio 7

### Enunciado

Razone, apoyándose en un trazado de rayos, si es verdadera o falsa la afirmación: 'un espejo esférico convexo puede producir una imagen virtual con un aumento lateral mayor que la unidad'.


### Esquema para el apartado gráfico

![Trazado de rayos para una lente divergente y un espejo cóncavo](/assets/latex/pau-fisica-optics.svg)
### Solución explicada

**Afirmación FALSA.**
Un espejo convexo forma, para cualquier objeto real, una imagen **virtual, derecha y de menor tamaño** ($|M|<1$).

Trazado de rayos: el rayo paralelo al eje se refleja divergiendo como si viniera del foco (virtual, detrás del espejo); el rayo dirigido al centro de curvatura se refleja sobre sí mismo. Las prolongaciones de los rayos reflejados se cortan detrás del espejo, dando una imagen más pequeña que el objeto y situada entre el espejo y el foco.

Por tanto el aumento lateral cumple siempre $0<M<1$; **nunca** puede ser mayor que la unidad.

## Ejercicio 8

### Enunciado

Un haz monocromático pasa del aire al agua y su longitud de onda cambia de $700$ a $525\\ \\text{nm}$.

**(i)** La frecuencia del haz.
**(ii)** El índice de refracción del agua.
**(iii)** Su velocidad de propagación en el agua.

### Solución explicada

**(i) Frecuencia.**
La frecuencia no cambia al pasar de un medio a otro; en el aire $v\\approx c$:
$$f=\\dfrac{c}{\\lambda_{aire}}=\\dfrac{3\\cdot10^{8}}{700\\cdot10^{-9}}=4{,}29\\cdot10^{14}\\ \\text{Hz}$$

**(ii) Índice de refracción del agua.**
Como $f$ es constante, $n=\\dfrac{\\lambda_{aire}}{\\lambda_{agua}}$:
$$n_{agua}=\\dfrac{700}{525}=1{,}33$$

**(iii) Velocidad en el agua.**
$$v=\\dfrac{c}{n_{agua}}=\\dfrac{3\\cdot10^{8}}{1{,}33}=2{,}25\\cdot10^{8}\\ \\text{m}\\cdot\\text{s}^{-1}$$
(equivalente a $v=\\lambda_{agua}\\,f$).

## Ejercicio 9

### Enunciado

La ecuación de una onda en una cuerda tensa es $y(x,t)=10\\sin(25t-15x)$ (SI).

**(i)** La velocidad de propagación.
**(ii)** La velocidad de oscilación en $x=0\\ \\text{m}$ y $t=5\\ \\text{s}$.
**(iii)** La diferencia de fase entre dos puntos separados $2\\ \\text{m}$ en el mismo instante.

### Solución explicada

**(i) Velocidad de propagación.**
$$v=\\dfrac{\\omega}{k}=\\dfrac{25}{15}=1{,}67\\ \\text{m}\\cdot\\text{s}^{-1}$$

**(ii) Velocidad de oscilación en $x=0$, $t=5\\ \\text{s}$.**
$$v_y=\\dfrac{\\partial y}{\\partial t}=10\\cdot25\\cos(25t-15x)=250\\cos(25t-15x)$$
En $x=0$, $t=5\\ \\text{s}$: $v_y=250\\cos(125)$. Con $125\\ \\text{rad}$ (reducido, $\\cos125\\approx0{,}788$):
$$v_y=250\\cdot0{,}788\\approx1{,}97\\cdot10^{2}\\ \\text{m}\\cdot\\text{s}^{-1}$$

**(iii) Diferencia de fase para $\\Delta x=2\\ \\text{m}$.**
$$\\Delta\\varphi=k\\,\\Delta x=15\\cdot2=30\\ \\text{rad}$$

## Ejercicio 10

### Enunciado

Un mesón tiene masa $274$ veces la del electrón. Si ambas partículas tienen la misma longitud de onda de De Broglie, determine:

**(i)** La relación entre sus velocidades.
**(ii)** La relación entre sus energías cinéticas.

### Solución explicada

**(i) Relación de velocidades.**
La longitud de onda de De Broglie es $\\lambda=h/(mv)$. Si $\\lambda_{mes}=\\lambda_e$, entonces $m_{mes}v_{mes}=m_e v_e$ (igual cantidad de movimiento):
$$\\dfrac{v_e}{v_{mes}}=\\dfrac{m_{mes}}{m_e}=274$$
El electrón se mueve $274$ veces más rápido que el mesón.

**(ii) Relación de energías cinéticas.**
Con el mismo momento $p$, $E_c=\\dfrac{p^2}{2m}$, luego $E_c\\propto1/m$:
$$\\dfrac{E_{c,e}}{E_{c,mes}}=\\dfrac{m_{mes}}{m_e}=274$$
La energía cinética del electrón es $274$ veces la del mesón.

## Ejercicio 11

### Enunciado

**(i)** Determine la energía de enlace del isótopo $^{3}_{2}\\text{He}$.
**(ii)** Sabiendo que la energía de enlace por nucleón del $^{4}_{2}\\text{He}$ es $6{,}83\\ \\text{MeV/nucleón}$, razone cuál es más estable.

### Solución explicada

**(i) Energía de enlace del $^{3}_{2}\\text{He}$.**
El $^{3}_{2}\\text{He}$ tiene $2$ protones y $1$ neutrón. Defecto de masa:
$$\\Delta m = (2m_p+m_n)-m(^{3}\\text{He}) = (2\\cdot1{,}007276+1{,}008665)-3{,}016029 = 7{,}188\\cdot10^{-3}\\ \\text{u}$$
$$\\Delta m = 7{,}188\\cdot10^{-3}\\cdot1{,}66\\cdot10^{-27} = 1{,}193\\cdot10^{-29}\\ \\text{kg}$$
$$E_{enlace}=\\Delta m\\,c^2 = 1{,}193\\cdot10^{-29}\\cdot(3\\cdot10^{8})^2 = 1{,}07\\cdot10^{-12}\\ \\text{J} = 6{,}71\\ \\text{MeV}$$

**(ii) Comparación de estabilidad.**
La energía de enlace **por nucleón** del $^{3}_{2}\\text{He}$ es:
$$\\dfrac{E_{enlace}}{A}=\\dfrac{6{,}71}{3}=2{,}24\\ \\text{MeV/nucleón}$$
Como $2{,}24\\ \\text{MeV/nucleón} < 6{,}83\\ \\text{MeV/nucleón}$, el $^{4}_{2}\\text{He}$ está **más fuertemente ligado** y es **más estable** que el $^{3}_{2}\\text{He}$.

## Ejercicio 12

### Enunciado

Un núcleo de plutonio-239 tiene masa $239{,}05\\ \\text{u}$ y periodo de semidesintegración $24200\\ \\text{años}$.

**(i)** La constante de desintegración.
**(ii)** La actividad de una muestra de $1\\ \\text{mg}$.
**(iii)** El tiempo para que quede el $25\\%$ de los núcleos.

### Solución explicada

**(i) Constante de desintegración.**
$$\\lambda=\\dfrac{\\ln 2}{T_{1/2}}=\\dfrac{0{,}693}{24200\\cdot365\\cdot24\\cdot3600}=9{,}08\\cdot10^{-13}\\ \\text{s}^{-1}$$

**(ii) Actividad de $1\\ \\text{mg}$.**
Número de núcleos:
$$N=\\dfrac{m}{M}N_A=\\dfrac{10^{-3}}{239{,}05}\\cdot6{,}02\\cdot10^{23}=2{,}52\\cdot10^{18}\\ \\text{núcleos}$$
$$A=\\lambda N=9{,}08\\cdot10^{-13}\\cdot2{,}52\\cdot10^{18}=2{,}29\\cdot10^{6}\\ \\text{Bq}$$

**(iii) Tiempo para el $25\\%$.**
$N=0{,}25\\,N_0=\\left(\\tfrac12\\right)^2 N_0$ corresponde a **dos periodos**:
$$t=2\\,T_{1/2}=2\\cdot24200=48400\\ \\text{años}$$
`;export{e as default};
