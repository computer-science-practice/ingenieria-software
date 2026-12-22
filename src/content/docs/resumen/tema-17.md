---
title: 'Tema 17. Restricciones e información derivada'
description: Resumen del tema 17 de Ingeniería del Software para repasar.
sidebar:
  label: '17. Restricciones e información derivada'
  order: 17
---

## Restricciones y derivados

- [[restriccion-de-integridad|Restricción de integridad]]: regla que los datos cumplen siempre. En el diagrama (multiplicidades, `{ordered}`, jerarquías, `{id}`) o escrita aparte.
- [[identificador-de-una-clase|Identificador]]: `{id}`; su valor no se repite en dos ejemplares.
- [[informacion-derivada|Información derivada]]: `/nombre`; siempre con su regla de derivación.

## Tipos

- [[tipo-de-datos|Tipo de datos]]: valores sin identidad e inmutables; primitivos o estructurados (`<<dataType>>`).
- [[enumeracion-en-el-dominio|Enumeración]]: lista cerrada de valores (`<<enumeration>>`); en OCL, `Tipo::valor`.
- [[sintaxis-completa-de-un-atributo|Atributo completo]]: `visibilidad nombre: Tipo [multiplicidad] = valor {propiedades}`. En el dominio, sin visibilidad.

## OCL

- [[ocl|OCL]]: lenguaje declarativo del OMG para restricciones, derivaciones y contratos.
- [[invariante-en-ocl|Invariante]]: `context Clase inv nombre: condición`; `self`, `implies`.
- [[navegacion-en-ocl|Navegación]]: `.atributo`, `.rol`; da un valor o una colección.
- [[colecciones-en-ocl|Colecciones]]: `->size()`, `->forAll`, `->exists`, `->select`, `->isUnique`, `->includes`, `allInstances()`.
- [[derivacion-en-ocl|Derivación y contratos]]: `derive:`; `pre:` y `post:` con `result` y `@pre`.
- [[modelo-del-dominio-completo|Modelo completo]]: diagrama, restricciones, derivaciones y glosario.

## Errores típicos

- Dejar sin escribir las reglas que no caben en el diagrama.
- Marcar algo como derivado sin su regla.
- Usar el punto en lugar de la flecha con las colecciones.
- Modelar como clase un valor sin identidad, como una dirección.
