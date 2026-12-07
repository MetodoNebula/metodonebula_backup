const e=`---
title: "Examen de Química General universitaria resuelto paso a paso"
seoTitle: "Examen de Química General universitaria resuelto"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Química General resuelto: reactivo limitante, gases, termoquímica, cinética, equilibrio, disoluciones reguladoras y redox."
tag: "Universidad"
category: "Física y Química"
relatedService: "/clases-particulares/quimica/"
relatedPosts: "acidos-bases-ph-titulaciones-ejercicios-universidad,examen-fisica-i-ingenieria-resuelto,convocatoria-enero-universidad-plan-cuatro-semanas"
image: "/favicon.svg"
---

El salto de la química de Bachillerato a la de primero de grado no está en el contenido, que se parece bastante. Está en que aquí hay que justificar: por qué esa aproximación vale, qué hipótesis se está usando y qué significa el signo del resultado.

> **Respuesta directa.** Este modelo recorre los siete bloques que entran en casi cualquier Química General: estequiometría con reactivo limitante, gases y presiones parciales, termoquímica, cinética, equilibrio, ácido-base con disoluciones reguladoras y redox con electroquímica. Todos los números están comprobados. Hazlo en 2 horas con tabla periódica pero sin formulario resuelto.

## Enunciado

1. Se hacen reaccionar $10{,}0$ g de Al con $30{,}0$ g de Cl$_2$ según $2\\,\\text{Al} + 3\\,\\text{Cl}_2 \\rightarrow 2\\,\\text{AlCl}_3$. Determina el reactivo limitante, la masa de AlCl$_3$ formada y la masa de reactivo en exceso que sobra.
2. En un recipiente de $5{,}00$ L a $298$ K se introducen $1{,}00$ g de H$_2$ y $8{,}00$ g de O$_2$. Calcula la presión total y las presiones parciales.
3. Con $\\Delta H_f^\\circ$ (kJ/mol): CH$_4$(g) $= -74{,}6$; CO$_2$(g) $= -393{,}5$; H$_2$O(l) $= -285{,}8$, calcula la entalpía de combustión del metano y, sabiendo que $\\Delta S^\\circ = -242{,}8$ J·K$^{-1}$·mol$^{-1}$, su $\\Delta G^\\circ$ a $298$ K.
4. Una reacción de primer orden tiene $t_{1/2} = 30{,}0$ min. Halla la constante de velocidad, el tiempo necesario para que se descomponga el 90 % y la fracción que queda a las $2{,}00$ h.
5. Para N$_2$O$_4$(g) $\\rightleftharpoons$ 2 NO$_2$(g), $K_c = 4{,}0\\times10^{-3}$. Partiendo de $0{,}100$ M de N$_2$O$_4$, calcula las concentraciones en el equilibrio y el grado de disociación. Comprueba si la aproximación habitual era válida.
6. Con $K_a(\\text{CH}_3\\text{COOH}) = 1{,}8\\times10^{-5}$: calcula el pH de una disolución $0{,}100$ M del ácido, el de una reguladora $0{,}100$ M en ácido y $0{,}100$ M en acetato, y el de esa reguladora tras añadir $0{,}0100$ mol de NaOH a $1{,}00$ L.
7. Ajusta en medio ácido MnO$_4^-$ + Fe$^{2+}$ $\\rightarrow$ Mn$^{2+}$ + Fe$^{3+}$, calcula $E^\\circ$ y $\\Delta G^\\circ$ con $E^\\circ(\\text{MnO}_4^-/\\text{Mn}^{2+}) = 1{,}51$ V y $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = 0{,}77$ V, y halla la concentración de Fe$^{2+}$ si $25{,}00$ mL consumen $20{,}15$ mL de KMnO$_4$ $0{,}0200$ M.

## Ejercicio 1: reactivo limitante

Primero moles, nunca gramos:

$$n_{\\text{Al}} = \\frac{10{,}0}{26{,}98} = 0{,}371\\ \\text{mol}, \\qquad n_{\\text{Cl}_2} = \\frac{30{,}0}{70{,}90} = 0{,}423\\ \\text{mol}$$

Para consumir todo el Al harían falta $0{,}371 \\times 3/2 = 0{,}556$ mol de Cl$_2$, y solo hay $0{,}423$. **El cloro es el limitante.**

$$n_{\\text{AlCl}_3} = 0{,}423 \\times \\frac{2}{3} = 0{,}282\\ \\text{mol} \\;\\Rightarrow\\; m = 0{,}282 \\times 133{,}33 = 37{,}6\\ \\text{g}$$

El Al consumido es también $0{,}282$ mol, así que sobran $0{,}371 - 0{,}282 = 0{,}0886$ mol, es decir $2{,}39$ g.

**Comprobación obligatoria.** $37{,}6 + 2{,}39 = 40{,}0$ g, exactamente la masa de partida. La conservación de la masa es la comprobación más rápida que existe en estequiometría y detecta casi cualquier error aritmético.

**Error típico:** comparar directamente los moles de cada reactivo y declarar limitante al menor. Hay que comparar contra la estequiometría, no entre sí.

## Ejercicio 2: gases y presiones parciales

$$n_{\\text{H}_2} = \\frac{1{,}00}{2{,}016} = 0{,}496\\ \\text{mol}, \\qquad n_{\\text{O}_2} = \\frac{8{,}00}{32{,}00} = 0{,}250\\ \\text{mol}$$

$$P_{\\text{total}} = \\frac{n_{\\text{total}}RT}{V} = \\frac{(0{,}746)(0{,}0821)(298)}{5{,}00} = 3{,}65\\ \\text{atm}$$

Las presiones parciales salen de las fracciones molares:

$$p_{\\text{H}_2} = 0{,}665 \\times 3{,}65 = 2{,}43\\ \\text{atm}, \\qquad p_{\\text{O}_2} = 0{,}335 \\times 3{,}65 = 1{,}22\\ \\text{atm}$$

**Detalle que decide el apartado.** Un gramo de H$_2$ aporta el doble de moles que ocho de O$_2$, aunque pese ocho veces menos. La presión depende del número de partículas, no de la masa, y este ejercicio está diseñado para comprobar si eso se ha entendido.

## Ejercicio 3: termoquímica y espontaneidad

La reacción es CH$_4$(g) + 2 O$_2$(g) $\\rightarrow$ CO$_2$(g) + 2 H$_2$O(l), y $\\Delta H_f^\\circ(\\text{O}_2) = 0$ por ser elemento en su forma estándar.

$$\\Delta H^\\circ = \\left[(-393{,}5) + 2(-285{,}8)\\right] - (-74{,}6) = -890{,}5\\ \\text{kJ/mol}$$

$$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -890{,}5 - (298)(-0{,}2428) = -818{,}1\\ \\text{kJ/mol}$$

**Lo que hay que escribir, no solo calcular.** La entropía disminuye ($\\Delta S^\\circ < 0$) porque tres moles de gas se convierten en uno de gas más dos de líquido. El término $-T\\Delta S^\\circ$ es por tanto positivo y **resta** espontaneidad, pero la entalpía es tan negativa que $\\Delta G^\\circ$ sigue siendo muy negativo: la combustión es espontánea en condiciones estándar.

Una pregunta frecuente en el mismo apartado: si fuera espontánea, ¿por qué el metano no arde solo? Porque la espontaneidad termodinámica no dice nada de la velocidad. Hace falta superar la energía de activación, y de eso se ocupa la cinética.

## Ejercicio 4: cinética de primer orden

$$k = \\frac{\\ln 2}{t_{1/2}} = \\frac{0{,}693}{30{,}0} = 0{,}0231\\ \\text{min}^{-1}$$

Para el 90 % descompuesto queda el 10 %, luego $[A]/[A]_0 = 0{,}100$:

$$t = \\frac{\\ln 10}{k} = \\frac{2{,}303}{0{,}0231} = 99{,}7\\ \\text{min}$$

A las $2{,}00$ h $= 120$ min:

$$\\frac{[A]}{[A]_0} = e^{-(0{,}0231)(120)} = 0{,}0625 = 6{,}25\\ \\%$$

**Comprobación elegante.** 120 min son exactamente cuatro semividas, y $(1/2)^4 = 1/16 = 0{,}0625$. Coincide. Esta comprobación mental no requiere calculadora y detecta errores de exponente al instante.

**Lo que distingue el primer orden:** la semivida no depende de la concentración inicial. Si un enunciado da dos semividas distintas para dos concentraciones de partida, el orden no es uno.

## Ejercicio 5: equilibrio y validez de la aproximación

Tabla de equilibrio con $x$ = moles/L de N$_2$O$_4$ que se disocian:

| | N$_2$O$_4$ | 2 NO$_2$ |
| --- | --- | --- |
| Inicial | 0,100 | 0 |
| Cambio | $-x$ | $+2x$ |
| Equilibrio | $0{,}100 - x$ | $2x$ |

$$K_c = \\frac{(2x)^2}{0{,}100 - x} = 4{,}0\\times10^{-3}$$

**Primero, la vía rápida.** Suponiendo $x \\ll 0{,}100$: $4x^2 = 4{,}0\\times10^{-4}$, de donde $x = 0{,}0100$. Pero eso es el 10 % de la concentración inicial, por encima del 5 % que se admite habitualmente. **La aproximación no vale aquí**, y decirlo es parte de la respuesta.

**Resolución exacta.** $4x^2 + 4{,}0\\times10^{-3}x - 4{,}0\\times10^{-4} = 0$, cuya raíz positiva es $x = 9{,}51\\times10^{-3}$.

$$[\\text{NO}_2] = 1{,}90\\times10^{-2}\\ \\text{M}, \\qquad [\\text{N}_2\\text{O}_4] = 9{,}05\\times10^{-2}\\ \\text{M}$$

$$\\alpha = \\frac{x}{0{,}100} = 9{,}51\\ \\%$$

Sustituyendo en la expresión de $K_c$ se recupera $4{,}0\\times10^{-3}$, lo que valida el resultado.

**Por qué este ejercicio aparece tanto.** Está construido justo en el límite donde la aproximación falla. Un alumno que aproxima sin comprobar obtiene $0{,}0100$ en lugar de $0{,}00951$, un 5 % de error, y pierde los puntos de la justificación aunque el número quede cerca.

## Ejercicio 6: ácido débil y disolución reguladora

**Ácido solo.** Con $K_a$ pequeña y concentración moderada:

$$[\\text{H}^+] \\approx \\sqrt{K_a C} = \\sqrt{(1{,}8\\times10^{-5})(0{,}100)} = 1{,}34\\times10^{-3}\\ \\text{M} \\;\\Rightarrow\\; \\text{pH} = 2{,}87$$

Aquí sí se puede comprobar que la aproximación es buena: $1{,}34\\times10^{-3}$ es el 1,3 % de $0{,}100$, bien por debajo del 5 %.

**Reguladora equimolar.** Con $[\\text{ácido}] = [\\text{base conjugada}]$, el logaritmo se anula:

$$\\text{pH} = pK_a = 4{,}74$$

**Tras añadir $0{,}0100$ mol de NaOH.** La base consume ácido y genera acetato: el ácido pasa a $0{,}0900$ mol y el acetato a $0{,}110$ mol.

$$\\text{pH} = 4{,}74 + \\log\\frac{0{,}110}{0{,}0900} = 4{,}74 + 0{,}087 = 4{,}83$$

**La conclusión que pide el apartado.** Añadir esa misma cantidad de NaOH a un litro de agua pura llevaría el pH a 12. En la reguladora sube 0,09 unidades. Eso es exactamente lo que significa «capacidad reguladora», y ese contraste numérico es la respuesta completa.

## Ejercicio 7: redox y electroquímica

**Semirreacciones ajustadas en medio ácido:**

$$\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$$

$$\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+} + e^-$$

Multiplicando la segunda por 5 para igualar electrones:

$$\\text{MnO}_4^- + 5\\,\\text{Fe}^{2+} + 8\\text{H}^+ \\rightarrow \\text{Mn}^{2+} + 5\\,\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}$$

$$E^\\circ = E^\\circ_{\\text{cátodo}} - E^\\circ_{\\text{ánodo}} = 1{,}51 - 0{,}77 = 0{,}74\\ \\text{V}$$

$$\\Delta G^\\circ = -nFE^\\circ = -(5)(96485)(0{,}74) = -357\\ \\text{kJ/mol}$$

Positivo en $E^\\circ$ y negativo en $\\Delta G^\\circ$: la reacción es espontánea, como corresponde al permanganato actuando de oxidante fuerte.

**Volumetría.**

$$n_{\\text{MnO}_4^-} = (0{,}0200)(0{,}02015) = 4{,}03\\times10^{-4}\\ \\text{mol}$$

$$n_{\\text{Fe}^{2+}} = 5 \\times 4{,}03\\times10^{-4} = 2{,}015\\times10^{-3}\\ \\text{mol} \\;\\Rightarrow\\; C = \\frac{2{,}015\\times10^{-3}}{0{,}02500} = 0{,}0806\\ \\text{M}$$

**El detalle que más puntos cuesta:** olvidar el factor 5. La relación estequiométrica entre valorante y analito sale del ajuste, y por eso el ajuste va primero aunque la pregunta parezca solo de cálculo.

## Cómo corregirte

Puntuación orientativa sobre 10, con 1,4 puntos por ejercicio aproximadamente. En cada uno, reparte: planteamiento y justificación la mitad, cálculo la otra mitad. Esa proporción refleja bastante bien cómo se corrige en primero de grado.

Clasifica tus fallos:

- **Aproximaciones sin comprobar.** Ejercicios 5 y 6. Es el fallo más característico del paso a la universidad: en Bachillerato se aproximaba sin más y aquí hay que validar.
- **Ajuste incompleto.** Ejercicio 7. Sin el ajuste, la estequiometría de la volumetría es imposible de acertar.
- **Signos e interpretación en termodinámica.** Ejercicio 3. Calcular $\\Delta G^\\circ$ sin explicar de dónde viene el signo de $\\Delta S^\\circ$ deja la mitad del apartado.
- **Conversión de unidades.** Mezclar J y kJ, o minutos y horas, en los ejercicios 3 y 4.
- **Cifras significativas.** No decide el ejercicio, pero sí resta en casi todos los criterios de corrección de un grado de ciencias.

Si estás preparando esta asignatura, puedes ver el enfoque en las [clases de Química universitaria](/clases-particulares/quimica/); si cursas el Grado en Química, la versión con el nivel de justificación que allí se exige está en [Química General para el Grado en Química](/clases-particulares/quimica-general-grado-quimica-uv/). El bloque de ácido-base lo tienes ampliado en [ácidos, bases, pH y titulaciones](/blog/acidos-bases-ph-titulaciones-ejercicios-universidad/).
`;export{e as default};
