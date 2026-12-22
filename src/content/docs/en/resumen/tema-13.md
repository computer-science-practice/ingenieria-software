---
title: 'Topic 13. Modelling the interface'
description: Summary of topic 13 of Software Engineering for revision.
sidebar:
  label: '13. Modelling the interface: screens, navigation and contracts'
  order: 13
---

## From essential to concrete

- [[caso-de-uso-esencial-y-concreto|Essential]]: no technology or interface. Concrete: with a particular interface. From one essential case, one concrete case per interface.
- [[especialistas-de-la-interfaz|Specialists]]: interaction (tasks), usability (methodical observation), information architecture (everything easy to find).

## Screens and navigation

- [[boceto-de-pantalla|Mock-up]]: what information, how it is laid out, what actions and what steps. No colours or fonts.
- [[diagrama-de-estados|State diagram]]: states and transitions with `event [guard]`. A state is a situation; it is left because of an event.
- [[mapa-navegacional|Navigation map]]: states = screens; transitions = user events with their data.

## Contracts

- [[operacion-del-sistema|System operation]]: a request from the actor to the system as a black box. It comes from the map's events or the use case's steps.
- [[contrato-de-una-operacion|Contract]]: signature, preconditions (if not met, it is rejected with no changes) and postconditions (how everything ends up).

## Common mistakes

- Putting interface details in essential use cases.
- Confusing states (situations) with actions (things that are done).
- Writing the steps in the postcondition instead of the result.
- Polishing the look of the mock-up instead of its content.
