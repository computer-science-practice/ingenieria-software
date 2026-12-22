---
title: 'Topic 17. Constraints and derived information'
description: Summary of topic 17 of Software Engineering for revision.
sidebar:
  label: '17. Constraints and derived information'
  order: 17
---

## Constraints and derived information

- [[restriccion-de-integridad|Integrity constraint]]: a rule the data always meets. In the diagram (multiplicities, `{ordered}`, hierarchies, `{id}`) or written separately.
- [[identificador-de-una-clase|Identifier]]: `{id}`; its value is not repeated in two instances.
- [[informacion-derivada|Derived information]]: `/name`; always with its derivation rule.

## Types

- [[tipo-de-datos|Data type]]: values without identity and immutable; primitive or structured (`<<dataType>>`).
- [[enumeracion-en-el-dominio|Enumeration]]: a closed list of values (`<<enumeration>>`); in OCL, `Type::value`.
- [[sintaxis-completa-de-un-atributo|Full attribute]]: `visibility name: Type [multiplicity] = value {properties}`. In the domain, no visibility.

## OCL

- [[ocl|OCL]]: the OMG's declarative language for constraints, derivations and contracts.
- [[invariante-en-ocl|Invariant]]: `context Class inv name: condition`; `self`, `implies`.
- [[navegacion-en-ocl|Navigation]]: `.attribute`, `.role`; gives a value or a collection.
- [[colecciones-en-ocl|Collections]]: `->size()`, `->forAll`, `->exists`, `->select`, `->isUnique`, `->includes`, `allInstances()`.
- [[derivacion-en-ocl|Derivation and contracts]]: `derive:`; `pre:` and `post:` with `result` and `@pre`.
- [[modelo-del-dominio-completo|Complete model]]: diagram, constraints, derivations and glossary.

## Common mistakes

- Leaving unwritten the rules that do not fit in the diagram.
- Marking something as derived without its rule.
- Using the dot instead of the arrow with collections.
- Modelling as a class a value without identity, such as an address.
