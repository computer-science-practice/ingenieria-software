---
title: 'Topic 10. Use cases'
description: Summary of topic 10 of Software Engineering for revision.
sidebar:
  label: '10. Use cases'
  order: 10
---

## What it is

- [[caso-de-uso|Use case]]: how an actor uses the system to achieve a goal. Only what is seen from outside; it protects the interests of all the stakeholders.
- [[formatos-de-caso-de-uso|Formats]]: brief, casual and fully dressed. Fully dressed, only for complicated cases.

## Actors

- [[actor|Actor]]: a person, organisation or system that interacts from outside. It is a role, not someone specific. Every actor is a stakeholder, but not the other way round.
- [[actor-principal-y-de-apoyo|Primary]]: wants the goal. Supporting: provides a service to the system. Initiating: starts it (sometimes the clock).

## Parts and scenarios

- [[partes-de-un-caso-de-uso|Parts]]: name (active verb with the goal), actors, stakeholders and interests, scope, level, preconditions, guarantees, main scenario, extensions.
- [[precondiciones-y-garantias|Precondition]]: holds before starting; not dealt with. Minimal guarantee: however it ends. Success guarantee: if the goal is achieved.
- [[escenario|Main scenario]]: one success sequence, with no "if…". Extensions: 9a branches off step 9; \*a, off any. Steps with who, intentions and no technology.

## Level and scope

- [[nivel-de-objetivo|Levels]]: summary, user (the important one), subfunction. Up: "what for?"; down: "how?".
- [[ambito-de-un-caso-de-uso|Scope]]: organisation (business processes), system, subsystem.

## Relationships

- [[inclusion-de-casos-de-uso|Include]]: a step refers to another use case. To avoid repetition, to add detail or to move out a long extension.
- [[extension-de-casos-de-uso|Extend]]: adds behaviour without touching the original, at an extension point. If A names B, A includes B.

## Special cases

- [[autenticacion-en-casos-de-uso|Logging in]]: subfunction level; precondition or step. Signing up can be a user goal.
- [[mantenimiento-crud|CRUD]]: create, read, update and delete, grouped in a summary case.
- [[caso-de-uso-parametrizado|Parameterised]]: a template with parameters for similar maintenance cases.

## Common mistakes

- Describing tables, buttons or queries in the steps.
- Putting "if…" in the main scenario instead of extensions.
- Confusing the initiating actor with the primary actor.
- Treating as an extension what is a precondition.
- Mixing levels in the list of use cases.
- Using extend when include was enough.
