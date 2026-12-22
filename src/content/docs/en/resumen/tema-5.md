---
title: 'Topic 5. Reuse and abstraction: patterns, components, services, models, tools and standards'
description: Summary of topic 5 of Software Engineering for revision.
sidebar:
  label: '5. Reuse and abstraction: patterns, components, services, models, tools and standards'
  order: 5
---

## Reusing

- [[reutilizacion|Reuse]]: sooner, cheaper, fewer faults, better. Costs: making it generic and documenting it, errors that spread, version control.
- Semantic versioning `MAJOR.MINOR.PATCH`: patch fixes, minor adds without breaking, major breaks.
- [[interfaz-e-implementacion|Interface]]: what is seen. Implementation: what is hidden. Changing only the implementation does not affect its users.
- [[biblioteca-o-marco|Library]]: your code calls it. Framework: calls your code; reuses the design too.
- [[componente|Component]]: one or more classes reused whole, with an interface and a contract; deployed inside your system.
- [[servicio|Service]]: runs in its provider's system and is called remotely; has its own life cycle.
- [[patron|Pattern]]: general, named solution to a recurring problem. Name, problem, solution and consequences. Alexander (1977); GoF (1994).
- [[linea-de-productos|Product line]]: common base and parts configured for each client.

## Abstracting

- [[ingenieria-dirigida-por-modelos|Model-driven engineering]]: the main artefact is the model; code is generated.
- [[mda|MDA]] (OMG): CIM (domain) → PIM (software without platform) → PSM (specific platform), with transformation rules.
- [[lenguaje-especifico-del-dominio|DSL]]: small language for a single problem (SQL, regular expressions).

## Tools and standards

- [[herramienta-case|CASE]]: management, requirements, modelling, reverse engineering, development, testing, metrics, configuration. Better integrated.
- [[swebok|SWEBOK]] (IEEE): the profession's common knowledge, by area.
- [[cmmi|CMMI]] (SEI): process maturity in five levels: initial, managed, defined, quantitatively managed, optimising.
- [[pmbok|PMBOK]] (PMI): managing projects of any kind.

## Common mistakes

- Confusing component (inside your system) and service (in someone else's).
- Calling a framework a library.
- Copying a pattern as if it were code.
- Putting technology into the PIM.
- Thinking CMMI says which method to follow.
