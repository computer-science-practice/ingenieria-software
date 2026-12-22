---
title: 'Topic 12. Activity diagrams'
description: Summary of topic 12 of Software Engineering for revision.
sidebar:
  label: '12. Activity diagrams'
  order: 12
---

## Elements

- [[diagrama-de-actividades|Activity diagram]]: a process step by step. Like a flowchart, plus parallel paths and who is responsible.
- [[acciones-y-flujos|Action]]: a rounded rectangle with a verb. Flow: an arrow to the next action.
- [[nodos-inicial-y-finales|Start]]: a black circle. Activity final (bullseye): ends everything. Flow final (circle with a cross): ends only that path.

## Decisions and parallelism

- [[decision-y-fusion|Decision]]: a diamond, one input and several outputs with exclusive and complete `[…]` guards; `[else]` if needed. Merge: a diamond, several alternative inputs and one output.
- In UML 2, an action with several inputs waits for all of them: alternative paths are first brought together with a merge.
- [[bifurcacion-y-union|Fork]]: a bar, one input and several outputs, all at once. Join: a bar, waits for all inputs.
- [[carril|Swimlanes]]: columns by who is responsible; each arrow that crosses is a handover.

## When

- [[cuando-usar-un-diagrama-de-actividades|Worth it]] with many paths, parallel work or several participants, such as business processes. It complements the text.

## Common mistakes

- Confusing merge (continues with one) and join (waits for all).
- Guards that overlap or leave cases uncovered.
- Ending a parallel path with an activity final.
- Drawing simple use cases that the text already explains well.
