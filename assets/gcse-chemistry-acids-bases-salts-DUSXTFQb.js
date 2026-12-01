const e=`---
title: "Química GCSE: ácidos, bases y sales con un método que evita ecuaciones al azar"
seoTitle: "Química GCSE: ácidos, bases y sales paso a paso"
date: "2026-10-24"
updated: "2026-10-24"
description: "Aprende ácidos, bases y sales en GCSE: pH, neutralización, ecuaciones iónicas, preparación de sales y cálculos sencillos."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-equations-moles-revision,gcse-chemistry-electrolysis-electrode-products,gcse-chemistry-bonding-revision"
image: "/assets/latex/gcse-ph-neutralisation.svg"
language: "es"
translation: "gcse-chemistry-acids-bases-salts-en"
---

Los ejercicios de ácidos y bases se vuelven confusos cuando se memorizan como recetas independientes. En realidad, casi todos parten de una idea: los ácidos aportan $\\mathrm{H^+}$ en disolución y los álcalis aportan $\\mathrm{OH^-}$.

> **Respuesta directa.** La neutralización elimina las propiedades ácidas y básicas mediante $\\mathrm{H^++OH^-\\to H_2O}$. Para preparar una sal, identifica primero el ácido que aporta el anión y el metal, óxido, hidróxido o carbonato que aporta el catión.

![Escala de pH y neutralización entre iones hidrógeno e hidróxido](/assets/latex/gcse-ph-neutralisation.svg)

## Leer la escala de pH

En el modelo GCSE:

- $pH<7$: ácido.
- $pH=7$: neutro.
- $pH>7$: alcalino.

Una disminución de una unidad de pH representa aproximadamente diez veces más concentración de $\\mathrm{H^+}$. Por tanto, pH 2 no es “un poco” más ácido que pH 3.

## Cuatro patrones de reacción

$$
\\text{ácido}+\\text{metal}\\to\\text{sal}+\\mathrm{H_2}
$$

$$
\\text{ácido}+\\text{óxido o hidróxido}\\to\\text{sal}+\\mathrm{H_2O}
$$

$$
\\text{ácido}+\\text{carbonato}\\to\\text{sal}+\\mathrm{H_2O}+\\mathrm{CO_2}
$$

El gas no se inventa: depende del reactivo. Los carbonatos producen dióxido de carbono; los metales adecuados producen hidrógeno.

## Elegir el nombre de la sal

- Ácido clorhídrico $\\to$ cloruro.
- Ácido sulfúrico $\\to$ sulfato.
- Ácido nítrico $\\to$ nitrato.

Por ejemplo:

$$
\\mathrm{H_2SO_4+CuO\\to CuSO_4+H_2O}.
$$

El ácido aporta sulfato y el óxido de cobre aporta cobre.

## Cómo preparar una sal soluble

Para obtener cristales de sulfato de cobre:

1. Calienta suavemente ácido sulfúrico diluido.
2. Añade óxido de cobre en exceso hasta que deje de reaccionar.
3. Filtra el sólido sobrante.
4. Evapora parte del agua.
5. Deja enfriar para cristalizar.
6. Seca los cristales.

El exceso garantiza que todo el ácido se consume; la filtración retira el exceso insoluble.

## Ejemplo cuantitativo

Si $25.0\\ \\mathrm{cm^3}$ de una disolución de $0.20\\ \\mathrm{mol\\,dm^{-3}}$ reaccionan:

$$
n=cV=0.20\\times0.0250=5.0\\times10^{-3}\\ \\mathrm{mol}.
$$

Convierte siempre $\\mathrm{cm^3}$ a $\\mathrm{dm^3}$ dividiendo entre 1000.

## Indicadores y punto final

Un indicador cambia de color en un intervalo de pH. No “neutraliza” la disolución. En una valoración, el punto final observado debe estar próximo al punto de equivalencia químico.

## Ecuaciones iónicas y iones espectadores

En la reacción entre ácido clorhídrico e hidróxido de sodio:

$$
\\mathrm{HCl+NaOH\\to NaCl+H_2O},
$$

los iones $\\mathrm{Na^+}$ y $\\mathrm{Cl^-}$ permanecen sin cambiar. Al eliminarlos aparece la ecuación iónica neta:

$$
\\mathrm{H^+(aq)+OH^-(aq)\\to H_2O(l)}.
$$

Indicar los estados ayuda a justificar qué especies están realmente disueltas. Un ion espectador no es irrelevante para preparar la sal final, pero no participa en el cambio químico de neutralización.

## Valoración: un procedimiento que se puede evaluar

Enjuaga la pipeta con la disolución que va a medir y la bureta con la que va a contener. Registra la lectura inicial a la altura del menisco, añade unas gotas de indicador al matraz y aproxima la bureta al punto final lentamente. Un ensayo preliminar localiza la zona; después se buscan resultados concordantes, normalmente dentro de $0.10$–$0.20\\ \\mathrm{cm^3}$ según el criterio utilizado.

El volumen gastado es lectura final menos lectura inicial. Repetir sin controlar el menisco no corrige un error sistemático, y añadir demasiado indicador puede alterar el resultado. La mejora experimental debe indicar qué se cambia y por qué aumenta la precisión.

## Errores frecuentes

- Escribir agua como gas en una neutralización.
- Confundir base con álcali: un álcali es una base soluble.
- Usar el ácido equivocado para la sal deseada.
- Olvidar filtrar el reactivo sólido en exceso.
- Trabajar con $\\mathrm{cm^3}$ en $n=cV$.

El campus virtual de Método Nebula reúne estructura de la materia, cantidades químicas, ácidos, sales y métodos experimentales con ejercicios y preguntas GCSE. El botón de contacto permite convertir estos patrones en una ruta de práctica.
`;export{e as default};
