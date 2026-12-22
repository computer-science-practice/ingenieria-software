---
title: 'Topic 14. From the problem statement to the classes'
description: Summary of topic 14 of Software Engineering for revision.
sidebar:
  label: '14. From the problem statement to the classes'
  order: 14
---

## The domain model

- [[modelo-del-dominio|Domain model]]: a class diagram with a conceptual perspective. No software classes, no operations, no visibility.
- [[clase-del-dominio|Domain class]]: a concept with instances that have identity. A box with name and attributes.
- [[nombres-en-el-modelo|Names]]: classes in the singular and capitalised; attributes in lower case; no spaces (joinDate); no accents or special letters.

## Finding the classes

- Underline the nouns in the statement; discard what does not matter, data about other things and synonyms.
- [[categorias-de-clases|Categories]]: people, roles, places, things, descriptions, events and their lines, containers, records.
- [[regla-del-cartografo|Cartographer's rule]]: local names, leave out what does not matter, invent nothing.

## Attributes

- [[atributo-de-una-clase|Attribute]]: `name: Type [multiplicity]`. Without a multiplicity, exactly one. `[0..1]` optional; `[1..*]`, `[*]` several.
- [[tipos-de-los-atributos|Types]]: Nat, Int, Real, String, Boolean, Date, Time, DateTime, Duration, Amount… As precise as possible.
- [[clase-o-atributo|Class or attribute?]]: a class if it has identity, data of its own or relationships; an attribute if it is just a value.
- [[diagrama-de-objetos|Object diagram]]: instances (`carmen: Member`) with values, to test the model.

## Common mistakes

- Classes such as Screen, Database or BookingManager.
- Putting operations or visibility in the domain model.
- Making mandatory a piece of data not everyone has.
- Forgetting descriptions (Price) and confusing them with things (Court).
