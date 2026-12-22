---
title: 'Tema 9. Escribir requisitos e historias de usuario'
description: Resumen del tema 9 de Ingeniería del Software para repasar.
sidebar:
  label: '9. Escribir requisitos e historias de usuario'
  order: 9
---

## La especificación

- [[especificacion-de-requisitos|Especificación]]: el artefacto que recoge los requisitos. Más detalle cuanto más difícil sea comunicarse y más caro cambiar después.
- [[cualidades-de-una-especificacion|Cualidades]] (IEEE 830): correcta, no ambigua, completa, consistente, etiquetada por importancia y estabilidad, verificable, modificable y trazable. Un glosario ayuda contra la ambigüedad.
- [[trazabilidad|Trazabilidad]]: cada requisito con identificador, enlazado con su diseño, su código y sus pruebas. Dice qué tocar cuando cambia.

## Escribir cada requisito

- [[buenas-practicas-al-escribir-requisitos|Buenas prácticas]]: identificadores con significado, el punto de vista del usuario, el detalle justo, no presuponer la interfaz, condiciones de aceptación.
- [[plantilla-de-especificacion|Plantillas]]: IEEE 830 (hoy ISO/IEC/IEEE 29148) y Volere.

## Historias de usuario

- [[historia-de-usuario|Historia]]: "Como [rol], quiero [algo] para [beneficio]". Tres C: tarjeta, conversación, confirmación.
- [[pruebas-de-aceptacion|Pruebas de aceptación]]: "Dado…, cuando…, entonces…". Son la parte escrita de la historia.
- [[invest|INVEST]]: independiente, negociable, valiosa, estimable, pequeña, comprobable.
- [[epica|Épica]]: historia demasiado grande; se divide cuando le llega el turno. Pila en forma de iceberg.

## Errores típicos

- Escribir tareas internas ("se guarda en la base de datos") en lugar de lo que gana el usuario.
- Decidir la interfaz en el requisito ("en un desplegable").
- Requisitos que no se pueden comprobar ("será rápida").
- Creer que la tarjeta es toda la historia.
- Detallar desde el principio las épicas lejanas.
