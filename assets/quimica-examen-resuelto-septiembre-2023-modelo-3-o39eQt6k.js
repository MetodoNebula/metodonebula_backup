const e=`---
title: "Examen resuelto de Química: septiembre de 2023 · modelo 3"
seoTitle: "Examen resuelto de Química: septiembre de 2023 · modelo 3"
date: "2026-11-05"
updated: "2026-11-05"
description: "Una resolución completa de Química para entrenar el método en formulación, enlaces, equilibrio y problemas numéricos."
tag: "Exámenes resueltos"
category: "Química"
relatedService: "/campus/"
relatedPosts: "pau-quimica-organica-mapa-reacciones,pau-quimica-cinetica-arrhenius-velocidad,pau-quimica-volumetrias-acido-base-redox"
image: "/assets/latex/organic-reaction-map.svg"
---

# Examen resuelto de Química: septiembre de 2023 · modelo 3

Aquí la prioridad es que entiendas el recorrido. Si un cálculo se complica, vuelve a la ecuación y a las unidades: casi siempre te indican el siguiente paso mejor que una fórmula aprendida de memoria.

## Problema 1

### El ejercicio

El nitrato de amonio, NH4NO3, es una sal que se utiliza como fertilizante, aunque, bajo ciertas condiciones, se descompone explosivamente según la ecuación química siguiente no ajustada: NH4NO3 (s) → N2 (g) + O2 (g) + H2O (l) Un bidón de 50 L contiene 0,5 kg de una sustancia que tiene un 80 % de riqueza en nitrato de amonio. Si se calienta y llegase a explotar totalmente, halla: 
- **a)** La presión total que ejercerían los gases liberados si la temperatura del recipiente es de 75 º C. 
- **b)** ¿Cuánto volumen de agua se obtendría? 

**Datos:** Densidad del agua = 0,975 g · mL–1. Ar(H) =1,0 u; Ar(N) = 14,0 u; Ar(O) = 16,0 u. R = 0,082 atm · L · K–1 · mol–1.

### Resolución explicada

**a)** La cantidad de nitrato de amonio puro es $0,5\\cdot0,80=0,40\\ \\mathrm{kg}=400\\ \\mathrm{g}$. Como su masa molar es $80\\ \\mathrm{g\\,mol^{-1}}$, partimos de $5$ moles.

Ajustamos la descomposición:

$$2\\,\\mathrm{NH_4NO_3(s)}\\longrightarrow 2\\,\\mathrm{N_2(g)}+\\mathrm{O_2(g)}+4\\,\\mathrm{H_2O}.$$

De los 5 moles iniciales salen 5 moles de $\\mathrm{N_2}$, 2,5 moles de $\\mathrm{O_2}$ y 10 moles de agua. Como el agua se considera líquida a $75\\,^\\circ\\mathrm C$, para la presión contamos **7,5 moles de gas**, no los 10 moles de agua.

$$P=\\frac{nRT}{V}=\\frac{7,5\\cdot0,082\\cdot348}{50}\\approx4,28\\ \\mathrm{atm}.$$

**b)** La masa de agua obtenida es $10\\cdot18=180\\ \\mathrm g$. Con la densidad indicada:

$$V=\\frac{180}{0,975}=184,6\\ \\mathrm{mL}\\approx0,185\\ \\mathrm L.$$

**Resultado:** $P\\approx4,28\\ \\mathrm{atm}$ y $V_{\\mathrm{agua}}\\approx185\\ \\mathrm{mL}$.

---

## Problema 2

### El ejercicio

El dióxido de carbono, CO2, reacciona con carbono, C, para dar monóxido de carbono, CO, según el equilibrio: C (s) + CO2 (g) ⇄ 2 CO (g) En un reactor de 50 L de volumen, mantenido a 700 ºC, en el que se ha hecho previamente el vacío, se incorpora CO2 hasta que la presión en su interior alcanza 0,52 atm y, posteriormente, se añade un exceso de carbono. Cuando el sistema llega al equilibrio la presión en el interior del reactor es de 0,95 atm. 
- **a)** Halla las constantes Kp y Kc del equilibrio planteado. 
- **b)** Si tras vaciar completamente el reactor, se incorpora únicamente CO hasta alcanzar una presión de 0,5 atm, halla la masa (en gramos) de cada uno de los tres componentes de la mezcla una vez se alcance el equilibrio. 

**Datos:** Ar(C) = 12 u; Ar(O) = 16 u. R = 0,082 atm · L · K–1 · mol–1.

### Resolución explicada


**a)** La reacción es

$$\\mathrm{C(s)+CO_2(g)\\rightleftharpoons 2CO(g)}.$$

Inicialmente hay dióxido de carbono a $0,52$ atm en 50 L y $700\\,^{\\circ}\\mathrm C=973$ K. Sus moles son:

$$n_0(\\mathrm{CO_2})=\\frac{0,52\\cdot50}{0,082\\cdot973}=0,326\\ \\mathrm{mol}.$$

Si reaccionan $x$ moles, quedan $0,326-x$ mol de $\\mathrm{CO_2}$ y se forman $2x$ mol de CO. En el equilibrio, $n_\\mathrm{tot}=0,326+x$, y la presión total es $0,95$ atm:

$$0,326+x=\\frac{0,95\\cdot50}{0,082\\cdot973}=0,595\\quad\\Rightarrow\\quad x=0,269\\ \\mathrm{mol}.$$

Entonces hay $0,057$ mol de CO₂ y $0,538$ mol de CO. Sus concentraciones son

$$[\\mathrm{CO_2}]=\\frac{0,057}{50}=0,00114\\ \\mathrm M,\\qquad[\\mathrm{CO}]=\\frac{0,538}{50}=0,01076\\ \\mathrm M.$$

El desarrollo entregado redondea $[\\mathrm{CO}]$ a $0,011$ M antes de calcular $K_c$:

$$K_c=\\frac{[\\mathrm{CO}]^2}{[\\mathrm{CO_2}]}\\approx\\frac{0,011^2}{0,00114}=\\boxed{0,106}.$$

Como $\\Delta n=2-1=1$:

$$K_p=K_c(RT)^{\\Delta n}=0,106\\cdot0,082\\cdot973\\approx\\boxed{8,46}.$$

**b)** Vaciamos el reactor y lo llenamos solo de CO hasta $0,50$ atm. En el nuevo equilibrio, si se han formado $p$ atm de CO₂, las presiones son

$$P_{\\mathrm{CO_2}}=p,\\qquad P_{\\mathrm{CO}}=0,50-2p.$$

Introducimos esos valores en $K_p$:

$$8,46=\\frac{(0,50-2p)^2}{p}\\quad\\Longrightarrow\\quad4p^2-10,46p+0,25=0.$$

La raíz físicamente válida está cerca de $p=0,024$ atm, y la presión de CO restante es aproximadamente $0,45$ atm. Usando $n=PV/(RT)$ y las masas molares:

$$m(\\mathrm{CO_2})\\approx0,66\\ \\mathrm g,\\qquad m(\\mathrm{CO})\\approx7,84\\ \\mathrm g.$$

En la reacción inversa, $2\\mathrm{CO}\\to\\mathrm{C+CO_2}$, el carbono sólido formado tiene los mismos moles que el CO₂ formado. Con unos $0,015$ mol de CO₂, la masa coherente de carbono sería $0,015\\cdot12\\approx0,18$ g.

**Resultados de la solución entregada:** $K_c=0,106$, $K_p=8,46$; $0,66$ g de CO₂, $7,84$ g de CO y **2,88 g de carbono**. Ese último dato no sale de los moles de CO₂ calculados y es una inconsistencia del desarrollo. Si se evita el redondeo temprano, las constantes y masas cambian ligeramente.

---

## Problema 3

### El ejercicio

El ácido glicólico es un ácido monoprótico, HA, que se utiliza por los dermatólogos para desvanecer arrugas y disminuir el acné debido a su carácter irritante. El efecto que produce en la piel depende de la concentración utilizada; de hecho, sólo los dermatólogos pueden utilizar disoluciones con pH por debajo de 3. 
- **a)** Si la constante de acidez, Ka, del ácido glicólico es de 1,48 · 10–4, halla la concentración de ácido que tendrá que utilizar un dermatólogo para que el pH de la disolución que va a utilizar en un tratamiento sea de 2. 
- **b)** Si el dermatólogo toma 20 mL de la disolución anterior y añade agua hasta un volumen total de 70 mL, ¿qué pH tendrá ahora la nueva disolución de ácido glicólico?

### Resolución explicada

**a)** Para este ácido monoprótico escribimos:

$$\\mathrm{HA+H_2O\\rightleftharpoons A^-+H_3O^+}.$$

El pH buscado es 2, por lo que $[\\mathrm{H_3O^+}]=10^{-2}=0,010\\ \\mathrm M$. Llamando $C_0$ a la concentración inicial, en equilibrio quedan $C_0-0,010$ moles por litro de ácido sin disociar.

$$K_a=\\frac{(0,010)^2}{C_0-0,010}=1,48\\cdot10^{-4}.$$

Despejamos:

$$C_0=0,010+\\frac{10^{-4}}{1,48\\cdot10^{-4}}\\approx0,686\\ \\mathrm M.$$

**b)** Se toman 20 mL de esta disolución y se diluyen **hasta un volumen total de 70 mL**. La nueva concentración formal es:

$$C_1=C_0\\frac{V_0}{V_1}=0,686\\frac{20}{70}=0,196\\ \\mathrm M.$$

En este nuevo equilibrio, si $x=[\\mathrm{H_3O^+}]$, entonces:

$$1,48\\cdot10^{-4}=\\frac{x^2}{0,196-x}.$$

Resolviendo la ecuación cuadrática se obtiene $x\\approx5,31\\cdot10^{-3}\\ \\mathrm M$ y, por tanto:

$$\\mathrm{pH}=-\\log(5,31\\cdot10^{-3})\\approx2,27.$$

**Resultado:** concentración inicial $0,686$ M y pH tras la dilución $\\mathbf{2,27}$.

---

## Problema 4

### El ejercicio

En el departamento de calidad de una industria se desea determinar el porcentaje de hierro en un alambre. Para ello, se disuelve, en medio ácido, un trozo de alambre que pesa 3,125 g, obteniéndose finalmente 500,0 mL de una disolución de Fe2+ (ac). Se tratan 50,0 mL de esta disolución con una disolución de dicromato de potasio 0,02 M, necesitando 32,0 mL para la reacción completa del Fe2+ (ac), según la ecuación química siguiente no ajustada: Cr2O7 2– (ac) + Fe2+ (ac) + H+ (ac) → Cr3+ (ac) + Fe3+ (ac) + H2O (l) 
- **a)** Identifica justificadamente el agente oxidante y el reductor. Ajusta la ecuación química. 
- **b)** Halla el porcentaje de hierro en el alambre. 

**Datos:** Ar(Fe) = 55,8 u.

### Resolución explicada

**a)** El hierro pasa de $\\mathrm{Fe^{2+}}$ a $\\mathrm{Fe^{3+}}$ y pierde un electrón: **se oxida y actúa como reductor**. El dicromato pasa de Cr(VI) a Cr(III): **se reduce y actúa como oxidante**.

Las semirreacciones en medio ácido son:

$$\\mathrm{Fe^{2+}\\longrightarrow Fe^{3+}+e^-},$$
$$\\mathrm{Cr_2O_7^{2-}+14H^++6e^-\\longrightarrow2Cr^{3+}+7H_2O}.$$

Multiplicamos la primera por 6 y sumamos:

$$\\boxed{\\mathrm{Cr_2O_7^{2-}+6Fe^{2+}+14H^+\\longrightarrow2Cr^{3+}+6Fe^{3+}+7H_2O}}.$$

**b)** Los moles de dicromato gastados al valorar 50 mL son:

$$n(\\mathrm{Cr_2O_7^{2-}})=0,020\\cdot0,0320=6,40\\cdot10^{-4}\\ \\mathrm{mol}.$$

Cada mol de dicromato oxida seis de hierro(II), así que la alícuota contiene:

$$n(\\mathrm{Fe^{2+}})=6\\cdot6,40\\cdot10^{-4}=3,84\\cdot10^{-3}\\ \\mathrm{mol}.$$

La disolución completa tiene 500 mL, diez veces el volumen valorado: $n_{\\mathrm{Fe}}=0,0384$ mol. La masa y el porcentaje son:

$$m_{\\mathrm{Fe}}=0,0384\\cdot55,8=2,1427\\ \\mathrm g,$$
$$\\%\\mathrm{Fe}=\\frac{2,1427}{3,125}\\cdot100\\approx68,6\\%.$$

**Resultado:** el alambre contiene aproximadamente un **68,6 % de hierro**.

**Explicación ampliada del procedimiento**

a) La especie oxidante es la que provoca la oxidación de otra reduciéndose ella. El ión Cr2O72− es la especie oxidante por oxidar al ión Fe2+ a ión Fe3+ reduciéndose él a ión Cr3+.

La especie reductora es la que provoca la reducción de otra oxidándose ella. El ión Fe2+ es la especie reductora por reducir al ión Cr2O72− a Cr3+ oxidándose él a ión Fe3+.

---

## Cuestión 1

### El ejercicio

**a)** Escribe las configuraciones electrónicas de los iones $\\mathrm{Mg^{2+}}$, $\\mathrm{Ca^{2+}}$ y $\\mathrm{Fe^{2+}}$. Indica en qué grupo y período se encuentra cada elemento neutro.

**b)** ¿Qué especie tiene mayor radio, el átomo de yodo o su ion yoduro $\\mathrm{I^-}$? Explica por qué.

**c)** Ordena Mg, Si y S de menor a mayor primera energía de ionización y explica la tendencia.

**Datos:** $Z(\\mathrm{Mg})=12$; $Z(\\mathrm{Si})=14$; $Z(\\mathrm{S})=16$; $Z(\\mathrm{Ca})=20$; $Z(\\mathrm{Fe})=26$; $Z(\\mathrm I)=53$.

### Resolución explicada

**a)** Para formar un catión $2+$ se pierden dos electrones del átomo neutro. Las configuraciones correctas de los iones son:

- $\\mathrm{Mg^{2+}}$: $1s^2\\,2s^2\\,2p^6$. El magnesio está en el **grupo 2, período 3**.
- $\\mathrm{Ca^{2+}}$: $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$. El calcio está en el **grupo 2, período 4**.
- $\\mathrm{Fe^{2+}}$: $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^6$. El hierro está en el **grupo 8, período 4**. En metales de transición se pierden primero los electrones $4s$.

**b)** El ion yoduro $\\mathrm{I^-}$ posee un electrón más que el yodo neutro, manteniendo el mismo número de protones. Aumenta la repulsión entre electrones, así que **el radio del ion yoduro es mayor** que el del átomo.

**c)** Los tres elementos están en el tercer período. En general, la primera energía de ionización aumenta de izquierda a derecha al aumentar la atracción nuclear efectiva. El orden pedido es:

$$\\boxed{\\mathrm{Mg<Si<S}}.$$

**Explicación ampliada del procedimiento**

El magnesio se encuentra situado en el tercer período grupo dos; el calcio en el cuarto período grupo dos, y el hierro en el cuarto período grupo ocho.

b) El anión posee un electrón más que el átomo neutro, y esto hace que el apantallamiento de este electrón sea superior, y como la carga nuclear es la misma, la fuerza atractiva sobre el electrón más externo del átomo es más intensa que la del anión, Esto nos indica que la contracción del volumen del átomo es superior a la del anión y, por ello, el radio del átomo es inferior al del anión.

c) Potencial de ionización es la energía que hay que comunicar a un átomo neutro, gaseoso y en su estado electrónico fundamental, para arrancarle un electrón y convertirlo en ión monopositivo en el mismo estado gaseoso y fundamental. En los períodos esta propiedad aumenta al avanzar en él debido a que el electrón más externo, por situarse en el mismo nivel energético y aumentar la carga nuclear del átomo, es más fuertemente atraído por el núcleo y se necesita aplicar más cantidad de energía para arrancarlo; mientras que en los grupos disminuye al bajar en ellos debido a que el electrón más externos, al ir situándose en niveles energéticos cada vez más alejado del núcleo, es más débilmente atraído por él y se necesita aplicar menos cantidad de energía para arrancarlo.

Luego, al encontrarse los tres elementos propuestos en el mismo período, siendo el magnesio el que se encuentra más a la izquierda, el S más a la derecha del mismo y el Si entre ellos, el orden creciente de la primera energía de ionización es: Mg < Si < S.

---

## Cuestión 2

### El ejercicio

- **a)** Dibuja la estructura electrónica de Lewis de las siguientes especies químicas: disulfuro de carbono CS2, dióxido de azufre SO2, sulfuro de hidrógeno H2S y formaldehído H2CO. 
- **b)** Indica la hibridación de los átomos de C de las moléculas CS2 y H2CO. 
- **c)** Deduce la geometría molecular de CS2 y H2CO. 
- **d)** Deduce cuál de los dos ángulos es mayor: O–S–O o H–S–H en las moléculas de SO2 y H2S, respectivamente. 

**Datos:** Números atómicos, Z: H = 1; C = 6; O = 8; S = 16.

### Resolución explicada

**a)** Las estructuras de Lewis pueden describirse así:

- **CS₂:** $\\mathrm{S{=}C{=}S}$; cada azufre tiene dos pares libres.
- **SO₂:** azufre central con dos enlaces a oxígeno y un par libre; podemos representar una estructura $\\mathrm{O{=}S{=}O}$, con resonancia y un total de 18 electrones de valencia.
- **H₂S:** $\\mathrm{H{-}S{-}H}$; el azufre conserva dos pares libres.
- **H₂CO:** $\\mathrm{H_2C{=}O}$; el oxígeno tiene dos pares libres.

**b)** En CS₂ el carbono forma dos regiones de enlace, por lo que tiene hibridación **sp**. En H₂CO tiene tres regiones y su hibridación es **sp²**.

**c)** Por la repulsión entre regiones electrónicas, **CS₂ es lineal** ($180^\\circ$), mientras que el entorno del carbono en **H₂CO es trigonal plano** (ángulos próximos a $120^\\circ$).

**d)** El ángulo $\\mathrm{O{-}S{-}O}$ del SO₂ es mayor que el $\\mathrm{H{-}S{-}H}$ del H₂S. En SO₂ hay tres regiones electrónicas alrededor del azufre y un ángulo cercano a $120^\\circ$; en H₂S hay dos enlaces y dos pares libres, y su ángulo es mucho menor, alrededor de $92^\\circ$.

**Explicación ampliada del procedimiento**

b) En la molécula H2CO, el átomo de carbono emplea tres orbitales híbridos sp2 para unirse a los dos H y al O. En la molécula CS2, el átomo de carbono utiliza dos orbitales híbridos sp para unirse a los átomos de S mediante enlaces σ.

---

## Cuestión 3

### El ejercicio

El amoníaco, NH3, se obtiene industrialmente a partir de dihidrógeno, H2, y dinitrógeno, N2, según el equilibrio: N2 (g) + 3 H2 (g) ⇄ 2 NH3 (g); ΔH = – 92,6 kJ. Discute justificando tu respuesta cómo afectará cada uno de los cambios introducidos a la cantidad de NH3 presente en el reactor una vez se restablezca el equilibrio: 
- **a)** Adicionar H2 al sistema en equilibrio, manteniendo constantes la temperatura y el volumen. 
- **b)** Reducir el volumen del reactor a la mitad, manteniendo constante la temperatura. 
- **c)** Añadir al reactor un número de moles de H2, N2 y NH3 tal que se dupliquen las concentraciones que había en el equilibrio, manteniendo constantes la temperatura y el volumen. 
- **d)** Aumentar la temperatura del reactor.

### Resolución explicada

El equilibrio industrial de síntesis de amoníaco es:

$$\\mathrm{N_2(g)+3H_2(g)\\rightleftharpoons2NH_3(g)},\\qquad\\Delta H=-92,6\\ \\mathrm{kJ}.$$

**a)** Si añadimos $\\mathrm{H_2}$ a volumen y temperatura constantes, aumenta su concentración y el equilibrio se desplaza hacia la **derecha** para consumir parte del reactivo: se forma **más amoníaco**.

**b)** Si reducimos el volumen a la mitad, aumenta la presión. El sistema favorece el lado con menos moles gaseosos: hay cuatro en los reactivos y solo dos en los productos. El equilibrio se desplaza hacia la **derecha**.

**c)** Si duplicamos simultáneamente $[\\mathrm{N_2}]$, $[\\mathrm{H_2}]$ y $[\\mathrm{NH_3}]$, hay que comprobar el cociente de reacción:

$$Q_c=\\frac{[\\mathrm{NH_3}]^2}{[\\mathrm{N_2}][\\mathrm{H_2}]^3}.$$

Tras el cambio:

$$Q_c'=\\frac{(2[\\mathrm{NH_3}])^2}{(2[\\mathrm{N_2}])(2[\\mathrm{H_2}])^3}=\\frac{Q_c}{4}=\\frac{K_c}{4}.$$

Como $Q_c'<K_c$, el sistema evoluciona hacia **la formación de más NH₃**.

**d)** La síntesis es exotérmica. Si aumentamos la temperatura, se favorece la reacción endotérmica inversa, por lo que **disminuye la cantidad de amoníaco en equilibrio**.

**Explicación ampliada del procedimiento**

a) La adición de H2 incrementa su concentración y en consecuencia su número de moléculas por unidad de volumen, restableciéndose el equilibrio al reaccionar moléculas de N2 e H2 para producir el producto de reacción, NH3. El equilibrio se desplaza hacia la formación de los productos de reacción.

b) Una disminución del volumen del reactor provoca que el equilibrio se desplace en el sentido en el que se produce una disminución del número de moles, es decir, en el sentido en el que aparece menor cantidad de materia, hacia la derecha, aumentando por ello la cantidad de NH3 producido.

d) Al elevar la temperatura el equilibrio evoluciona en el sentido en el que se produce absorción de calor, es decir, hacia el sentido endotérmico de la reacción. Como el proceso desprende calor, un aumento de la temperatura provoca una disminución de la concentración de NH3. El equilibrio se desplaza hacia la izquierda, disminuyendo la cantidad de NH3 que se produce.

---

## Cuestión 4

### El ejercicio

A partir de los potenciales estándar de reducción, responde justificando tu respuesta si los siguientes enunciados son verdaderos o falsos: 
- **a)** Una barra de estaño es estable cuando se incorpora en una disolución acuosa de CuSO4 1 M. 
- **b)** Al sumergir una barra de hierro en una disolución acuosa de CrCl3 1 M, se recubre con cromo. 
- **c)** El aluminio se disuelve en una disolución acuosa de HCl 1 M. 
- **d)** Las disoluciones acuosas de SnCl2 1 M, se pueden guardar en recipientes de aluminio. 

**Datos:** Eº (V): [Al3+ (ac)/Al (s)] = – 1,68; [Cr3+ (ac)/Cr (s)] = – 0,74; [Fe2+ (ac)/Fe (s)] = – 0,44; [Sn2+ (ac)/Sn (s)] = – 0,14; [H+ (ac)/H2 (g)] = 0; [Cu2+ (ac)/Cu (s)] = + 0,34.

### Resolución explicada

Para decidir si un proceso redox es espontáneo, calculamos el potencial estándar: $E^\\circ_{\\rm pila}=E^\\circ_{\\rm reducción}-E^\\circ_{\\rm oxidación}$. Será espontáneo cuando el resultado sea positivo.

**a) Falsa.** El estaño puede oxidarse al entrar en una disolución de $\\mathrm{Cu^{2+}}$:

$$\\mathrm{Sn\\to Sn^{2+}+2e^-},\\qquad\\mathrm{Cu^{2+}+2e^-\\to Cu}.$$

$$E^\\circ=0,34-(-0,14)=+0,48\\ \\mathrm V.$$

Al ser positivo, el estaño **no permanece estable** en esa disolución.

**b) Falsa.** Para que se depositara Cr sobre Fe necesitaríamos reducir $\\mathrm{Cr^{3+}}$ y oxidar Fe:

$$E^\\circ=-0,74-(-0,44)=-0,30\\ \\mathrm V.$$

No es espontáneo y **no se recubre con cromo**.

**c) Verdadera.** El aluminio puede oxidarse y los protones reducirse a hidrógeno:

$$E^\\circ=0-(-1,68)=+1,68\\ \\mathrm V.$$

Por tanto, termodinámicamente **el Al se disuelve en HCl**.

**d) Falsa.** Los iones estaño(II) pueden oxidar el aluminio del recipiente:

$$E^\\circ=-0,14-(-1,68)=+1,54\\ \\mathrm V.$$

La reacción sería espontánea; por eso **no es adecuado almacenar SnCl₂ en aluminio**.

**Explicación ampliada del procedimiento**

Al ser positivo el potencial la reacción es espontánea, lo que indica que la barra de estaño no es estable introducida en una disolución acuosa de CuSO4.

Que al ser positivo, indica que se produce reacción y, por tanto, la disolución acuosa de SnCl2 no puede guardarse en un recipiente de aluminio.

---

## Cuestión 5

### El ejercicio

La ley de velocidad para la reacción A(g) + B(g) →→ C(g) + D(g) es v = k · [A]2. Di si las afirmaciones son verdaderas o falsas y explica por qué: 
- **a)** El reactivo A se consume más deprisa que el B. 
- **b)** La velocidad de la reacción aumentará el doble al disminuir el volumen a la mitad. 
- **c)** Las unidades de la constante de velocidad son (tiempo)–1. 
- **d)** Al aumentar la temperatura aumenta la velocidad de reacción.

### Resolución explicada

**a) Falsa.** Para $\\mathrm{A+B\\to C+D}$, los coeficientes de los dos reactivos son iguales, por lo que se consumen a la **misma velocidad estequiométrica**, aunque la ley cinética sea $v=k[A]^2$.

**b) Falsa.** Al reducir el volumen a la mitad a temperatura constante, se duplica $[A]$. La nueva velocidad será:

$$v'=k(2[A])^2=4k[A]^2=4v.$$

La velocidad se **cuadruplica**, no se duplica.

**c) Falsa.** Para una reacción de segundo orden, las unidades de la constante se obtienen despejando:

$$k=\\frac{v}{[A]^2}\\quad\\Rightarrow\\quad[k]=\\frac{\\mathrm{mol\\,L^{-1}s^{-1}}}{\\mathrm{mol^2\\,L^{-2}}}=\\mathrm{L\\,mol^{-1}s^{-1}}.$$

No son únicamente $\\mathrm{s^{-1}}$.

**d) Verdadera.** Según la ecuación de Arrhenius, $k=Ae^{-E_a/(RT)}$. Al subir la temperatura, normalmente aumenta $k$ y, por tanto, la velocidad de reacción.

**Explicación ampliada del procedimiento**

a) Falsa. Los coeficientes de la ecuación nos dicen que un mol del reactivo A reacciona con un mol del reactivo B para producir un mol de cada uno de los productos C y D. Luego, si un mol de A reacciona con un mol de B, ello indica que la velocidad de consumo del reactivo A y B es la misma.

b) Falsa. Si disminuye el volumen del reactor a la mitad, ello provoca que la concentración de los reactivos A y B se dupliquen, y ello provoca que la velocidad de reacción se cuadruplique. En efecto: v = k·[2·A]2 = k·4·[A]2, que indica que la velocidad de reacción se cuadruplica al disminuir el volumen del reactor a la mitad.

d) Verdadera. Un análisis sobre la ecuación de Arrhenius, k = A · e R⋅T , indica que la temperatura modifica el valor de k y, por tanto, el de la velocidad de reacción. En efecto, si aumenta la temperatura la potencia incrementa su valor y, en consecuencia, aumenta el valor de la constante de velocidad y también el valor de la velocidad de reacción.

---

## Cuestión 6

### El ejercicio

Completa estas reacciones de química orgánica, escribe el nombre de las sustancias que intervienen y explica de qué tipo de reacción se trata.

**a)** Propan-1-ol ($\\mathrm{CH_3CH_2CH_2OH}$) con ácido sulfúrico y calor.

**b)** But-2-eno ($\\mathrm{CH_3CH{=}CHCH_3}$) con HBr.

**c)** Ácido etanoico ($\\mathrm{CH_3COOH}$) con butan-1-ol ($\\mathrm{CH_3CH_2CH_2CH_2OH}$).

**d)** Etino ($\\mathrm{HC{\\equiv}CH}$) con oxígeno.

### Resolución explicada

**a)** El propan-1-ol, al calentarlo en presencia de ácido sulfúrico, pierde una molécula de agua. Se forma **propeno**: es una **reacción de eliminación o deshidratación**.

$$\\mathrm{CH_3CH_2CH_2OH\\xrightarrow{H_2SO_4,\\ calor}CH_3CH{=}CH_2+H_2O}.$$

**b)** El **but-2-eno** reacciona con bromuro de hidrógeno por **adición** y origina **2-bromobutano**:

$$\\mathrm{CH_3CH{=}CHCH_3+HBr\\longrightarrow CH_3CH_2CHBrCH_3}.$$

**c)** El **ácido etanoico (ácido acético)** y el **butan-1-ol** reaccionan para dar **etanoato de butilo (acetato de butilo)** y agua. Es una **esterificación**:

$$\\mathrm{CH_3COOH+HOCH_2CH_2CH_2CH_3\\rightleftharpoons CH_3COOCH_2CH_2CH_2CH_3+H_2O}.$$

**d)** El **etino o acetileno** ($\\mathrm{HC{\\equiv}CH}$) reacciona con oxígeno. Si se plantea su **combustión completa**, los productos son dióxido de carbono y agua:

$$\\mathrm{2C_2H_2+5O_2\\longrightarrow4CO_2+2H_2O}.$$

---
`;export{e as default};
