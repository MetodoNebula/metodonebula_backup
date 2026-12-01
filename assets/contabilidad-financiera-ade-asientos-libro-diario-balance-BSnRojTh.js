const e=`---
title: "Contabilidad financiera en ADE: asientos, libro diario y balance paso a paso"
seoTitle: "Contabilidad financiera en ADE: asientos y balance paso a paso"
date: "2026-11-25"
updated: "2026-11-25"
description: "Guía de contabilidad financiera para ADE: cómo razonar asientos, registrar compras y ventas y comprobar el balance sin aprender apuntes de memoria."
tag: "Contabilidad"
category: "Economía y ADE"
relatedService: "/clases-particulares/economia-ade/"
relatedPosts: "como-aprobar-matematicas-i-ade-economia,economia-ade-matematicas-sin-perderse,microeconomia-i-tipos-problemas-examen"
image: "/favicon.svg"
---

En Contabilidad Financiera no necesitas memorizar una lista interminable de asientos si primero decides qué hecho económico ha ocurrido y qué elementos del patrimonio cambian. Cada asiento es una traducción ordenada de esa historia.

> **Respuesta directa.** Identifica las cuentas que aumentan o disminuyen, clasifícalas como activo, pasivo, patrimonio neto, ingreso o gasto, y comprueba siempre que debe y haber coinciden.

## El mapa mínimo antes de registrar

La ecuación contable es:

$$
\\text{Activo}=\\text{Patrimonio neto}+\\text{Pasivo}.
$$

El activo reúne bienes y derechos; el pasivo, obligaciones; el patrimonio neto, financiación propia. Ingresos y gastos terminan afectando al resultado y, con ello, al patrimonio neto.

En un examen, no empieces por buscar el número de cuenta. Primero escribe en palabras qué entra, qué sale, qué se genera y qué se debe.

## Regla práctica de debe y haber

En el esquema habitual:

| Tipo de cuenta | Aumenta en | Disminuye en |
| --- | --- | --- |
| Activo | Debe | Haber |
| Pasivo y patrimonio neto | Haber | Debe |
| Gasto | Debe | Haber |
| Ingreso | Haber | Debe |

Es una regla de registro, no una explicación económica completa. La explicación llega antes: el asiento debe representar correctamente la operación.

## Ejercicio: compra de mercaderías a crédito

Una empresa compra mercaderías por 1.000 euros más IVA del 21 %, pendiente de pago.

El coste de compras es 1.000 euros y el IVA soportado es 210 euros. Nace una deuda total de 1.210 euros:

| Debe | Haber |
| ---: | ---: |
| Compras: 1.000 |  |
| Hacienda Pública, IVA soportado: 210 |  |
|  | Proveedores: 1.210 |

El proveedor aumenta en el haber porque es un pasivo: la empresa debe más dinero.

## Ejercicio: venta cobrada por banco

Se vende por 2.000 euros más IVA y se cobra por banco. Entran 2.420 euros en bancos; se reconoce un ingreso de 2.000 y una deuda por IVA repercutido de 420:

| Debe | Haber |
| ---: | ---: |
| Bancos: 2.420 |  |
|  | Ventas: 2.000 |
|  | Hacienda Pública, IVA repercutido: 420 |

No confundas IVA soportado con gasto ni IVA repercutido con ingreso. En este tipo de ejercicio ambos se registran por separado porque se liquidan frente a Hacienda.

## Del libro diario al balance

El libro diario registra operaciones cronológicamente. Después, el libro mayor agrupa movimientos por cuenta. El balance muestra la posición a una fecha concreta, no la lista de operaciones.

Un control rápido es sumar los saldos deudores y acreedores de un balance de comprobación. Deben cuadrar, aunque que cuadren no garantiza por sí solo que la operación se haya clasificado bien.

## Errores frecuentes en ADE

- Registrar el IVA dentro de compras o ventas cuando debe ir separado.
- Anotar un pago a proveedores como gasto: puede ser solo una reducción de una deuda existente.
- Confundir cobro con ingreso y pago con gasto.
- Olvidar que una operación a crédito crea un derecho o una obligación.
- Comprobar el asiento visualmente sin sumar debe y haber.

Practica cada operación explicando qué cambia antes de escribirla. Si quieres reforzar las asignaturas cuantitativas de ADE y Economía con ejercicios de tu universidad, consulta las [clases particulares de Economía y ADE](/clases-particulares/economia-ade/) y la guía de [cómo estudiar matemáticas con sentido económico](/blog/economia-ade-matematicas-sin-perderse/).
`;export{e as default};
