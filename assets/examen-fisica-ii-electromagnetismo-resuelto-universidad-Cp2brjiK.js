const e=`---
title: "Examen de Física II resuelto: electromagnetismo paso a paso"
seoTitle: "Examen de Física II resuelto: electromagnetismo"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Física II resuelto: ley de Gauss, potencial, circuitos RC, ley de Ampère, inducción, corriente alterna y corriente de desplazamiento."
tag: "Universidad"
category: "Física y Química"
relatedService: "/clases-particulares/fisica-ii-electromagnetismo-universidad/"
relatedPosts: "examen-fisica-i-ingenieria-resuelto,examen-calculo-ii-resuelto-universidad,integrales-linea-teorema-green-ingenieria-ejercicios"
image: "/favicon.svg"
---

Física II suspende por un motivo distinto que Física I: aquí casi nadie falla la integral, se falla la decisión anterior. Elegir mal la superficie de Gauss o fijar mal el sentido de circulación invalida un apartado entero por bien que se calcule después.

> **Respuesta directa.** Este modelo cubre los siete bloques que casi siempre aparecen: campo con simetría, potencial y energía, transitorio RC, ley de Ampère, inducción, corriente alterna y la corriente de desplazamiento. Todos los resultados están comprobados numéricamente. Hazlo en 2 horas sin formulario y después compara, apartado por apartado, no solo el número final.

## Enunciado

1. Una esfera aislante de radio $R = 10{,}0$ cm tiene una carga $Q = 5{,}00$ nC repartida uniformemente en su volumen. Calcula el campo eléctrico a $r = 5{,}00$ cm y a $r = 20{,}0$ cm.
2. Se tienen $q_1 = +2{,}00\\ \\mu$C en el origen y $q_2 = -3{,}00\\ \\mu$C en $x = 0{,}400$ m. Calcula el potencial en el punto medio y el trabajo necesario para traer hasta él una carga $q_3 = +1{,}00$ nC desde el infinito.
3. Un circuito RC en serie con $R = 2{,}00$ k$\\Omega$, $C = 100\\ \\mu$F y $\\varepsilon = 12{,}0$ V se cierra en $t = 0$. Halla la carga y la corriente en $t = \\tau$, y el instante en que el condensador alcanza el 90 % de su carga final.
4. Un conductor cilíndrico macizo de radio $R = 2{,}00$ mm transporta $I = 10{,}0$ A con densidad de corriente uniforme. Calcula $B$ a $1{,}00$ mm, a $2{,}00$ mm y a $5{,}00$ mm del eje.
5. Una barra de longitud $L = 0{,}500$ m desliza con $v = 3{,}00$ m/s sobre rieles en un campo $B = 0{,}400$ T perpendicular al plano. El circuito tiene $R = 2{,}00\\ \\Omega$. Halla la fem, la corriente, la fuerza necesaria para mantener la velocidad y comprueba el balance de potencias.
6. Un circuito RLC en serie con $R = 100\\ \\Omega$, $L = 0{,}200$ H y $C = 20{,}0\\ \\mu$F se alimenta a $50{,}0$ Hz. Calcula la impedancia, el desfase y la frecuencia de resonancia.
7. Explica por qué $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$ da resultados contradictorios en un condensador que se está cargando, y qué término lo corrige.

## Ejercicio 1: ley de Gauss con simetría esférica

Antes de calcular, la pregunta que decide el ejercicio: ¿hay simetría que permita suponer $|\\vec{E}|$ constante sobre una superficie? Sí, esférica, así que Gauss sirve.

**Dentro ($r < R$).** La carga encerrada es solo la fracción de volumen correspondiente:

$$Q_{\\text{enc}} = Q\\frac{r^3}{R^3}, \\qquad E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Qr}{R^3}$$

Con $r = 0{,}0500$ m: $E = 2{,}25\\times10^{3}$ N/C, dirigido radialmente hacia fuera.

**Fuera ($r > R$).** Toda la carga queda encerrada y la esfera se comporta como una carga puntual:

$$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} = 1{,}12\\times10^{3}\\ \\text{N/C}$$

**Comprobación que casi nadie hace.** En $r = R$ las dos expresiones deben coincidir: ambas dan $4{,}49\\times10^{3}$ N/C. Si no empalman, hay un error en alguna de las dos.

**Error típico:** usar $Q$ completa en el punto interior. Es el fallo más repetido del bloque y suele costar el apartado entero.

## Ejercicio 2: potencial y trabajo

El potencial es escalar: se suma con signo, sin componentes ni ángulos. Esa es toda la ventaja de trabajar con $V$ en lugar de con $\\vec{E}$.

$$V = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1}{r_1} + \\frac{q_2}{r_2}\\right) = 8{,}99\\times10^{9}\\left(\\frac{2{,}00\\times10^{-6}}{0{,}200} + \\frac{-3{,}00\\times10^{-6}}{0{,}200}\\right)$$

$$V = -4{,}50\\times10^{4}\\ \\text{V}$$

El trabajo que hace un agente externo al traer $q_3$ desde el infinito, donde $V = 0$, es $W_{\\text{ext}} = q_3 V$:

$$W_{\\text{ext}} = (1{,}00\\times10^{-9})(-4{,}50\\times10^{4}) = -4{,}50\\times10^{-5}\\ \\text{J}$$

**Interpretación, que es lo que se corrige.** El signo negativo significa que no hay que empujar la carga: el sistema la atrae y es el campo el que realiza trabajo positivo. Dar solo el número sin esta frase deja puntos sobre la mesa en la mayoría de criterios de corrección.

## Ejercicio 3: transitorio RC

La constante de tiempo es $\\tau = RC = (2000)(100\\times10^{-6}) = 0{,}200$ s.

$$q(t) = C\\varepsilon\\left(1 - e^{-t/\\tau}\\right), \\qquad i(t) = \\frac{\\varepsilon}{R}e^{-t/\\tau}$$

En $t = \\tau$:

- $q = (100\\times10^{-6})(12{,}0)(1 - e^{-1}) = 7{,}59\\times10^{-4}$ C $= 0{,}759$ mC.
- $i = (12{,}0/2000)e^{-1} = 2{,}21\\times10^{-3}$ A $= 2{,}21$ mA.

Para el 90 % de la carga final hay que resolver $1 - e^{-t/\\tau} = 0{,}900$:

$$t = \\tau\\ln 10 = 0{,}200 \\times 2{,}303 = 0{,}461\\ \\text{s}$$

**Qué conviene recordar.** En $t = \\tau$ el condensador está al 63,2 %, no al 50 %. Y el tiempo para llegar al 90 % no depende de $\\varepsilon$: solo de $\\tau$. Las dos observaciones son preguntas cortas habituales.

## Ejercicio 4: ley de Ampère en un conductor macizo

La simetría es cilíndrica, así que la curva amperiana es una circunferencia concéntrica y $\\oint \\vec{B}\\cdot d\\vec{l} = B\\,(2\\pi r)$.

**Dentro ($r < R$).** La corriente encerrada escala con el área:

$$B = \\frac{\\mu_0 I r}{2\\pi R^2}$$

Con $r = 1{,}00$ mm: $B = 5{,}00\\times10^{-4}$ T $= 0{,}500$ mT.

**En la superficie ($r = R$).** $B = \\mu_0 I/(2\\pi R) = 1{,}00\\times10^{-3}$ T $= 1{,}00$ mT. Es el máximo: el campo crece linealmente dentro y decae como $1/r$ fuera.

**Fuera ($r = 5{,}00$ mm).** $B = \\mu_0 I/(2\\pi r) = 4{,}00\\times10^{-4}$ T $= 0{,}400$ mT.

**Comprobación.** De nuevo las dos expresiones coinciden en $r = R$. Es la misma estructura del ejercicio 1 con otra simetría, y verlo así ahorra la mitad del trabajo de estudio.

## Ejercicio 5: inducción en una barra deslizante

$$\\varepsilon = BLv = (0{,}400)(0{,}500)(3{,}00) = 0{,}600\\ \\text{V}$$

$$I = \\frac{\\varepsilon}{R} = 0{,}300\\ \\text{A}$$

La corriente inducida circula en el sentido que se opone al aumento de flujo (ley de Lenz), y sobre la barra aparece una fuerza magnética que frena su movimiento. Para mantener $v$ constante hay que aplicar una fuerza igual y opuesta:

$$F = BIL = (0{,}400)(0{,}300)(0{,}500) = 0{,}0600\\ \\text{N}$$

**El balance de potencias es la comprobación del ejercicio:**

$$P_{\\text{mec}} = Fv = (0{,}0600)(3{,}00) = 0{,}180\\ \\text{W}, \\qquad P_{\\text{dis}} = I^2R = (0{,}300)^2(2{,}00) = 0{,}180\\ \\text{W}$$

Coinciden, como tienen que hacerlo: la energía mecánica aportada se disipa íntegramente en la resistencia. Si en un examen estos dos números no cuadran, hay un error numérico localizable sin rehacer nada.

## Ejercicio 6: RLC en serie y resonancia

$$\\omega = 2\\pi f = 314{,}2\\ \\text{rad/s}$$

$$X_L = \\omega L = 62{,}8\\ \\Omega, \\qquad X_C = \\frac{1}{\\omega C} = 159{,}2\\ \\Omega$$

$$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{100^2 + (-96{,}3)^2} = 138{,}8\\ \\Omega$$

$$\\varphi = \\arctan\\frac{X_L - X_C}{R} = -43{,}9^\\circ$$

El desfase negativo indica comportamiento **capacitivo**: la corriente adelanta a la tensión. Es la conclusión que pide el enunciado, más que el número.

$$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{(0{,}200)(20{,}0\\times10^{-6})}} = 79{,}6\\ \\text{Hz}$$

Como $f = 50$ Hz $< f_0$, el circuito está por debajo de la resonancia, y ahí domina siempre la reactancia capacitiva. Ese razonamiento permite predecir el signo del desfase antes de calcularlo, lo que sirve de control.

## Ejercicio 7: corriente de desplazamiento

Toma un condensador que se está cargando y una curva cerrada alrededor del cable. Si eliges como superficie una que atraviesa el cable, la corriente encerrada es $I$. Si eliges otra, con el mismo borde, que pasa entre las placas, no hay carga cruzando y la corriente encerrada es cero. La misma integral de línea daría dos valores distintos, lo cual es imposible.

La contradicción se resuelve añadiendo el término de corriente de desplazamiento de Maxwell:

$$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_{\\text{enc}} + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)$$

Entre las placas no hay cargas en movimiento, pero sí un campo eléctrico creciente, y su variación aporta exactamente el mismo valor que la corriente del cable. Con el término añadido, la ley de Ampère-Maxwell da el mismo resultado con cualquier superficie.

**Por qué importa más de lo que parece.** Ese término es el que permite que un campo eléctrico variable genere campo magnético, y con él las ecuaciones de Maxwell predicen ondas electromagnéticas que viajan a $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$. No es un parche técnico: es de donde sale la luz.

## Cómo corregirte

Puntuación orientativa sobre 10: ejercicios 1 a 6 con 1,5 puntos cada uno y el 7 con 1 punto. En los seis primeros, la mitad de la puntuación está en el planteamiento (simetría, superficie elegida, signos) y la otra mitad en el cálculo.

Clasifica cada fallo en una de estas categorías, porque cada una se corrige de forma distinta:

- **Simetría o superficie mal elegidas.** Es el fallo más grave y el más frecuente. Se corrige haciendo una tanda de problemas en los que solo se elige la superficie, sin calcular nada.
- **Signos en inducción.** Se arregla con una rutina: fijar el sentido de circulación al principio y no cambiarlo nunca.
- **Carga o corriente encerrada mal contada.** Repasa los ejercicios 1 y 4 juntos: son el mismo razonamiento.
- **Cálculo integral.** Si el problema está en las integrales de línea y superficie, el hueco no es de Física II, es de Cálculo, y se cierra más rápido de lo que parece.
- **Interpretación ausente.** Resultado correcto sin la frase que dice qué significa. Es puntuación que se regala.

Si necesitas trabajar esta asignatura con tu temario y tus exámenes anteriores, puedes ver las [clases de Física II y electromagnetismo universitario](/clases-particulares/fisica-ii-electromagnetismo-universidad/). El bloque de mecánica lo tienes en el [examen de Física I resuelto](/blog/examen-fisica-i-ingenieria-resuelto/) y las herramientas de cálculo que esta asignatura da por sabidas, en el [examen de Cálculo II resuelto](/blog/examen-calculo-ii-resuelto-universidad/).
`;export{e as default};
