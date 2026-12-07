# Auditoría SEO y de conversión — Método Nebula
**Datos:** Search Console, 6 nov – 3 dic 2026 (28 días) · export `metodonebula.es-Performance-on-Search-2026-12-06.xlsx`
**Fecha del informe:** 6 de diciembre de 2026

---

## 1. Dónde estás

| Métrica | Valor |
|---|---|
| Clics | 1.556 |
| Impresiones | 113.511 |
| CTR | 1,37 % |
| Posición media | 8,1 |
| Tendencia | 34 clics/día (6 nov) → 89–105 clics/día (1–3 dic) |

El crecimiento es real y fuerte: has multiplicado por ~2,5 el tráfico diario en cuatro semanas. 420 URLs en sitemap, 403 con impresiones — la indexación **no** es un problema.

**Geografía:** España 838 clics (54 %), México 281, Venezuela 67, Ecuador 63, Perú 56, Colombia 44, Argentina 41, Chile 32.
**Dispositivo:** ordenador 946 clics (CTR 1,69 %), móvil 565 (CTR 1,02 %), tablet 45.

### Rendimiento por bloque de contenido

| Bloque | Clics | Impresiones | URLs | CTR | **Clics/URL** |
|---|---|---|---|---|---|
| Universidad / cálculo | 940 | 102.459 | 199 | 0,92 % | 4,7 |
| **ESO** | **423** | 11.887 | **41** | **3,56 %** | **10,3** |
| **Bachillerato** | **118** | 3.372 | **20** | **3,50 %** | **5,9** |
| Selectividad / PAU | 35 | 1.393 | 46 | 2,51 % | 0,76 |
| Internacional (GCSE/IB en inglés) | 30 | 7.808 | 76 | 0,38 % | 0,39 |
| Páginas comerciales (todas) | 2 | 398 | 10 | 0,50 % | 0,2 |

Esta tabla es el informe entero resumido. **El contenido de ESO rinde 26 veces más por artículo que el internacional y casi 4 veces más en CTR que el universitario.**

---

## 2. El problema que cuesta dinero

### 2.1 No existe página comercial de ESO ni de Bachillerato

541 clics al mes (35 % del total) llegan a artículos de ESO y Bachillerato, con el mejor CTR del sitio. No tienen ningún sitio comercial al que ir.

Catálogo actual de `/clases-particulares/`: ingeniería, ciencias, económicas, matemáticas-universidad, física-ingeniería, estadística-universidad, química, economía-ade, programación-universidad, selectividad, gcse-ib, cálculo-universitario, álgebra-lineal, y páginas de asignatura UA. **Ni una sola página de ESO o Bachillerato.**

Peor: el artículo nº1 del sitio (`proporcionalidad-directa-inversa-2-eso-ejercicios`, 199 clics, CTR 5,79 %) termina con el CTA **"Comprobar mi asignatura en el Campus"** — y el Campus es de GCSE, IB y universidad. Una madre buscando ayuda para su hijo de 2º ESO no tiene nada que pulsar.

**Acción (prioridad 1):**
- Crear `/clases-particulares/matematicas-eso/`, `/clases-particulares/fisica-quimica-eso/`, `/clases-particulares/matematicas-bachillerato/`, `/clases-particulares/fisica-bachillerato/`.
- Reapuntar el `relatedService` de los ~61 artículos de ESO/Bachillerato a esas páginas.
- Sustituir el CTA "Campus" por uno contextual al nivel del artículo.

### 2.2 Las páginas comerciales son demasiado cortas para rankear

| Página | Palabras |
|---|---|
| `/clases-particulares/` (hub principal) | **259** |
| `/clases-particulares/selectividad/` | 439 |
| `/clases-particulares/matematicas-universidad/` | 480 |
| `/clases-particulares/universidad-malaga/` | 306 |
| `/preparacion-examenes/matematicas-selectividad/` | 897 |

De 1.000 consultas en el export, **solo 9 tienen intención comercial** y suman **1 clic** sobre 269 impresiones:

| Consulta | Impresiones | Posición |
|---|---|---|
| preparacion matematicas selectividad | 71 | 21,9 |
| preparar selectividad matematicas | 69 | 26,6 |
| preparar matematicas para selectividad | 58 | 16,3 |
| selectividad online | 24 | 92,5 |
| clases de cálculo para universitarios | 16 | 7,4 |
| preparación ebau matemáticas | 13 | 18,1 |

Google ya te muestra para estas búsquedas pero en posición 16–27. Con 400 palabras no se sube de ahí.

**Acción (prioridad 1):** llevar cada página comercial a 1.100–1.500 palabras con bloques que Google y el usuario esperan: qué incluye exactamente, cómo es una sesión, rango de precio o explicación del modelo, modalidad y horarios, resultados razonables, 8–10 preguntas frecuentes, 3 testimonios reales.

### 2.3 No hay reseñas estructuradas en el sitio

Tienes opiniones en tusclasesparticulares y las enlazas, pero el sitio no emite `Review` ni `AggregateRating`. En SERP comercial las estrellas son lo que más mueve el CTR. Los testimonios de la home existen en texto plano, sin marcado.

**Acción:** marcado `Review` con autor y fecha en las páginas comerciales (solo reseñas reales y verificables), y `Offer`/`priceRange` en el schema `Service`.

