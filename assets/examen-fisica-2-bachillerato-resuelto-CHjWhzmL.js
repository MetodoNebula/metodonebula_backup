const e=`---
title: "Examen de Física de 2º de Bachillerato: modelo resuelto"
seoTitle: "Examen Física 2º Bachillerato resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Física de 2º de Bachillerato resuelto: gravitación, campo eléctrico, magnetismo, inducción, ondas, óptica y efecto fotoeléctrico."
tag: "Bachillerato"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-quimica-bachillerato/"
relatedPosts: "pau-fisica-campo-gravitatorio-satelites,pau-fisica-campo-electrico-potencial-condensadores,pau-fisica-cuantica-efecto-fotoelectrico"
image: "/favicon.svg"
---

Física de 2º de Bachillerato se examina casi siempre con la misma estructura: dos problemas largos y varias cuestiones cortas que reparten más puntos de los que parece. Este modelo recorre los seis bloques del curso con el formato de la prueba de acceso.

> **Respuesta directa.** En Física de 2º los puntos no se pierden en las fórmulas, que suelen darse en el formulario: se pierden en las unidades, en los órdenes de magnitud y en no comprobar que el resultado tiene sentido físico. Un campo eléctrico de $10^{30}$ N/C es un error aritmético, y detectarlo cuesta cinco segundos.

## Cómo usar este modelo

Hazlo en 90 minutos con calculadora y formulario. Escribe el planteamiento con un esquema de la situación antes de sustituir números: el dibujo es donde se decide el signo y la dirección de casi todo.

**Datos generales:** $G=6{,}67\\cdot10^{-11}\\ \\mathrm{N\\,m^2/kg^2}$; $R_T=6{,}37\\cdot10^{6}\\ \\mathrm m$; $g_0=9{,}8\\ \\mathrm{m/s^2}$; $k=9\\cdot10^{9}\\ \\mathrm{N\\,m^2/C^2}$; $e=1{,}6\\cdot10^{-19}\\ \\mathrm C$; $m_e=9{,}11\\cdot10^{-31}\\ \\mathrm{kg}$; $h=6{,}626\\cdot10^{-34}\\ \\mathrm{J\\,s}$; $c=3\\cdot10^{8}\\ \\mathrm{m/s}$.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Un satélite describe una órbita circular a 400 km de altura sobre la superficie terrestre. Calcula su velocidad orbital y su periodo.

**Ejercicio 2 (1,5 puntos).** Dos cargas puntuales, $q_1=+2\\ \\mu\\mathrm C$ situada en el origen y $q_2=-2\\ \\mu\\mathrm C$ situada en el punto $(3,0)$ m, están en el vacío. Calcula el campo eléctrico y el potencial en el punto medio del segmento que las une.

**Ejercicio 3 (1,5 puntos).** Un electrón penetra perpendicularmente en un campo magnético uniforme de 0,5 T con una velocidad de $2\\cdot10^{6}$ m/s. Calcula la fuerza que experimenta y el radio de la trayectoria que describe.

**Ejercicio 4 (1,5 puntos).** Una bobina de 200 espiras y 0,01 m² de superficie está situada perpendicularmente a un campo magnético que varía uniformemente de 0,2 T a 0,8 T en 0,1 s. Calcula la fuerza electromotriz inducida y explica el signo mediante la ley de Lenz.

**Ejercicio 5 (1,5 puntos).** Una onda armónica se propaga según la ecuación $y(x,t)=0{,}02\\,\\sin(4\\pi t-2\\pi x)$, en unidades del SI. Determina la amplitud, la frecuencia, el periodo, la longitud de onda y la velocidad de propagación.

**Ejercicio 6 (1,5 puntos).** Un objeto se sitúa a 30 cm de una lente convergente de 10 cm de distancia focal. Calcula la posición de la imagen, el aumento lateral e indica si la imagen es real o virtual, derecha o invertida.

**Ejercicio 7 (1 punto).** Un metal tiene un trabajo de extracción de 2 eV. Se ilumina con luz de 300 nm. Calcula la energía del fotón incidente y la energía cinética máxima de los electrones emitidos.

---

## Soluciones paso a paso

### Ejercicio 1

Usamos que $GM_T=g_0R_T^2$, lo que evita necesitar la masa de la Tierra:

$$GM_T=9{,}8\\cdot(6{,}37\\cdot10^{6})^2=3{,}98\\cdot10^{14}\\ \\mathrm{m^3/s^2}.$$

El radio de la órbita es el de la Tierra más la altura:

$$r=6{,}37\\cdot10^{6}+4\\cdot10^{5}=6{,}77\\cdot10^{6}\\ \\mathrm m.$$

**Velocidad orbital.** Igualando la fuerza gravitatoria a la centrípeta, $v=\\sqrt{GM_T/r}$:

$$v=\\sqrt{\\frac{3{,}98\\cdot10^{14}}{6{,}77\\cdot10^{6}}}=\\sqrt{5{,}87\\cdot10^{7}}\\approx\\mathbf{7{,}66\\cdot10^{3}\\ \\mathrm{m/s}}.$$

**Periodo:**

$$T=\\frac{2\\pi r}{v}=\\frac{2\\pi\\cdot6{,}77\\cdot10^{6}}{7{,}66\\cdot10^{3}}\\approx5{,}55\\cdot10^{3}\\ \\mathrm s\\approx\\mathbf{92{,}5\\ \\text{minutos}}.$$

El resultado es coherente: las órbitas bajas terrestres tienen periodos de unos 90 minutos.

> El error de bulto en este problema es usar la altura en lugar del radio de la órbita. El radio se mide **desde el centro de la Tierra**, siempre.

### Ejercicio 2

El punto medio está a 1,5 m de cada carga.

**Campo eléctrico.** El de la carga positiva apunta alejándose de ella (hacia $+x$); el de la carga negativa apunta hacia ella (también hacia $+x$). Se suman:

$$E_1=E_2=\\frac{k|q|}{r^2}=\\frac{9\\cdot10^{9}\\cdot2\\cdot10^{-6}}{1{,}5^2}=\\frac{1{,}8\\cdot10^{4}}{2{,}25}=8\\cdot10^{3}\\ \\mathrm{N/C}.$$

$$E_{\\text{total}}=8\\cdot10^{3}+8\\cdot10^{3}=\\mathbf{1{,}6\\cdot10^{4}\\ \\mathrm{N/C}},$$

dirigido según el eje $x$ positivo, de la carga positiva hacia la negativa.

**Potencial.** El potencial es escalar y se suma con su signo:

$$V=\\frac{k q_1}{r_1}+\\frac{k q_2}{r_2}=\\frac{9\\cdot10^{9}\\cdot2\\cdot10^{-6}}{1{,}5}+\\frac{9\\cdot10^{9}\\cdot(-2\\cdot10^{-6})}{1{,}5}=\\mathbf{0\\ \\mathrm V}.$$

> Que el potencial sea nulo y el campo no lo sea es exactamente la cuestión que se pregunta aquí. El campo es un vector y los dos se refuerzan; el potencial es un escalar y los dos se cancelan.

### Ejercicio 3

**Fuerza magnética.** Al entrar perpendicularmente, $F=|q|vB$:

$$F=1{,}6\\cdot10^{-19}\\cdot2\\cdot10^{6}\\cdot0{,}5=\\mathbf{1{,}6\\cdot10^{-13}\\ \\mathrm N}.$$

**Radio.** La fuerza magnética hace de centrípeta:

$$|q|vB=\\frac{m v^{2}}{r}\\ \\Rightarrow\\ r=\\frac{m v}{|q|B}=\\frac{9{,}11\\cdot10^{-31}\\cdot2\\cdot10^{6}}{1{,}6\\cdot10^{-19}\\cdot0{,}5}.$$

$$r=\\frac{1{,}822\\cdot10^{-24}}{8\\cdot10^{-20}}\\approx\\mathbf{2{,}3\\cdot10^{-5}\\ \\mathrm m}.$$

La trayectoria es circular y uniforme: la fuerza magnética es siempre perpendicular a la velocidad, así que **no realiza trabajo** y el módulo de la velocidad no cambia.

### Ejercicio 4

El flujo magnético a través de una espira es $\\Phi=B\\,S$ al ser el campo perpendicular a la superficie.

$$\\Delta\\Phi=\\Delta B\\cdot S=(0{,}8-0{,}2)\\cdot0{,}01=6\\cdot10^{-3}\\ \\mathrm{Wb}.$$

Por la ley de Faraday-Lenz:

$$\\varepsilon=-N\\frac{\\Delta\\Phi}{\\Delta t}=-200\\cdot\\frac{6\\cdot10^{-3}}{0{,}1}=\\mathbf{-12\\ \\mathrm V},$$

es decir, 12 V en módulo.

**Signo.** El signo negativo es la ley de Lenz: como el flujo **aumenta**, la corriente inducida circula en el sentido que genera un campo magnético **opuesto** al aumento, oponiéndose a la causa que la produce. Es la manifestación de la conservación de la energía: si la corriente reforzase el cambio, el sistema se realimentaría solo.

### Ejercicio 5

Comparamos con la forma general $y=A\\sin(\\omega t-kx)$:

- **Amplitud:** $A=\\mathbf{0{,}02\\ \\mathrm m}$.
- **Frecuencia angular:** $\\omega=4\\pi\\ \\mathrm{rad/s}$, luego $f=\\dfrac{\\omega}{2\\pi}=\\mathbf{2\\ \\mathrm{Hz}}$ y $T=\\dfrac1f=\\mathbf{0{,}5\\ \\mathrm s}$.
- **Número de onda:** $k=2\\pi\\ \\mathrm{rad/m}$, luego $\\lambda=\\dfrac{2\\pi}{k}=\\mathbf{1\\ \\mathrm m}$.
- **Velocidad de propagación:** $v=\\lambda f=1\\cdot2=\\mathbf{2\\ \\mathrm{m/s}}$, o equivalentemente $v=\\omega/k=4\\pi/2\\pi=2$ m/s.

### Ejercicio 6

Con el criterio de signos habitual (objeto a la izquierda, $s=-30$ cm, $f'=+10$ cm):

$$\\frac{1}{s'}-\\frac{1}{s}=\\frac{1}{f'}\\ \\Rightarrow\\ \\frac{1}{s'}=\\frac{1}{10}+\\frac{1}{-30}=\\frac{3-1}{30}=\\frac{2}{30}.$$

$$s'=\\mathbf{15\\ \\mathrm{cm}}.$$

**Aumento lateral:**

$$\\beta=\\frac{s'}{s}=\\frac{15}{-30}=\\mathbf{-0{,}5}.$$

Como $s'>0$, la imagen es **real**; como $\\beta<0$, es **invertida**; y como $|\\beta|<1$, es **menor** que el objeto (la mitad de su tamaño).

### Ejercicio 7

**Energía del fotón:**

$$E=\\frac{hc}{\\lambda}=\\frac{6{,}626\\cdot10^{-34}\\cdot3\\cdot10^{8}}{300\\cdot10^{-9}}=\\frac{1{,}988\\cdot10^{-25}}{3\\cdot10^{-7}}=6{,}63\\cdot10^{-19}\\ \\mathrm J.$$

En electronvoltios:

$$E=\\frac{6{,}63\\cdot10^{-19}}{1{,}6\\cdot10^{-19}}\\approx\\mathbf{4{,}14\\ \\mathrm{eV}}.$$

**Energía cinética máxima.** Por la ecuación de Einstein del efecto fotoeléctrico:

$$E_{c,\\max}=E-W=4{,}14-2=\\mathbf{2{,}14\\ \\mathrm{eV}}\\approx3{,}4\\cdot10^{-19}\\ \\mathrm J.$$

Como $E>W$, sí hay emisión de electrones.

---

## Baremo de corrección

| Ejercicio | Bloque | Puntos |
|---|---|---|
| 1 | Gravitación y satélites | 1,5 |
| 2 | Campo y potencial eléctricos | 1,5 |
| 3 | Fuerza magnética sobre cargas | 1,5 |
| 4 | Inducción electromagnética | 1,5 |
| 5 | Ondas armónicas | 1,5 |
| 6 | Óptica geométrica | 1,5 |
| 7 | Efecto fotoeléctrico | 1 |

El reparto habitual por apartado es 0,4 por el planteamiento con el esquema, 0,8 por el desarrollo y 0,3 por el resultado con su unidad y su interpretación.

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Repasa [campo gravitatorio y satélites](/blog/pau-fisica-campo-gravitatorio-satelites/) y practica la sustitución $GM=g_0R^2$.
- **Ejercicio 2.** Vuelve a [campo eléctrico, potencial y condensadores](/blog/pau-fisica-campo-electrico-potencial-condensadores/): la distinción vector-escalar es la clave de medio bloque.
- **Ejercicios 3 y 4.** Repasa [cómo estudiar electromagnetismo](/blog/pau-fisica-electromagnetismo-estudiar/).
- **Ejercicio 5.** Vuelve a [cómo resolver problemas de ondas](/blog/pau-fisica-ondas-resolver-problemas/).
- **Ejercicio 6.** Repasa [óptica con lentes y espejos](/blog/pau-fisica-optica-lentes-espejos/): el criterio de signos es el 90 % de los fallos.
- **Ejercicio 7.** Vuelve a [física cuántica y efecto fotoeléctrico](/blog/pau-fisica-cuantica-efecto-fotoelectrico/).
- **Si fallas unidades en varios ejercicios**, revisa el [formulario con unidades y comprobaciones](/blog/pau-fisica-formulario-unidades-comprobaciones/).

## Siguiente paso

En Física de 2º la diferencia entre un 6 y un 8 suele estar en el bloque que se preparó peor, no en el nivel general. En [clases particulares de Física y Química de Bachillerato](/clases-particulares/fisica-quimica-bachillerato/) se parte de un modelo corregido para identificar ese bloque y ordenar el plan hasta la convocatoria.
`;export{e as default};
