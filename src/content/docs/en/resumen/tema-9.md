---
title: 'Topic 9. Writing requirements and user stories'
description: Summary of topic 9 of Software Engineering for revision.
sidebar:
  label: '9. Writing requirements and user stories'
  order: 9
---

## The specification

- [[especificacion-de-requisitos|Specification]]: the artefact that gathers the requirements. More detail the harder it is to communicate and the more costly it is to change later.
- [[cualidades-de-una-especificacion|Qualities]] (IEEE 830): correct, unambiguous, complete, consistent, ranked by importance and stability, verifiable, modifiable and traceable. A glossary helps against ambiguity.
- [[trazabilidad|Traceability]]: each requirement with an identifier, linked to its design, its code and its tests. It says what to touch when it changes.

## Writing each requirement

- [[buenas-practicas-al-escribir-requisitos|Good practice]]: meaningful identifiers, the user's point of view, the right level of detail, not presupposing the interface, acceptance conditions.
- [[plantilla-de-especificacion|Templates]]: IEEE 830 (today ISO/IEC/IEEE 29148) and Volere.

## User stories

- [[historia-de-usuario|Story]]: "As a [role], I want [something] so that [benefit]". Three Cs: card, conversation, confirmation.
- [[pruebas-de-aceptacion|Acceptance tests]]: "Given…, when…, then…". They are the written part of the story.
- [[invest|INVEST]]: independent, negotiable, valuable, estimable, small, testable.
- [[epica|Epic]]: a story that is too big; it is split when its turn comes. Iceberg-shaped backlog.

## Common mistakes

- Writing internal tasks ("it is stored in the database") instead of what the user gains.
- Deciding the interface in the requirement ("in a drop-down list").
- Requirements that cannot be checked ("it will be fast").
- Thinking the card is the whole story.
- Detailing distant epics from the start.
