const e=`---
title: "Química GCSE: electrólisis y productos de los electrodos sin memorizar listas"
date: "2026-10-07"
updated: "2026-10-07"
description: "Electrólisis para Química GCSE: iones móviles, ánodo, cátodo, productos en fundidos y disoluciones, semiecuaciones y errores."
tag: "GCSE"
category: "Exámenes internacionales"
relatedService: "/clases-particulares/gcse-ib/"
relatedPosts: "gcse-chemistry-bonding-revision,gcse-chemistry-equations-moles-revision"
image: "/assets/latex/electrolysis-cell.svg"
language: "es"
translation: "gcse-chemistry-electrolysis-electrode-products-en"
---

La electrólisis se vuelve confusa cuando se intenta recordar cada compuesto por separado. El método general es más corto: **enumera las especies móviles, decide qué electrodo atrae a cada ion y escribe la transferencia de electrones**.

![Celda electrolítica con ánodo positivo, cátodo negativo y migración de iones](/assets/latex/electrolysis-cell.svg)

## Qué necesita una electrólisis

Un electrolito contiene iones que pueden moverse. Puede ser un compuesto iónico fundido o una disolución acuosa. En un sólido iónico los iones ocupan posiciones fijas y no pueden transportar carga, por lo que no hay electrólisis continua.

Una fuente de corriente continua fuerza una reacción no espontánea:

- El **cátodo es negativo** y atrae cationes.
- El **ánodo es positivo** y atrae aniones.
- En el cátodo ocurre reducción.
- En el ánodo ocurre oxidación.

La regla redox no cambia: la reducción gana electrones y la oxidación pierde electrones.

## Compuesto fundido: solo compiten dos iones

En bromuro de plomo fundido existen $\\mathrm{Pb^{2+}}$ y $\\mathrm{Br^-}$.

En el cátodo:

$$
\\mathrm{Pb^{2+}+2e^-\\rightarrow Pb}.
$$

En el ánodo:

$$
\\mathrm{2Br^-\\rightarrow Br_2+2e^-}.
$$

Los electrones se conservan al sumar ambas semiecuaciones. El compuesto se descompone en plomo y bromo.

## Disolución acuosa: el agua introduce competencia

En una disolución también pueden descargarse especies procedentes del agua. En el cátodo, si el metal es más reactivo que el hidrógeno, suele formarse $\\mathrm{H_2}$ en vez del metal. Metales menos reactivos, como cobre, pueden depositarse.

En el ánodo, los haluros concentrados suelen producir halógeno. Si no hay haluro adecuado, suele formarse oxígeno a partir de iones hidróxido.

Estas reglas deben aplicarse al conjunto real de iones, no al nombre del soluto sin analizarlo.

## Ejemplo: cloruro de sodio acuoso

Especies relevantes: $\\mathrm{Na^+}$, $\\mathrm{Cl^-}$ y las especies del agua.

En el cátodo se produce hidrógeno porque el sodio es demasiado reactivo para depositarse desde agua:

$$
\\mathrm{2H_2O+2e^-\\rightarrow H_2+2OH^-}.
$$

En el ánodo, para salmuera concentrada:

$$
\\mathrm{2Cl^-\\rightarrow Cl_2+2e^-}.
$$

La disolución restante se enriquece en $\\mathrm{Na^+}$ y $\\mathrm{OH^-}$, formando hidróxido de sodio.

## Ejemplo: sulfato de cobre(II) con electrodos inertes

En el cátodo se deposita cobre:

$$
\\mathrm{Cu^{2+}+2e^-\\rightarrow Cu}.
$$

En el ánodo se forma oxígeno. La masa del cátodo aumenta y el color azul puede hacerse menos intenso al disminuir la concentración de $\\mathrm{Cu^{2+}}$.

Con electrodos de cobre, el ánodo puede disolverse:

$$
\\mathrm{Cu\\rightarrow Cu^{2+}+2e^-}.
$$

Por eso el material del electrodo también forma parte del modelo experimental.

## Cómo escribir una semiecuación

Una semiecuación se construye fijando primero la especie inicial y el producto. El ajuste de átomos precede al ajuste de carga, que se completa añadiendo electrones. La posición final de esos electrones muestra si el proceso es reducción u oxidación y permite contrastarlo con el electrodo asignado.

La ecuación $\\mathrm{Al^{3+}+3e^-\\to Al}$ muestra reducción porque los electrones están a la izquierda. $\\mathrm{2Cl^-\\to Cl_2+2e^-}$ muestra oxidación porque están a la derecha.

## Usar observaciones como evidencia

La predicción química debe conectarse con lo que podría observarse. Un depósito metálico cambia el aspecto o la masa del cátodo; un gas produce burbujas y puede identificarse con una prueba apropiada. El hidrógeno produce un pequeño estallido característico con una astilla encendida; el oxígeno reaviva una astilla incandescente; el cloro decolora papel indicador húmedo después de volverlo rojo.

Estas pruebas no sustituyen a las semiecuaciones. Son evidencias experimentales compatibles con ellas. Una respuesta extensa gana precisión cuando separa claramente **producto predicho**, **observación** y **prueba de identificación**, en vez de escribir que “aparecen burbujas” como conclusión suficiente.

## Errores frecuentes

- Afirmar que los electrones cruzan el electrolito.
- Enviar aniones al cátodo por confundir signo y nombre.
- Predecir sodio metálico en una disolución acuosa de NaCl.
- Olvidar que los halógenos son diatómicos.
- Escribir una semiecuación que no conserva carga.
- Aplicar reglas de electrodos inertes cuando el electrodo participa.

El campus virtual de Método Nebula desarrolla electroquímica con modelos de partículas, predicción de productos, semiecuaciones, electrodos de cobre y pilas de combustible, además de ejercicios y preguntas de examen. El botón de contacto permite solicitar una ruta para razonar cada producto en lugar de memorizar tablas.
`;export{e as default};