### 2.4 El 48 % de los artículos no tiene imagen

176 de 370 artículos llevan `image: /favicon.svg`, es decir, sin imagen propia. En móvil —36 % de tus clics y el CTR más bajo (1,02 %)— la miniatura es la mitad de la decisión de clic.

**Acción:** generar una imagen por artículo. Ya tienes el pipeline de LaTeX (`npm run latex:assets`) produciendo SVG de calidad: extender ese generador a los artículos sin imagen, empezando por los 40 con más impresiones.

### 2.5 Cero artículos con FAQPage

369 páginas de blog, 0 con `FAQPage`. Las páginas comerciales sí lo tienen, pero con solo 2 preguntas.

---

## 3. Dónde estás gastando esfuerzo sin retorno

### 3.1 Contenido internacional (GCSE / IGCSE / IB en inglés) — congelar

76 URLs con impresiones → **30 clics**. CTR 0,38 %. `gcse-maths-similarity-area-volume-scale-factors-en` tiene 2.779 impresiones y 3 clics (0,11 %).

Las consultas en inglés que te ven son del tipo "ib physics formula booklet" (posición 38) o "gcse mark scheme" (posición 21): búsquedas de **material oficial**, no de explicación. Compites contra Save My Exams, Physics & Maths Tutor y BBC Bitesize, con años de autoridad y backlinks en un mercado que no es el tuyo.

**No borres nada** (esas páginas no hacen daño y el 2 % de clics internacionales es gratis). Pero **cero artículos nuevos en inglés**. Mantén la página de servicio `/clases-particulares/gcse-ib/` para los alumnos de colegios británicos en España, que es por donde realmente entran esos clientes: ese canal es local, no de búsqueda en inglés.

### 3.2 Head terms de cálculo — dejar de perseguirlos

| Consulta | Impresiones | Clics | CTR | Pos. |
|---|---|---|---|---|
| integrales | 6.215 | 22 | 0,35 % | 8,8 |
| derivadas | 3.307 | 14 | 0,42 % | 8,9 |
| integral | 2.041 | 0 | 0,00 % | 7,8 |
| integracion por partes | 1.478 | 4 | 0,27 % | 9,0 |
| que es la derivada | 679 | 1 | 0,15 % | 8,1 |

Tus títulos aquí están bien escritos — el problema no es el snippet. La intención de "integrales" a secas es **calculadora** (Symbolab, calculadora-de-integrales) y **Wikipedia**, más lo que se lleve el resumen con IA. Un artículo explicativo en posición 8 no captura esa intención por mucho que mejore el título.

Estas 199 URLs te dan 940 clics y son la base de tu autoridad temática: **mantenlas y actualízalas**, pero no inviertas más artículos nuevos ahí. El coste de oportunidad es enorme comparado con ESO.

### 3.3 Selectividad: no es fracaso, es calendario

46 URLs → 35 clics. Parece malo, pero la demanda de PAU se concentra de **marzo a junio**. No añadas más ahora; el momento de reforzar ese bloque es **finales de febrero**.

---

## 4. Dónde está el crecimiento: plan de artículos

### El patrón que funciona

Formato: **[tema concreto] + [curso] + "ejercicios/problemas resueltos"**, en español, nivel ESO/Bachillerato.

Evidencia en tus propios datos:

| Artículo | Clics | CTR | Pos. |
|---|---|---|---|
| examen-matematicas-2-eso-modelo-resuelto | 33 | **10,25 %** | 8,9 |
| derivadas-2-bachillerato-ejercicios-examen | 24 | **8,60 %** | 8,6 |
| semejanza-escalas-2-eso-problemas-resueltos | 27 | **7,78 %** | 7,1 |
| proporcionalidad-directa-inversa-2-eso-ejercicios | 199 | 5,79 % | 7,5 |
| series-taylor-maclaurin-ejercicios-resueltos | 23 | 5,39 % | 9,4 |
| molaridad-disoluciones-1-bachillerato-ejercicios | 10 | 5,21 % | 6,7 |
| plano-inclinado-1-bachillerato-ejercicios-resueltos | 43 | 4,06 % | 7,1 |

**El formato con mejor CTR de todo el sitio es "examen modelo resuelto" (10,25 %) y solo existe uno.** Esa es la mina.

### 4.1 Serie "Examen resuelto" — máxima prioridad (publicar en diciembre–enero)

Un examen tipo completo con enunciados, soluciones paso a paso y criterios de corrección. Coincide con evaluaciones y recuperaciones de enero.

1. Examen de Matemáticas 1º ESO resuelto (modelo primer trimestre)
2. Examen de Matemáticas 3º ESO resuelto (modelo primer trimestre)
3. Examen de Matemáticas 4º ESO académicas resuelto
4. Examen de Matemáticas 4º ESO aplicadas resuelto
5. Examen de Física y Química 3º ESO resuelto
6. Examen de Física y Química 4º ESO resuelto
7. Examen de Matemáticas I 1º Bachillerato resuelto
8. Examen de Matemáticas II 2º Bachillerato resuelto
9. Examen de Física 2º Bachillerato resuelto
10. Examen de Química 2º Bachillerato resuelto
11. Examen de Matemáticas CCSS I resuelto
12. Examen de Matemáticas CCSS II resuelto

