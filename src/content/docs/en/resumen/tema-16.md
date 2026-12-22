---
title: 'Topic 16. Inheritance in the domain'
description: Summary of topic 16 of Software Engineering for revision.
sidebar:
  label: '16. Inheritance in the domain'
  order: 16
---

## Generalisation

- [[generalizacion-en-el-dominio|Generalisation]]: hollow triangle next to the superclass. Every instance of the subclass is one of the superclass; what holds for the superclass holds one hundred per cent for the subclass.
- [[cuando-especializar|When]]: own attributes, own associations or different behaviour. If only a value changes, an attribute.
- [[falsa-herencia|False inheritance]]: "every X is a Y" fails for some X, or something about Y does not hold for X.

## Abstract classes and constraints

- [[clase-abstracta-en-el-dominio|Abstract]]: no direct instances; name in italics.
- [[restricciones-de-una-jerarquia|Constraints]]: `{disjoint}` / `{overlapping}` (two subclasses at once?) and `{complete}` / `{incomplete}` (all in some?). By default, in UML 2.5, `{disjoint, incomplete}`.

## Without inheritance

- [[herencia-dinamica|Dynamic inheritance]]: subclasses for states force a change of class. Better optional attributes or a state attribute.
- [[papeles-en-lugar-de-herencia|Roles]]: Person 1 —— 0..1 Member, Person 1 —— 0..1 Instructor, instead of overlapping subclasses.

## Common mistakes

- Inheriting just to reuse attributes.
- Creating a subclass for each value of an attribute.
- Reading `{complete}` as "there will be no more subclasses".
- Using subclasses for states or for roles that change.
