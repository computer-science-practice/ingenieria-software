---
title: 'Tema 15. Asociaciones'
description: Resumen del tema 15 de Ingeniería del Software para repasar.
sidebar:
  label: '15. Asociaciones'
  order: 15
---

## Asociaciones

- [[asociacion-en-el-dominio|Asociación]]: línea entre clases cuyos ejemplares interesa relacionar. Nombre opcional con ▸; sin navegabilidad en el dominio.
- [[multiplicidad-de-una-asociacion|Multiplicidad]]: en cada extremo, siempre escrita; se lee desde el extremo contrario.
- [[nombre-de-rol|Rol]]: el nombre de un extremo. Por defecto, la clase en minúscula. Obligatorio con dos asociaciones entre las mismas clases y en las [[asociacion-reflexiva|reflexivas]].
- [[asociacion-o-atributo|Regla]]: las clases se relacionan con asociaciones, nunca con atributos ni claves foráneas.

## Más allá de la línea

- [[clase-asociativa-en-el-dominio|Clase asociativa]]: datos de cada pareja. Equivale a una clase con dos asociaciones (1 junto a las originales).
- [[composicion-en-el-dominio|Composición]]: rombo negro junto al todo; la parte es de un solo todo y desaparece con él. La agregación (rombo blanco), mejor no usarla.
- [[orden-y-repeticion|Orden]]: por defecto, conjunto. `{ordered}` si importa el orden; `{nonunique}` si hay repetidos.
- [[asociacion-ternaria-en-el-dominio|Ternaria]]: multiplicidad por cada pareja de las otras dos. Mejor evitarla.
- [[categorias-de-asociaciones|Parejas típicas]]: cosa–descripción, persona–papel, hecho–participantes, hecho–líneas, contenedor–contenido, hecho–hecho.

## Errores típicos

- Leer la multiplicidad desde su propio lado.
- Poner `dniSocio` en Reserva.
- Poner en la clase asociativa un dato de una de las clases.
- Usar la composición para cualquier "tiene".