*(El de 2º ESO ya existe y rinde al 10,25 % — replicar la plantilla exacta.)*

### 4.2 Recuperaciones de enero — publicar antes del 7 de enero

13. Cómo aprobar la recuperación de Matemáticas de ESO en dos semanas
14. Cómo recuperar Matemáticas de 1º Bachillerato: plan de 15 días
15. Cómo recuperar Física y Química: qué entra de verdad y cómo estudiarlo
16. Recuperación de Matemáticas II: los 8 ejercicios que más caen

Estos son los artículos con mayor puente comercial del plan: quien busca "recuperación" tiene fecha y urgencia.

### 4.3 Ampliar el filón ESO demostrado

Tus mejores páginas son de proporcionalidad, escalas, factores de conversión y ecuaciones. Completa el temario con el mismo formato:

**Matemáticas ESO**
17. Ecuaciones de primer grado 1º ESO: problemas resueltos
18. Fracciones y operaciones combinadas 1º ESO: ejercicios resueltos
19. Potencias y notación científica 2º ESO: ejercicios resueltos
20. Sistemas de ecuaciones 3º ESO: los 4 métodos con ejercicios
21. Funciones cuadráticas y parábolas 3º ESO: ejercicios resueltos
22. Estadística y gráficos 3º ESO: media, mediana, moda y ejercicios
23. Probabilidad 4º ESO: ejercicios resueltos paso a paso
24. Radicales y potencias 4º ESO: ejercicios resueltos
25. Trigonometría 4º ESO: razones, resolución de triángulos y ejercicios
26. Geometría analítica 4º ESO: vectores y rectas con ejercicios *(ya tienes 15 impresiones en pos. 12,5 sin artículo propio)*
27. Progresiones aritméticas y geométricas 3º ESO: ejercicios

**Física y Química ESO**
28. Formulación inorgánica 3º ESO: reglas y ejercicios resueltos *(tienes uno en posición 30 — rehacerlo)*
29. Leyes de los gases 4º ESO: ejercicios resueltos
30. Reacciones químicas y ajuste 3º ESO: ejercicios
31. Fuerzas y leyes de Newton 4º ESO: problemas resueltos
32. Energía, trabajo y potencia 4º ESO: problemas resueltos
33. Densidad y cambios de estado 2º ESO: ejercicios resueltos

### 4.4 Bachillerato (CTR 3,50 %, solo 20 artículos)

34. Límites y continuidad 1º Bachillerato: ejercicios resueltos
35. Trigonometría 1º Bachillerato: identidades y ecuaciones resueltas
36. Vectores y rectas en el plano 1º Bachillerato: ejercicios
37. Integrales 2º Bachillerato: ejercicios de examen resueltos
38. Matrices y determinantes 2º Bachillerato: ejercicios resueltos
39. Geometría en el espacio 2º Bachillerato: rectas y planos resueltos
40. Probabilidad y Bayes 2º Bachillerato: ejercicios de examen
41. Campo gravitatorio 2º Bachillerato: problemas resueltos
42. Campo eléctrico 2º Bachillerato: problemas resueltos
43. Equilibrio químico y Kc/Kp 2º Bachillerato: ejercicios resueltos
44. Ácido-base y pH 2º Bachillerato: ejercicios resueltos
45. Redox y ajuste por ion-electrón: ejercicios resueltos

### 4.5 Consultas con demanda y sin página buena (arreglar ya)

| Consulta | Impresiones | Posición | Acción |
|---|---|---|---|
| integrales impropias | 87 | 18,4 | ya tienes artículo en pos. 8,1 — hay canibalización, revisar |
| preparacion matematicas selectividad | 71 | 21,9 | reforzar `/preparacion-examenes/matematicas-selectividad/` |
| preparar selectividad matematicas | 69 | 26,6 | ídem |
| preparar matematicas para selectividad | 58 | 16,3 | ídem |
| problemas de proporcionalidad directa e inversa | 47 | 16,5 | versión genérica sin curso |
| ecuaciones trigonométricas 1 bachillerato | 109 | 9,1 | artículo propio (nº 35) |
| factores de conversion fisica y quimica 3 eso | 54 | 9,1 | ampliar el existente |
| ecuaciones bicuadradas 4 eso | 46 | 8,6 | ampliar el existente |

### 4.6 Calendario

| Periodo | Foco |
|---|---|
| **Diciembre** | Páginas comerciales ESO/Bachillerato + serie "Examen resuelto" (1–12) |
| **Enero** | Recuperaciones (13–16) + ESO temario (17–27) |
| **Febrero** | Física y Química ESO (28–33) + Bachillerato (34–39) |
| **Marzo–abril** | Refuerzo PAU: actualizar las 46 URLs de selectividad, modelos por comunidad |
| **Mayo–junio** | Pico PAU: contenido de última semana, errores típicos, gestión del tiempo |
| **Julio–agosto** | Universidad: septiembre y recuperaciones de primero |

### 4.7 Palabras clave: dónde poner el foco

**Perseguir** (long tail, intención de aprender, CTR 4–10 %):
`[tema] [curso] ejercicios resueltos` · `examen [asignatura] [curso] resuelto` · `problemas de [tema] [curso]` · `cómo recuperar [asignatura]` · `[tema] explicación paso a paso`

