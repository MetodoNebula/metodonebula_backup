const a=`---
title: "Examen de Bioestadística resuelto para grados de salud"
seoTitle: "Examen de Bioestadística resuelto paso a paso"
date: 2026-12-06
updated: 2026-12-06
description: "Modelo de examen de Bioestadística resuelto: tipos de variable, sensibilidad y especificidad, intervalos, t de Student, t apareada, chi-cuadrado y elección de prueba."
tag: "Universidad"
category: "Estadística"
relatedService: "/clases-particulares/bioestadistica-universidad/"
relatedPosts: "que-prueba-estadistica-utilizar-guia-test-correcto,como-aprobar-estadistica-psicologia-sin-base-matematica,p-valor-intervalo-confianza-tamano-efecto-ejemplo"
image: "/favicon.svg"
---

Bioestadística es la asignatura que nadie esperaba al matricularse en Enfermería, Medicina o Farmacia. La buena noticia es que las cuentas son pocas y sencillas; la mala es que el examen no premia calcular, premia **elegir** la prueba correcta y redactar bien la conclusión. Este modelo está construido con esa lógica.

> **Respuesta directa.** Para elegir el contraste correcto solo hacen falta tres respuestas: cuántos grupos se comparan, si los grupos son independientes o son los mismos sujetos medidos dos veces, y de qué tipo es la variable que se mide. Con esas tres, el diagrama de decisión deja normalmente una sola opción.

## Cómo usar este modelo

Hazlo en dos horas, con calculadora y tablas. Antes de operar en cada ejercicio, escribe en el margen el tipo de cada variable y el diseño del estudio: ese hábito es lo que convierte un examen de Bioestadística en algo mecánico.

---

## Examen

**Ejercicio 1 (1,5 puntos).** Un estudio recoge, de cada paciente: edad en años, sexo, grado de dolor (leve, moderado o grave), número de ingresos previos, grupo sanguíneo y tensión arterial sistólica. Clasifica cada variable. Con las tensiones $118, 122, 130, 134, 140, 146, 150$ mmHg, calcula media, mediana y rango.

**Ejercicio 2 (1,5 puntos).** Una prueba diagnóstica se aplica a 1000 personas, de las cuales 100 tienen la enfermedad. La prueba da positivo en 90 enfermos y en 45 sanos. Calcula sensibilidad, especificidad, valor predictivo positivo y valor predictivo negativo, e interpreta el resultado.

**Ejercicio 3 (1,5 puntos).** En una muestra de 400 pacientes, 120 presentan hipertensión. Construye un intervalo de confianza al 95 % para la proporción poblacional.

**Ejercicio 4 (1,5 puntos).** Se comparan dos tratamientos. Grupo A: $n=25$, $\\bar{x}=7{,}2$, $s=1{,}5$. Grupo B: $n=25$, $\\bar{x}=6{,}4$, $s=1{,}6$. Contrasta al 5 % si hay diferencia de medias.

**Ejercicio 5 (1,5 puntos).** A ocho pacientes se les mide un marcador antes y después de una intervención. Las diferencias (antes − después) son $5, 3, 6, 2, 4, 7, 3, 2$. Contrasta al 5 % si la intervención produce cambio.

**Ejercicio 6 (1,5 puntos).** En un ensayo, de 100 pacientes tratados mejoran 60, y de 100 con placebo mejoran 40. Contrasta al 5 % si hay asociación entre tratamiento y mejoría.

**Ejercicio 7 (1 punto).** Indica qué prueba estadística usarías en cada caso y por qué:

$$a)\\ \\text{Hemoglobina media en dos grupos independientes.}$$
$$b)\\ \\text{Tensión antes y después en los mismos pacientes.}$$
$$c)\\ \\text{Relación entre tabaquismo (sí/no) y EPOC (sí/no).}$$
$$d)\\ \\text{Media de un marcador en tres grupos de tratamiento.}$$

---

## Soluciones paso a paso

### Ejercicio 1

| Variable | Tipo |
|---|---|
| Edad en años | Cuantitativa continua |
| Sexo | Cualitativa nominal |
| Grado de dolor | Cualitativa **ordinal** |
| Número de ingresos previos | Cuantitativa discreta |
| Grupo sanguíneo | Cualitativa nominal |
| Tensión arterial sistólica | Cuantitativa continua |

La suma de las siete tensiones es 940:

$$\\bar{x}=\\frac{940}{7}\\approx\\mathbf{134{,}3\\ \\text{mmHg}}.$$

Con siete datos ordenados, la **mediana** es el cuarto: $\\mathbf{134}$ mmHg. El **rango** es $150-118=\\mathbf{32}$ mmHg.

> La distinción entre nominal y ordinal no es un tecnicismo: decide si se puede calcular una mediana y qué prueba estadística es admisible después. «Leve, moderado, grave» tiene orden; «A, B, AB, 0» no.

### Ejercicio 2

Organizamos la información en la tabla $2\\times2$:

| | Enfermo | Sano | Total |
|---|---|---|---|
| Prueba + | 90 | 45 | 135 |
| Prueba − | 10 | 855 | 865 |
| **Total** | **100** | **900** | **1000** |

$$\\text{Sensibilidad}=\\frac{90}{100}=\\mathbf{0{,}90},\\qquad \\text{Especificidad}=\\frac{855}{900}=\\mathbf{0{,}95}.$$

$$VPP=\\frac{90}{135}\\approx\\mathbf{0{,}667},\\qquad VPN=\\frac{855}{865}\\approx\\mathbf{0{,}988}.$$

**Interpretación.** La prueba es buena: detecta al 90 % de los enfermos y descarta correctamente al 95 % de los sanos. Y aun así, **un tercio de los positivos no está enfermo**. El motivo es la prevalencia: con solo un 10 % de enfermos, hay tantos sanos que incluso un 5 % de falsos positivos produce 45 casos, comparables a los 90 verdaderos positivos.

> Sensibilidad y especificidad son propiedades de la prueba. Los valores predictivos dependen además de la prevalencia, y por eso la misma prueba se comporta de forma muy distinta en cribado poblacional y en consulta especializada. Es la pregunta de interpretación más frecuente del bloque.

### Ejercicio 3

$$\\hat{p}=\\frac{120}{400}=0{,}30.$$

$$\\mathrm{EE}=\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}=\\sqrt{\\frac{0{,}30\\cdot0{,}70}{400}}=\\sqrt{0{,}000525}\\approx0{,}0229.$$

$$IC_{95\\%}=0{,}30\\pm1{,}96\\cdot0{,}0229=\\mathbf{(0{,}255;\\ 0{,}345)}.$$

Es decir, entre el 25,5 % y el 34,5 %. Las condiciones de aplicación se cumplen porque $n\\hat p=120$ y $n(1-\\hat p)=280$ son ambos mayores que 10.

### Ejercicios 4 y 5: contrastes de medias

**Ejercicio 4. Dos grupos independientes → $t$ de Student para muestras independientes.**

$$H_0:\\mu_A=\\mu_B \\qquad H_1:\\mu_A\\neq\\mu_B$$

Varianza combinada:

$$s_p^2=\\frac{24\\cdot1{,}5^2+24\\cdot1{,}6^2}{48}=\\frac{54+61{,}44}{48}\\approx2{,}405\\ \\Rightarrow\\ s_p\\approx1{,}551.$$

$$\\mathrm{EE}=s_p\\sqrt{\\tfrac1{25}+\\tfrac1{25}}=1{,}551\\cdot0{,}2828\\approx0{,}4387.$$

$$t=\\frac{7{,}2-6{,}4}{0{,}4387}\\approx\\mathbf{1{,}824},\\qquad gl=48.$$

El valor crítico bilateral al 5 % es $t_{0{,}975;48}\\approx2{,}011$. Como $1{,}824<2{,}011$, **no se rechaza $H_0$** ($p\\approx0{,}074$).

**Redacción que puntúa:** «Con un nivel del 5 %, no hay evidencia suficiente para afirmar que las medias difieran.» No se ha demostrado que sean iguales: con $n=25$ por grupo, la potencia para detectar una diferencia de 0,8 puntos es limitada.

**Ejercicio 5. Mismos sujetos medidos dos veces → $t$ apareada.** Se trabaja con las diferencias, no con los dos grupos por separado.

$$\\bar{d}=\\frac{32}{8}=4,\\qquad s_d^2=\\frac{24}{7}\\approx3{,}429\\ \\Rightarrow\\ s_d\\approx1{,}852.$$

$$\\mathrm{EE}=\\frac{1{,}852}{\\sqrt8}\\approx0{,}655\\ \\Rightarrow\\ t=\\frac{4}{0{,}655}\\approx\\mathbf{6{,}11},\\qquad gl=7.$$

Con $t_{0{,}975;7}=2{,}365$, se **rechaza $H_0$** ($p<0{,}001$): la intervención produce un cambio estadísticamente significativo.

> Usar la prueba de muestras independientes cuando los datos están apareados es el error que más puntos cuesta en este bloque. Pierde toda la información del emparejamiento y suele dar un resultado no significativo cuando sí lo hay.

### Ejercicio 6

Variables cualitativas en una tabla $2\\times2$ → **chi-cuadrado de independencia**.

| | Mejora | No mejora | Total |
|---|---|---|---|
| Tratamiento | 60 | 40 | 100 |
| Placebo | 40 | 60 | 100 |
| **Total** | **100** | **100** | **200** |

Las frecuencias esperadas, $E_{ij}=\\dfrac{\\text{total fila}\\times\\text{total columna}}{n}$, valen 50 en las cuatro casillas.

$$\\chi^2=\\sum\\frac{(O-E)^2}{E}=4\\cdot\\frac{10^2}{50}=\\mathbf{8{,}0},\\qquad gl=(2-1)(2-1)=1.$$

Como $8{,}0>3{,}841$, **se rechaza la independencia** ($p\\approx0{,}005$): hay asociación entre el tratamiento y la mejoría.

Si la asignatura exige la corrección de Yates por continuidad:

$$\\chi^2_{\\text{Yates}}=4\\cdot\\frac{(10-0{,}5)^2}{50}=7{,}22,$$

que lleva a la misma conclusión.

### Ejercicio 7

**a)** $t$ de Student para muestras independientes: dos grupos distintos, variable cuantitativa. Si no se cumple la normalidad, la alternativa es la U de Mann-Whitney.

**b)** $t$ apareada: los mismos sujetos medidos dos veces. La alternativa no paramétrica es el test de Wilcoxon de rangos con signo.

**c)** Chi-cuadrado de independencia: las dos variables son cualitativas. Con frecuencias esperadas pequeñas, test exacto de Fisher.

**d)** ANOVA de un factor: tres grupos, variable cuantitativa. Si es significativa, hacen falta comparaciones post hoc para saber **entre qué pares** está la diferencia.

---

## Baremo de corrección

| Ejercicio | Contenido | Puntos |
|---|---|---|
| 1 | Tipos de variable y descriptiva | 1,5 |
| 2 | Sensibilidad, especificidad y valores predictivos | 1,5 |
| 3 | Intervalo de confianza para una proporción | 1,5 |
| 4 | $t$ de Student para muestras independientes | 1,5 |
| 5 | $t$ apareada | 1,5 |
| 6 | Chi-cuadrado de independencia | 1,5 |
| 7 | Elección razonada de la prueba | 1 |

## Qué repasar según dónde hayas fallado

- **Ejercicio 1.** Si la clasificación de variables falla, falla todo lo demás. Es el bloque con mejor relación entre esfuerzo y nota de la asignatura.
- **Ejercicio 2.** La interpretación del valor predictivo con prevalencia baja es pregunta fija de examen. Repásala con el árbol de frecuencias delante.
- **Ejercicios 4 y 5.** Repasa [la t de Student con ejercicios resueltos](/blog/t-student-psicologia-ejercicios-resueltos/) y, sobre todo, cómo distinguir apareado de independiente.
- **Ejercicio 6.** Vuelve a [chi-cuadrado y tablas de contingencia](/blog/chi-cuadrado-psicologia-tablas-contingencia/).
- **Ejercicio 7.** Repasa [qué prueba estadística utilizar](/blog/que-prueba-estadistica-utilizar-guia-test-correcto/) y quédate con el diagrama de decisión.
- **Si arrastras miedo a los números**, empieza por [cómo aprobar Estadística sin base matemática](/blog/como-aprobar-estadistica-psicologia-sin-base-matematica/).

## Siguiente paso

Si has calculado bien y has fallado en la elección de la prueba o en la redacción de la conclusión, el plan de estudio no es repasar fórmulas: es trabajar enunciados. En [clases particulares de Bioestadística](/clases-particulares/bioestadistica-universidad/) se empieza por ahí, con casos clínicos y con el software que use tu asignatura.
`;export{a as default};
