---
title: 'Topic 11. Use case diagrams'
description: Summary of topic 11 of Software Engineering for revision.
sidebar:
  label: '11. Use case diagrams'
  order: 11
---

## UML in analysis

- [[analisis-orientado-a-objetos|Object-oriented analysis]]: describing the problem with its concepts, data and relationships; moving to the program is more direct.
- [[usos-de-uml|Uses]]: sketch, blueprint or programming language. Conceptual perspective (the problem) or software perspective (the program); in analysis, conceptual.
- [[tipos-de-diagramas-uml|Kinds]]: fourteen in UML 2.5. Structure (class, object, package, component…) and behaviour (use case, activity, state machine, interaction).
- Origin: Booch, Rumbaugh and Jacobson at Rational; an OMG standard since 1997.

## The diagram

- [[diagrama-de-casos-de-uso|Use case diagram]]: actors (stick figures), cases (ellipses) and participation lines. It says nothing about behaviour or order; it complements the text.
- [[frontera-del-sistema|Boundary]]: the rectangle with the system's name; it shows the scope.
- [[generalizacion-de-actores|Generalisation]]: hollow triangle from the specific to the general; the specific one inherits the general one's cases.
- `<<include>>`: from the including case to the included one. `<<extend>>`: from the extending case to the original, with the condition. Dashed, from the one that depends to the one that does not.

## Good use

- [[descomposicion-funcional-en-casos-de-uso|Functional decomposition]]: splitting a case into its steps with includes. A mistake: there is no order or extensions.
- [[modelo-de-casos-de-uso|Model]]: actors, descriptions and several diagrams with one criterion each. A case can appear in several.

## Common mistakes

- Believing the diagram replaces the written descriptions.
- Reading the position of the ellipses as an order.
- Mixing levels in the same diagram.
- Drawing the generalisation or extend arrow the wrong way round.