**Perseguir** (comercial, long tail — aquí está el cliente):
`clases particulares matemáticas 2 bachillerato online` · `profesor particular física y química ESO online` · `preparar selectividad matemáticas online` · `clases de cálculo I online` · `clases particulares [asignatura] [universidad]` *(ya tienes las páginas de UA, UCA, UMU, UMA, UNIZAR, UPV, UV — están vacías de contenido: 306–450 palabras)*

**No perseguir:**
`integrales` · `derivadas` · `integral` · `qué es una derivada` (intención de calculadora/wiki) · cualquier término GCSE/IB en inglés · `clases particulares matemáticas` a secas (dominado por Superprof, tusclasesparticulares, Classgap — no se gana con un sitio propio).

---

## 5. Front: qué cambiar

El diseño ya es premium y contenido. Dark navy, tipografía editorial, mucho aire, nada estridente. No hay que rehacerlo — hay que corregir cuatro cosas que rompen la discreción y tres que cuestan conversión.

### 5.1 Lo que rompe el "premium discreto"

**a) El degradado tricolor del H1.** `nebula-gradient-text` va de cian `#2cebff` a azul a violeta `#8b5cf6`. Es el elemento más llamativo de la página y el que más la aleja del registro premium. Un H1 en blanco cálido sólido, con solo la palabra destacada (*avanzar*) en cursiva y en oro, es más caro visualmente y más legible.

**b) Tienes el oro definido y sin usar.** `--gold: #D6B15E` y `--gold-soft: #E6C875` están en los tokens y apenas aparecen. Es exactamente el acento "premium discreto" que buscas. Propuesta de jerarquía cromática:
- Oro: etiquetas de sección (`01 / TU PUNTO DE PARTIDA`), palabra destacada del H1, filetes.
- Azul `--primary`: solo el CTA principal y los enlaces.
- Retirar cian `--electric` y violeta `--violet` de todo lo decorativo.

**c) El glow del botón CTA.** El resplandor azul del botón principal es lo que más "startup" lo hace parecer. Relleno sólido, borde de 1 px más claro, sombra mínima.

**d) El `nebula-aurora` del hero.** Bájalo de `opacity-60` a ~0,3. La textura debe intuirse, no verse.

### 5.2 Lo que cuesta conversión

**e) El H1 de la home no contiene ninguna palabra clave.** "Entender cambia la forma de avanzar" es una buena frase de marca y no hay que tirarla, pero la home solo tiene 51 impresiones al mes. Mantén el claim como H1 y añade inmediatamente debajo una línea descriptiva real: *"Clases particulares online de Matemáticas, Física, Química y Estadística — ESO, Bachillerato, Selectividad y Universidad."* Hoy el subtítulo dice solo "Clases particulares con rigor académico y atención real", que no nombra ni una asignatura ni un nivel.

**f) La prueba social está enterrada.** Los testimonios aparecen en la sección 04, después de cinco scrolls. Sube una franja discreta justo bajo el hero: dos frases de alumno + "6 años · ESO a Universidad". Sin estrellas grandes ni tarjetas de colores — una línea tipográfica.

**g) El CTA de los artículos no corresponde al lector.** En un artículo de 2º ESO el botón dice "Comprobar mi asignatura en el Campus". Debe decidirse por nivel:
- ESO/Bachillerato → "Ver clases particulares de Matemáticas de ESO" (a la página nueva)
- PAU → "Ver preparación de Selectividad"
- Universidad → Campus / página de asignatura

Y en móvil, una barra inferior fina y discreta con un solo enlace, que aparezca al 60 % de scroll.

### 5.3 Técnico

**h) Fuentes bloqueantes.** Sora e Inter se cargan con `<link rel="stylesheet">` desde Google Fonts, que bloquea el render. Con un CTR móvil de 1,02 % y 565 clics móviles al mes, el LCP importa. Autoaloja las dos fuentes en `/assets/fonts/` con `font-display: swap` y `preload` del woff2 del peso 600.

**i) Anclas compitiendo en SERP.** En GSC aparecen como URLs separadas `.../que-son-las-derivadas-y-para-que-se-utilizan/#la-idea-basica` (1.259 impresiones, 0 clics), `#para-que-se-utilizan` (1.225, 0), `#pendiente-de-la-tangente` (1.185, 0). Son los "jump links" de Google: no dañan, pero indican que Google no encuentra una respuesta directa clara en el cuerpo. Reforzar el bloque "Respuesta directa" de cada artículo (ya existe el patrón) ayuda a consolidar.

---

## 6. Orden de ejecución

| # | Acción | Esfuerzo | Impacto |
|---|---|---|---|
| 1 | 4 páginas comerciales ESO/Bachillerato + reapuntar `relatedService` | Medio | **Alto** |
| 2 | CTA contextual por nivel en los artículos | Bajo | **Alto** |
| 3 | Serie "Examen resuelto" (12 artículos) | Alto | **Alto** |
| 4 | Ampliar páginas comerciales a 1.100–1.500 palabras | Medio | Alto |
| 5 | Artículos de recuperación de enero (4) | Bajo | Alto |
| 6 | Imágenes para los 40 artículos sin imagen con más impresiones | Medio | Medio |
| 7 | Ajustes de front: oro, H1, glow, aurora | Bajo | Medio |
| 8 | `Review` + `AggregateRating` + `FAQPage` | Bajo | Medio |
| 9 | Autoalojar fuentes | Bajo | Medio |
| 10 | Rellenar las páginas por universidad | Medio | Medio |
| — | *Congelar contenido en inglés y head terms de cálculo* | — | — |

