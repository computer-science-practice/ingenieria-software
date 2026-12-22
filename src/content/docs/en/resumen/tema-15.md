---
title: 'Topic 15. Associations'
description: Summary of topic 15 of Software Engineering for revision.
sidebar:
  label: '15. Associations'
  order: 15
---

## Associations

- [[asociacion-en-el-dominio|Association]]: a line between classes whose instances are worth relating. Optional name with ▸; no navigability in the domain.
- [[multiplicidad-de-una-asociacion|Multiplicity]]: at each end, always written; read from the opposite end.
- [[nombre-de-rol|Role]]: the name of an end. By default, the class in lower case. Mandatory with two associations between the same classes and in [[asociacion-reflexiva|reflexive]] ones.
- [[asociacion-o-atributo|Rule]]: classes are related with associations, never with attributes or foreign keys.

## Beyond the line

- [[clase-asociativa-en-el-dominio|Association class]]: data for each pair. Equivalent to a class with two associations (1 next to the original ones).
- [[composicion-en-el-dominio|Composition]]: black diamond next to the whole; the part belongs to one whole only and disappears with it. Aggregation (white diamond), better not used.
- [[orden-y-repeticion|Order]]: a set by default. `{ordered}` if order matters; `{nonunique}` if there are repeats.
- [[asociacion-ternaria-en-el-dominio|Ternary]]: multiplicity for each pair of the other two. Best avoided.
- [[categorias-de-asociaciones|Typical pairs]]: thing–description, person–role, event–participants, event–lines, container–contents, event–event.

## Common mistakes

- Reading the multiplicity from its own side.
- Putting `memberIdCard` in Booking.
- Putting in the association class data belonging to one of the classes.
- Using composition for any "has".
