---
title: 'Tema 16. Herencia en el dominio'
description: Resumen del tema 16 de Ingeniería del Software para repasar.
sidebar:
  label: '16. Herencia en el dominio'
  order: 16
---

## Generalización

- [[generalizacion-en-el-dominio|Generalización]]: triángulo hueco junto a la superclase. Todo ejemplar de la subclase lo es de la superclase; lo de la superclase vale al cien por cien para la subclase.
- [[cuando-especializar|Cuándo]]: atributos propios, asociaciones propias o comportamiento distinto. Si solo cambia un valor, un atributo.
- [[falsa-herencia|Falsa herencia]]: "todo X es un Y" falla para algún X, o algo de Y no vale para X.

## Abstractas y restricciones

- [[clase-abstracta-en-el-dominio|Abstracta]]: sin ejemplares directos; nombre en cursiva.
- [[restricciones-de-una-jerarquia|Restricciones]]: `{disjoint}` / `{overlapping}` (¿dos subclases a la vez?) y `{complete}` / `{incomplete}` (¿todos en alguna?). Por defecto, en UML 2.5, `{disjoint, incomplete}`.

## Sin herencia

- [[herencia-dinamica|Herencia dinámica]]: subclases para estados obligan a cambiar de clase. Mejor atributos opcionales o un atributo de estado.
- [[papeles-en-lugar-de-herencia|Papeles]]: Persona 1 —— 0..1 Socio, Persona 1 —— 0..1 Monitor, en lugar de subclases solapadas.

## Errores típicos

- Heredar solo para aprovechar atributos.
- Crear una subclase para cada valor de un atributo.
- Leer `{complete}` como "no habrá más subclases".
- Usar subclases para estados o para papeles que cambian.