---

## 7. Qué medir

Deja de mirar el total de clics (está dominado por cálculo universitario y no convierte). Sigue estas cuatro cifras:

1. **Clics de España** — hoy 838/mes. Objetivo a 90 días: 1.800.
2. **Clics al bloque ESO + Bachillerato** — hoy 541/mes. Objetivo: 1.500.
3. **Impresiones de consultas comerciales** — hoy 269/mes. Objetivo: 3.000.
4. **Contactos recibidos** — la única que importa de verdad. Mide el origen.

---

## 7. Estado de ejecución

Actualizado el 6 de diciembre de 2026.

### Hecho

| Apartado | Estado |
|---|---|
| 2.1 Páginas comerciales de ESO y Bachillerato | **Hecho.** Cuatro páginas nuevas (1.248–1.389 palabras, 9 FAQ cada una) y títulos de `matematicas-universidad`, `fisica-ingenieria` y `quimica` acotados para evitar canibalización. |
| 2.1 CTA contextual por nivel | **Hecho.** `src/lib/post-cta.mjs`, compartido por la app y el generador estático. `relatedService` reapuntado en 58 artículos; eliminados 3 enlaces muertos. |
| 4.7 Páginas de universidad vacías | **Hecho.** 28 páginas de asignatura (4 por universidad, siempre Cálculo y Programación más una de salud o estadística), enlazadas desde los 7 hubs. Sin códigos ni ECTS: ver nota sobre `university-coverage.json`. |
| 4.1 Serie «Examen resuelto» | **Hecho (10 de 12).** Ver detalle abajo. |
| 4.2 Recuperaciones de enero | **Hecho (4 de 4).** |

### Serie «Examen resuelto»: detalle

Publicados con el mismo formato (modelo completo de 7–8 ejercicios, soluciones paso a paso, baremo de corrección y guía de repaso por error), 985–1.263 palabras:

1. Matemáticas 1º ESO — nuevo
2. Matemáticas 2º ESO — **ampliado** de 199 a 1.055 palabras (es la URL con mejor CTR del sitio, 10,25 %)
3. Matemáticas 3º ESO — **ampliado** de 218 a 1.000 palabras
4. Matemáticas 4º ESO académicas — nuevo
5. Matemáticas 4º ESO aplicadas — nuevo
6. Física y Química 3º ESO — nuevo
7. Física y Química 4º ESO — nuevo
8. Matemáticas I 1º Bachillerato — nuevo
9. Matemáticas II 2º Bachillerato — nuevo
10. Física 2º Bachillerato — nuevo
11. Química 2º Bachillerato — nuevo
12. Matemáticas CCSS I 1º Bachillerato — nuevo

**No se publica un modelo genérico de Matemáticas CCSS II**: el sitio ya tiene 18 artículos de exámenes PAU de CCSS por comunidad y convocatoria. Un modelo genérico competiría con ellos por las mismas consultas.

### Enlazado interno

Los 25 artículos de ESO y Bachillerato con tráfico (incluido `proporcionalidad-directa-inversa-2-eso-ejercicios`, 199 clics/mes) enlazan ahora al modelo de examen de su nivel en primera posición de `relatedPosts`.

### Reorientación de diciembre de 2026: universidad, IGCSE/IB y Selectividad

El plan original priorizaba ESO por rendimiento por URL. A petición del cliente, el foco pasa a
universidad, programas internacionales y Selectividad, que son los segmentos que quiere atender.
La corrección que hace viable ese giro es de **formato**, no de tema: el contenido universitario
e internacional que rinde mal es el de artículos explicativos sobre head terms
(«integrales», «gcse maths similarity») y el escrito en inglés para el mercado británico.

Lo que sí funciona en estos segmentos:

- **Universidad:** el formato «examen resuelto» (CTR 10,25 % en el sitio) aplicado a asignaturas
  concretas, y el contenido ligado al calendario de convocatorias.
- **IGCSE / IB:** contenido **en español** dirigido a familias de colegios británicos e
  internacionales **en España**. Es un mercado local, no de búsqueda en inglés, y estaba sin cubrir:
  de 97 artículos internacionales, solo 4 estaban en español.
- **Selectividad:** las consultas estructurales (nota de admisión, ponderaciones, fase voluntaria)
  tienen demanda todo el año, a diferencia de los modelos de examen por comunidad.

Publicado en esta fase: 10 páginas comerciales (4 de asignatura universitaria, 2 de Selectividad
por asignatura, 4 de programas internacionales) y 16 artículos (8 modelos de examen universitario,
2 de calendario de convocatorias, 4 de IB/IGCSE en español, 2 de Selectividad estructural).

### Pendiente

