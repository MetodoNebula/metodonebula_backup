const e=`---
title: Física · PAU 2026 · Madrid — examen resuelto
seoTitle: PAU Física Madrid 2026 resuelta paso a paso
date: 2026-06-01
updated: 2026-11-05
description: Examen de Física de Madrid 2026 resuelto paso a paso para 2.º de Bachillerato.
tag: Física PAU
category: Selectividad
relatedService: "/preparacion-examenes/fisica-selectividad/"
---

> **Sobre este modelo.** Los enunciados están elaborados en el formato, el nivel y los bloques de la prueba oficial de Física de Madrid (2026), pero no son una transcripción literal de ese examen. Los enunciados originales y sus criterios de corrección los publica la administración de tu comunidad y la universidad coordinadora: aquí tienes [cómo localizar tu modelo oficial](/blog/pau-ebau-evau-selectividad-modelo-oficial/).

## Ejercicio 1

### Enunciado

El satélite Hope orbita Marte en una elipse. Periodo $T=53\\ \\text{h}$; distancia mínima (periastro) al centro de Marte $r_{peri}=23000\\ \\text{km}$ y máxima (apoastro) $r_{apo}=45000\\ \\text{km}$. Masa del satélite $m=1350\\ \\text{kg}$ y momento angular $L=4{,}86\\cdot10^{13}\\ \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$.

**(a)** La masa de Marte.
**(b)** La velocidad en el apoastro y en el periastro.
**(c)** La energía del satélite en la órbita.

### Solución explicada

**(a) Masa de Marte (3.ª ley de Kepler).**
Semieje mayor: $a = \\dfrac{r_{peri}+r_{apo}}{2} = \\dfrac{2{,}3\\cdot10^{7}+4{,}5\\cdot10^{7}}{2} = 3{,}40\\cdot10^{7}\\ \\text{m}$.
$$T^2 = \\dfrac{4\\pi^2 a^3}{G M}\\ \\Rightarrow\\ M = \\dfrac{4\\pi^2 a^3}{G T^2} = \\dfrac{4\\pi^2 (3{,}40\\cdot10^{7})^3}{6{,}67\\cdot10^{-11}(1{,}908\\cdot10^{5})^2} = 6{,}39\\cdot10^{23}\\ \\text{kg}$$

**(b) Velocidades (conservación de $L$).**
En apoastro y periastro $\\vec{r}\\perp\\vec{v}$, luego $L = m\\,r\\,v$:
$$v_{apo} = \\dfrac{L}{m\\,r_{apo}} = \\dfrac{4{,}86\\cdot10^{13}}{1350\\cdot4{,}5\\cdot10^{7}} = 800\\ \\text{m}\\cdot\\text{s}^{-1}$$
$$v_{peri} = \\dfrac{L}{m\\,r_{peri}} = \\dfrac{4{,}86\\cdot10^{13}}{1350\\cdot2{,}3\\cdot10^{7}} = 1{,}57\\cdot10^{3}\\ \\text{m}\\cdot\\text{s}^{-1}$$

**(c) Energía mecánica.**
$$E_m = -\\dfrac{G M m}{2a} = -\\dfrac{6{,}67\\cdot10^{-11}\\cdot6{,}39\\cdot10^{23}\\cdot1350}{2\\cdot3{,}40\\cdot10^{7}} = -8{,}46\\cdot10^{8}\\ \\text{J}$$

## Ejercicio 2

### Enunciado

Un espejo esférico cóncavo tiene radio de curvatura $30\\ \\text{cm}$; un objeto de $5\\ \\text{cm}$ de altura se sitúa a $40\\ \\text{cm}$ del espejo.

**(a)** La posición y el tamaño de la imagen.
**(b)** El diagrama de rayos.
**(c)** La posición del objeto para que la imagen sea invertida y del mismo tamaño.

### Solución explicada

**(a) Posición y tamaño (convenio de signos: luz incidente hacia $-$).**
Ecuación del espejo $\\dfrac{1}{s'}+\\dfrac{1}{s}=\\dfrac{2}{R}$:
$$\\dfrac{1}{s'} = \\dfrac{2}{R}-\\dfrac{1}{s} = \\dfrac{2}{-30}-\\dfrac{1}{-40} = -\\dfrac{1}{24}\\ \\Rightarrow\\ s' = -24\\ \\text{cm}$$
Imagen a $24\\ \\text{cm}$ delante del espejo (real). Aumento lateral:
$$M = -\\dfrac{s'}{s} = -\\dfrac{-24}{-40} = -0{,}6\\ \\Rightarrow\\ y' = M\\,y = -3\\ \\text{cm}$$
El signo negativo indica imagen **invertida** (y real, por estar $s'<0$, del lado del objeto).

**(b) Diagrama de rayos.**
Con el objeto más allá del centro de curvatura $C$ (a $30\\ \\text{cm}$), la imagen es real, invertida y menor, situada entre $C$ y el foco $F$. Se trazan: rayo paralelo al eje que se refleja pasando por $F$; rayo que pasa por $C$ y vuelve sobre sí mismo; su corte da la imagen.

**(c) Imagen invertida y del mismo tamaño.**
Exigimos $M=-1$, es decir $s'=s$. En la ecuación del espejo:
$$\\dfrac{1}{s}+\\dfrac{1}{s}=\\dfrac{2}{R}\\ \\Rightarrow\\ s = R = -30\\ \\text{cm}$$
El objeto debe situarse en el centro de curvatura, a $30\\ \\text{cm}$ del espejo.

## Ejercicio 3

### Enunciado

Una onda transversal avanza en el sentido $+x$ de una cuerda con $v=3\\ \\text{m}\\cdot\\text{s}^{-1}$. El punto $x=1\\ \\text{m}$ oscila según $y(t)=2\\cos\\!\\big(6\\pi t - 7\\pi/4\\big)\\ \\text{cm}$ ($t$ en s).

**(a)** La longitud de onda y la fase inicial $\\varphi$.
**(b)** La expresión matemática de la onda.
**(c)** La velocidad de oscilación en $x=2\\ \\text{m}$, $t=3\\ \\text{s}$, y la velocidad máxima de oscilación.

### Solución explicada

**(a) Longitud de onda y fase inicial.**
$$k = \\dfrac{\\omega}{v} = \\dfrac{6\\pi}{3} = 2\\pi\\ \\text{rad}\\cdot\\text{m}^{-1}\\ \\Rightarrow\\ \\lambda = \\dfrac{2\\pi}{k} = 1\\ \\text{m}$$
Suponiendo $y(x,t)=2\\cos(6\\pi t - kx + \\varphi)$, en $x=1\\ \\text{m}$: $-k\\cdot1+\\varphi = -7\\pi/4$. Con $k=2\\pi$:
$$-2\\pi + \\varphi = -\\dfrac{7\\pi}{4}\\ \\Rightarrow\\ \\varphi = 2\\pi - \\dfrac{7\\pi}{4} = \\dfrac{\\pi}{4}\\ \\text{rad}$$

**(b) Expresión de la onda.**
$$y(x,t) = 2\\cos\\!\\left(6\\pi t - 2\\pi x + \\dfrac{\\pi}{4}\\right)\\ \\text{cm}$$

**(c) Velocidad de oscilación.**
$$v_y(x,t) = \\dfrac{\\partial y}{\\partial t} = -12\\pi\\,\\sin\\!\\left(6\\pi t - 2\\pi x + \\dfrac{\\pi}{4}\\right)\\ \\text{cm}\\cdot\\text{s}^{-1}$$
En $x=2\\ \\text{m}$, $t=3\\ \\text{s}$, la fase vale $18\\pi-4\\pi+\\pi/4 = 14\\pi+\\pi/4$:
$$v_y = -12\\pi\\,\\sin\\!\\left(\\dfrac{\\pi}{4}\\right) = -26{,}7\\ \\text{cm}\\cdot\\text{s}^{-1}$$
$$v_{y,máx} = 12\\pi = 37{,}7\\ \\text{cm}\\cdot\\text{s}^{-1}$$

## Ejercicio 4

### Enunciado

Un hilo paralelo al eje $z$ pasa por $(4,0)\\ \\text{m}$ con $I_1=2\\ \\text{A}$ en sentido $+z$. Otro, paralelo, pasa por $(0,5)\\ \\text{m}$ con $I_2=3\\ \\text{A}$ en sentido $-z$.

**(a)** El campo magnético en el origen del plano $xy$.
**(b)** El módulo de la fuerza magnética por unidad de longitud entre los hilos.

### Solución explicada

**(a) Campo en el origen.**
Módulo de cada hilo: $B=\\dfrac{\\mu_0 I}{2\\pi r}$. Hilo 1 ($r_1=4\\ \\text{m}$), con la regla de la mano derecha ($\\vec I\\parallel+z$, punto a la izquierda del hilo) el campo apunta en $-y$:
$$\\vec{B}_1 = -\\dfrac{\\mu_0 I_1}{2\\pi r_1}\\,\\vec{j} = -\\dfrac{4\\pi\\cdot10^{-7}\\cdot2}{2\\pi\\cdot4}\\,\\vec{j} = -1{,}0\\cdot10^{-7}\\,\\vec{j}\\ \\text{T}$$
Hilo 2 ($r_2=5\\ \\text{m}$, $\\vec I\\parallel-z$), el campo en el origen apunta en $-x$:
$$\\vec{B}_2 = -\\dfrac{\\mu_0 I_2}{2\\pi r_2}\\,\\vec{i} = -\\dfrac{4\\pi\\cdot10^{-7}\\cdot3}{2\\pi\\cdot5}\\,\\vec{i} = -1{,}2\\cdot10^{-7}\\,\\vec{i}\\ \\text{T}$$
$$\\vec{B} = -1{,}2\\cdot10^{-7}\\,\\vec{i} - 1{,}0\\cdot10^{-7}\\,\\vec{j}\\ \\text{T}\\quad(|\\vec B| = 1{,}56\\cdot10^{-7}\\ \\text{T})$$

**(b) Fuerza por unidad de longitud.**
Distancia entre hilos: $d=\\sqrt{4^2+5^2}=\\sqrt{41}=6{,}40\\ \\text{m}$.
$$\\dfrac{F}{\\ell} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d} = \\dfrac{4\\pi\\cdot10^{-7}\\cdot2\\cdot3}{2\\pi\\cdot6{,}40} = 1{,}87\\cdot10^{-7}\\ \\text{N}\\cdot\\text{m}^{-1}$$
Como las corrientes son antiparalelas, la fuerza es repulsiva.

## Ejercicio 5

### Enunciado

Un electrón parte del reposo, es acelerado por una diferencia de potencial y entra en un campo magnético constante de $0{,}5\\ \\text{T}$ perpendicular a su velocidad, describiendo una circunferencia de $0{,}4\\ \\text{mm}$ de diámetro.

**(a)** La velocidad del electrón al entrar en el campo.
**(b)** La diferencia de potencial aplicada.
**(c)** El módulo de la velocidad tras recorrer un cuarto de la trayectoria circular.

### Solución explicada

**(a) Velocidad de entrada.**
La fuerza magnética es centrípeta, $evB = m_e v^2/r$:
$$v = \\dfrac{e B r}{m_e} = \\dfrac{1{,}6\\cdot10^{-19}\\cdot0{,}5\\cdot2\\cdot10^{-4}}{9{,}1\\cdot10^{-31}} = 1{,}76\\cdot10^{7}\\ \\text{m}\\cdot\\text{s}^{-1}$$

**(b) Diferencia de potencial.**
El trabajo eléctrico comunica la energía cinética, $eV = \\tfrac12 m_e v^2$:
$$V = \\dfrac{m_e v^2}{2e} = \\dfrac{9{,}1\\cdot10^{-31}(1{,}76\\cdot10^{7})^2}{2\\cdot1{,}6\\cdot10^{-19}} = 879\\ \\text{V}$$

**(c) Velocidad tras un cuarto de vuelta.**
En el campo magnético sólo hay aceleración normal (movimiento circular uniforme): el módulo de la velocidad **no cambia**.
$$v = 1{,}76\\cdot10^{7}\\ \\text{m}\\cdot\\text{s}^{-1}$$

## Ejercicio 6

### Enunciado

Dos materiales se iluminan con radiación de energía variable y se mide la energía cinética máxima de los fotoelectrones. De la gráfica $E_{c,máx}$ frente a energía del fotón se leen los trabajos de extracción: material 1, $W_1=2\\ \\text{eV}$; material 2, $W_2=3\\ \\text{eV}$.

**(a)** La longitud de onda umbral de ambos materiales.
**(b)** La energía cinética máxima de los fotoelectrones de cada material si $f=5\\cdot10^{14}\\ \\text{Hz}$.
**(c)** La corriente de fotoelectrones del material 2 si los fotones tienen $4\\ \\text{eV}$ y el flujo es $2\\cdot10^{15}\\ \\text{fotones}\\cdot\\text{s}^{-1}$ (cada fotón arranca un electrón).

### Solución explicada

**(a) Longitudes de onda umbral.**
$W = hc/\\lambda_0 \\Rightarrow \\lambda_0 = hc/W$:
$$\\lambda_{0,1} = \\dfrac{6{,}63\\cdot10^{-34}\\cdot3\\cdot10^{8}}{2\\cdot1{,}6\\cdot10^{-19}} = 6{,}22\\cdot10^{-7}\\ \\text{m}\\ (622\\ \\text{nm})$$
$$\\lambda_{0,2} = \\dfrac{6{,}63\\cdot10^{-34}\\cdot3\\cdot10^{8}}{3\\cdot1{,}6\\cdot10^{-19}} = 4{,}14\\cdot10^{-7}\\ \\text{m}\\ (414\\ \\text{nm})$$

**(b) Energía cinética con $f=5\\cdot10^{14}\\ \\text{Hz}$.**
Las frecuencias umbral son $f_{0,1}=c/\\lambda_{0,1}=4{,}83\\cdot10^{14}\\ \\text{Hz}$ y $f_{0,2}=c/\\lambda_{0,2}=7{,}24\\cdot10^{14}\\ \\text{Hz}$. Sólo $f>f_{0,1}$, de modo que **sólo el material 1 emite**:
$$E_{c,máx} = hf - W_1 = 6{,}63\\cdot10^{-34}\\cdot5\\cdot10^{14} - 2\\cdot1{,}6\\cdot10^{-19} = 1{,}2\\cdot10^{-20}\\ \\text{J} \\approx 0{,}07\\ \\text{eV}$$
El material 2 no emite ($f<f_{0,2}$).

**(c) Corriente de fotoelectrones (material 2, fotones de $4\\ \\text{eV}$).**
Con $4\\ \\text{eV}>W_2=3\\ \\text{eV}$ sí hay emisión; cada fotón arranca un electrón:
$$I = \\Phi\\,e = 2\\cdot10^{15}\\cdot1{,}6\\cdot10^{-19} = 3{,}2\\cdot10^{-4}\\ \\text{A}$$

## Ejercicio 7

### Enunciado

El yodo-131 ($T_{1/2}=8{,}02\\ \\text{días}$) se usa en terapia de tiroides. La actividad inicial máxima admisible es $7000\\ \\text{MBq}$.

**(a)** La constante de desintegración del yodo-131.
**(b)** La máxima cantidad (masa) de yodo-131 para no superar $7000\\ \\text{MBq}$.
**(c)** El tiempo para que la actividad se reduzca al $20\\%$ de la inicial.

### Solución explicada

**(a) Constante de desintegración.**
$$\\lambda = \\dfrac{\\ln 2}{T_{1/2}} = \\dfrac{0{,}693}{8{,}02\\cdot24\\cdot3600} = 1{,}00\\cdot10^{-6}\\ \\text{s}^{-1}$$

**(b) Masa máxima.**
$A_0=\\lambda N_0$, luego $N_0 = A_0/\\lambda = 7\\cdot10^{9}/1{,}00\\cdot10^{-6} = 7{,}00\\cdot10^{15}\\ \\text{núcleos}$.
$$m_0 = \\dfrac{N_0\\,M}{N_A} = \\dfrac{7{,}00\\cdot10^{15}\\cdot130{,}9}{6{,}02\\cdot10^{23}} = 1{,}52\\cdot10^{-6}\\ \\text{g} = 1{,}52\\ \\mu\\text{g}$$

**(c) Tiempo para el $20\\%$.**
$A = A_0 e^{-\\lambda t}$ con $A=0{,}2\\,A_0$:
$$t = -\\dfrac{\\ln 0{,}2}{\\lambda} = \\dfrac{1{,}609}{1{,}00\\cdot10^{-6}} = 1{,}61\\cdot10^{6}\\ \\text{s} = 18{,}6\\ \\text{días}$$
`;export{e as default};