- 4.3 Ampliar el filón ESO: artículos 17–27 del plan.
- 4.3 Física y Química ESO: artículos 28–33.
- 4.4 Bachillerato: artículos 34–45.
- 4.5 Reforzar `/preparacion-examenes/matematicas-selectividad/` y revisar la canibalización de «integrales impropias».
- Imágenes propias para los 176 artículos que usan `image: /favicon.svg`.
- Schema `Review` / `AggregateRating`.
- Autoalojar Sora e Inter en `/assets/fonts/` con `font-display: swap` y `preload` del peso 600: requiere descargar los `.woff2` de Google Fonts, que no es accesible desde el entorno de desarrollo actual.

### Front ejecutado (apartado 5)

- a) H1 en blanco cálido sólido (`nebula-display-text`), sin degradado tricolor.
- b) Oro promovido: filetes de sección (`nebula-title-line`, `blog-title-line`) y palabra destacada del hero; titulares fuera del cian/violeta.
- c) CTA sin glow: relleno sólido, anillo interior de 1 px y sombra mínima.
- d) `nebula-aurora` con menos croma y opacidad bajada de 0,6 a 0,3 en las siete secciones que la usan.
- e) Subtítulo del hero reescrito con asignaturas y niveles (Matemáticas, Física, Química, Estadística y Programación; de ESO a Universidad) y nota de respaldo.
- f) Franja de prueba social bajo el hero: dos citas de alumnos con antetítulo en oro.
- g) Barra CTA móvil discreta en las páginas con `PageShell`, visible a partir del 60 % de scroll y oculta en `/contacto/`.

### Segunda tanda de diciembre de 2026: profundidad por universidad y A-Level

Ampliación de la reorientación anterior en dos frentes, tras comprobar que el catálogo
`src/content/university-coverage.json` contiene exactamente las 7 universidades que ya tenían hub
(Alicante, Cádiz, Murcia, Málaga, Zaragoza, UPV y Universitat de València): **no falta ninguna
universidad por crear**, así que la ampliación es por asignatura dentro de cada una.

- **14 páginas universidad × asignatura**, dos por universidad, saliendo de los pares
  Cálculo/Programación que ya existían: Análisis Matemático y Física General (UA), Física I de
  Tecnologías Industriales y Estadística de ADE (UCA), Álgebra Lineal de Matemáticas y Química
  General de Biotecnología (UMU), Cálculo de Ingeniería Mecánica y Estadística de Ingeniería de la
  Salud (UMA), Física I de Ingeniería Civil y Álgebra Lineal de Ingeniería Mecánica (UNIZAR),
  Cálculo de Ciencia de Datos y Física de Aeroespacial (UPV), Econometría de Economía y Química
  General del Grado en Química (UV).
- **3 páginas de asignatura independientes de universidad:** Física II y electromagnetismo, Métodos
  Numéricos y Estructuras de Datos y Algoritmos. No se creó una página genérica de Química
  universitaria porque `/clases-particulares/quimica/` ya cubre ese término.
- **1 página de programa internacional:** `/preparacion-examenes/ib-economics/`.
- **7 artículos nuevos:** 4 modelos de examen universitario (Física II, Química General, Métodos
  Numéricos, Estructuras de Datos) y 3 de programas internacionales (papers de IB Economics,
  estructura de los A-Levels, A-Level frente a IB en España).
- **1 artículo ampliado:** `examen-calculo-1-ingenieria-simulacro-resuelto` pasa de 484 a 1.085
  palabras con una segunda tanda de tres ejercicios (L'Hôpital, partes y optimización) y su tabla
  de corrección. Era el único modelo de examen universitario que existía y estaba muy por debajo
  del estándar del formato.

Control de canibalización: solapamiento Jaccard máximo de 0,51 entre cualquier par que incluya una
página nueva, tras reescribir dos páginas que estaban en 0,76 y 0,64 frente a
`/clases-particulares/econometria-universidad/` y `/clases-particulares/calculo-ingenieria-informatica-upv/`.
Todo el código de los artículos de programación y todos los resultados numéricos de los modelos de
examen se han ejecutado y comprobado antes de publicar.

Estado del sitio tras esta tanda: 83 `servicePages`, 583 páginas estáticas y 407 artículos publicados.

### Tercera tanda de diciembre de 2026: Selectividad y consolidación

Cierra los dos puntos abiertos del apartado 4.5 y refuerza el filón de Selectividad.

**Refuerzo de `/preparacion-examenes/matematicas-selectividad/`.** Reescrita al esquema completo que
usan las páginas nuevas: estaba sin `heroLabel`, sin encabezados de sección, con cinco FAQ genéricas
y `problems`/`topics` de una línea. Ahora cubre las tres consultas del apartado 4.5
(«preparacion matematicas selectividad», «preparar selectividad matematicas», «preparar matematicas
para selectividad») con bloques por peso en el examen, gestión de los 90 minutos, elección de opción
y trabajo con los modelos de la comunidad. El CTA pasa del Campus al diagnóstico, igual que en sus
hermanas de Física y Química.

**Nueva página `/preparacion-examenes/matematicas-aplicadas-ccss-selectividad/`.** Era un hueco
claro: había 14 modelos de examen resueltos de CCSS y 6 artículos de bloque, pero ninguna página
comercial propia, así que todos apuntaban a la de Matemáticas II o a nada. Se han reapuntado los
20 artículos: 13 no tenían `relatedService` en absoluto y 6 iban a la página genérica.

**Canibalización de «integrales impropias» resuelta.** El diagnóstico era que nueve artículos tenían
un H2 encabezado por la consulta exacta, compitiendo con el canónico
`integrales-impropias-convergencia-ejercicios`. Se han reescrito siete de esos encabezados para que
no encabecen con la consulta, se han añadido enlaces al canónico desde los dos artículos que no lo
enlazaban, y el canónico ha recibido bloque de respuesta directa, tabla de clasificación por tipos y
tabla de las integrales p.

**Artículos.** Uno nuevo (`matematicas-ii-o-aplicadas-ccss-cual-elegir-selectividad`, que conecta las
dos páginas de Matemáticas) y cuatro ampliados:

| Artículo | Antes | Después |
|---|---|---|
| `matematicas-ccss-pau-2026-comunidad-valenciana` | 165 | 1.094 |
| `subir-nota-selectividad-2027-estrategia` | 392 | 1.057 |
| `preparar-selectividad-con-calendario` | 426 | 896 |
| `series-numericas-criterios-convergencia-universidad` | 440 | 1.256 |

El modelo de CCSS de Comunidad Valenciana estaba publicado con un solo ejercicio de los cuatro, lo
que lo dejaba muy por debajo de sus 13 hermanos; se ha completado con matrices, coste medio,
ingreso acumulado e inferencia, todos comprobados numéricamente.

Estado del sitio: 84 `servicePages`, 585 páginas estáticas y 408 artículos publicados.

### Riesgos detectados y no tocados

- **Encuadre de la serie de exámenes PAU: resuelto el 6 de diciembre de 2026.** Los 46 artículos de
  examen por convocatoria y comunidad (`fisica-pau-*`, `matematicas-ii-pau-*`,
  `matematicas-ccss-pau-*`) abren ahora con una nota que dice que los enunciados están elaborados en
  el formato, el nivel y los bloques de la prueba oficial, que no son transcripción literal, y que
  los originales y los criterios de corrección los publica la administración de la comunidad, con
  enlace a `pau-ebau-evau-selectividad-modelo-oficial`. Los títulos y las descripciones se mantienen
  («examen resuelto» es la consulta real); la expectativa se fija en la propia página. Si en algún
  momento se sustituyen enunciados por los oficiales, hay que retirar la nota de esos artículos.
- **Dos artículos de Biología PAU muy flojos: ampliados el 7 de diciembre de 2026.**
  `pau-biologia-genetica-expresion-genica-ejercicios` pasó de 163 a 1.523 palabras y
  `pau-biologia-enzimas-inhibicion-graficas` de 402 a 1.649. Sigue en pie que Biología **no**
  está entre las materias que se imparten: el cierre de los dos artículos dice explícitamente que
  la preparación de Selectividad cubre Matemáticas II, Matemáticas aplicadas, Física y Química, y
  que a Biología se traslada el método, no la clase. Si alguna vez se ofrece Biología, estos dos
  artículos son la cabeza de ese clúster; si se decide no ofrecerla nunca, son contenido de
  captación y conviene no ampliar más esa rama.

### Cuarta tanda de diciembre de 2026: encuadre de la serie PAU

- Nota de «modelo en el formato oficial» insertada en los 46 artículos de examen PAU por
  convocatoria, justo después del frontmatter y antes de cualquier ejercicio.
- 16 artículos de `fisica-pau-*` no tenían `relatedService` en absoluto: ahora apuntan a
  `/preparacion-examenes/fisica-selectividad/`. Con esto, los 46 artículos de examen de la serie
  tienen ruta comercial propia.
- Verificación: `npm run check`, `test:editorial`, `test:diagnosis`, `tsc --noEmit` y `lint` en
  verde; la nota aparece en 46 de 46 páginas estáticas y el blockquote cierra antes del primer
  párrafo en los 17 artículos que tenían introducción.

### Quinta tanda de diciembre de 2026: los dos artículos de Biología PAU

- `pau-biologia-genetica-expresion-genica-ejercicios`: 163 → 1.523 palabras. Tabla de decisión
  codificante/molde, cuatro ejercicios resueltos (molde → péptido, clasificación de tres
  sustituciones, inserción frente a deleción de tres bases, anticodón/degeneración/longitud) y
  tabla de errores que restan puntos.
- `pau-biologia-enzimas-inhibicion-graficas`: 402 → 1.649 palabras. Tres ejercicios resueltos
  (Michaelis–Menten directo e inverso, identificación del tipo de inhibición a partir de una tabla
  de velocidades, lectura de dobles recíprocos), tabla comparativa de modelos de inhibición y
  tabla de errores.
- Verificación: todas las traducciones del código genético y todos los valores de velocidad se
  comprobaron con un script antes de publicarlos. Solapamiento Jaccard entre los dos artículos:
  0,197.
- Enlace nuevo desde `pau-quimica-cinetica-arrhenius-velocidad` (sección de catalizadores) al
  artículo de enzimas.

### Sexta tanda de diciembre de 2026: primeros diagramas de universidad

Punto de partida: 215 artículos usaban `image: /favicon.svg` como imagen social, frente a 164 con
diagrama propio. De los que no tenían imagen, 94 son de universidad (Matemáticas universitarias,
Estadística, Economía y ADE, Programación y datos).

Nueve diagramas nuevos, compilados con el mismo pipeline que ya existía
(`src/content/latex/*.tex` → `npm run latex:assets` → `public/assets/latex/*.svg`) y con la misma
paleta (`nebula` #6366F1, `spark` #14B8A6, `ink` #334155):

| Artículo | Diagrama |
| --- | --- |
| `metodos-de-integracion-como-elegir` | `integration-method-tree` |
| `ecuaciones-diferenciales-identificar-metodo-correcto` | `ode-method-tree` |
| `que-prueba-estadistica-utilizar-guia-test-correcto` | `statistical-test-tree` |
| `algebra-lineal-nucleo-imagen-rango-ejercicios` | `linear-map-kernel-image` |
| `diagonalizacion-matrices-autovalores-autovectores-ejercicios` | `diagonalization-pdp` |
| `minimos-cuadrados-proyeccion-ortogonal-algebra-lineal` | `least-squares-projection` |
| `multiplicadores-lagrange-extremos-restricciones-ejercicios` | `lagrange-multipliers` |
| `integrales-linea-teorema-green-ingenieria-ejercicios` | `green-theorem-region` |
| `transformada-laplace-edo-condiciones-iniciales-ingenieria` | `laplace-transform-detour` |

Cada uno va en el frontmatter (`image:`, y por tanto en `og:image` y en el schema) y empotrado en el
cuerpo antes del primer H2, siguiendo la convención de los 148 artículos que ya lo hacían así.

**Trampa documentada para las próximas tandas.** En TikZ no se puede usar `\i`, `\r`, `\t`, `\c`,
`\d`, `\b`, `\k`, `\l`, `\o`, `\u`, `\v` ni `\H` como variable de `\foreach`: son macros de
acento de LaTeX y al redefinirlas se rompen caracteres y símbolos dentro de la misma figura. Con
`\foreach \i` la «í» de «característica» salió como otra letra, y con `\foreach \r` el `\nabla`
salió como una «r». Usar nombres de dos letras o más (`\row`, `\rad`, `\ang`).

**Trampa de revisión.** Para revisar varios SVG a la vez hay que enlazarlos con `<img>`, no
incrustarlos en el mismo HTML: dvisvgm numera los glifos con ids repetidos (`g3-114`…) y al
incrustarlos juntos los ids chocan y se ven glifos de otra figura. En el sitio no ocurre porque cada
diagrama es un `<img src>` independiente.

Quedan 206 artículos con `image: /favicon.svg`, de ellos 85 de universidad.

### Séptima tanda de diciembre de 2026: segunda remesa de diagramas de universidad

Diez diagramas más, con el mismo pipeline y la misma paleta. El peso va a estadística aplicada,
que es donde más consultas hay sin imagen propia:

| Artículo | Diagrama |
| --- | --- |
| `anova-un-factor-post-hoc-ejercicios-universidad` | `anova-variance-decomposition` |
| `regresion-logistica-odds-ratio-interpretacion` | `logistic-odds-probability` |
| `regresion-multiple-r2-ajustado-multicolinealidad` | `adjusted-r2-overfitting` |
| `potencia-estadistica-tamano-muestral-como-interpretar` | `power-alpha-beta` |
| `probabilidad-condicionada-bayes-problemas-resueltos` | `bayes-frequency-tree` |
| `newton-raphson-raices-error-convergencia-ingenieria` | `newton-raphson-iteration` |
| `oscilador-armonico-amortiguado-ecuaciones-diferenciales-ingenieria` | `damped-oscillator-regimes` |
| `sql-joins-inner-left-ejercicios-resueltos` | `sql-join-inner-left` |
| `normalizacion-bases-datos-1fn-2fn-3fn` | `normalization-1nf-3nf` |
| `examen-estructuras-datos-algoritmos-resuelto` | `dijkstra-shortest-paths` |

Todos los valores dibujados están comprobados con script: las iteraciones de Newton-Raphson sobre
`x^3-x-1`, las soluciones exactas de los tres regímenes del oscilador, la serie de R² y R² ajustado
con `n=30`, las frecuencias naturales del problema de Bayes (190 de 582 positivos) y el Dijkstra
completo del examen.

El diagrama del examen de Estructuras de Datos no va al principio sino junto al apartado de
Dijkstra, que es donde se usa.

**Error de contenido corregido de paso.** En `examen-estructuras-datos-algoritmos-resuelto` se decía
que el camino alternativo hasta F era «A-C-D-F (14)». Ese camino cuesta 16; el que cuesta 14 es
A-C-B-D-F. Corregido.

**Otra trampa de revisión.** El `python -m http.server` de un solo hilo corta conexiones cuando la
hoja de contacto pide diez SVG a la vez, y el `<img>` afectado aparece en blanco con
`naturalWidth` 0. Parece un SVG roto y no lo es: se confirma abriéndolo suelto o mirando la consola
(`ERR_CONNECTION_RESET`).

Quedan 196 artículos con `image: /favicon.svg`, de ellos 73 de universidad: 44 de Matemáticas
universitarias, 12 de Estadística, 11 de Economía y ADE, 5 de Programación y datos y 1 de carrera.

