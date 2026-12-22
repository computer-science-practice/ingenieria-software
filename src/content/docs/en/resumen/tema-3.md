---
title: 'Topic 3. Life cycles: waterfall, iterative and incremental, agile'
description: Summary of topic 3 of Software Engineering for revision.
sidebar:
  label: '3. Life cycles: waterfall, iterative and incremental, agile'
  order: 3
---

## Choosing

- [[ciclo-de-vida|Life cycle]]: a project's stages and their order.
- [[objetivo-y-solucion|Four kinds of project]] by whether the goal is clear and whether the solution is known.
  - Clear goal and solution (group 1): waterfall.
  - Clear goal, solution to discover (group 2, most projects): iterative and incremental or agile.

## Waterfall

- [[ciclo-en-cascada|Waterfall]]: requirements → analysis and design → implementation → testing → maintenance, once and in order. Specialists for each stage.
- Advantage: simple to apply and control. Drawback: handles changes badly; nothing to try out until the end.
- [[analisis-y-diseno|Analysis]]: what the system does, from outside. Design: how it does it, inside.
- [[coste-de-corregir-tarde|Cost of late correction]]: an error costs more the later it is discovered.

## Iterative and incremental

- [[iterativo-e-incremental|Iteration]]: a complete mini-project (requirements, analysis, design, implementation, testing). Increment: each iteration leaves a working product.
- Advantages: real information from the start and a usable product at all times.
- Riskiest and most valuable work first; the client chooses what goes into each iteration.
- [[iteracion-de-duracion-fija|Timeboxed]]: 1 to 6 weeks, all the same; work is cut, the iteration is not extended.
- [[cascada-disfrazada|Disguised waterfall]]: iterations by stage, with no working product.
- [[modelo-en-espiral|Spiral]] (Boehm, 1988): each turn tackles the biggest risk.

## Agile and lean

- [[manifiesto-agil|Agile Manifesto]] (2001): individuals and interactions, working software, customer collaboration and responding to change, over processes and tools, comprehensive documentation, contract negotiation and following a plan.
- Almost all agile methods are iterative and incremental.
- [[desarrollo-lean|Lean]] (Toyota; Poppendieck, 2003): eliminate waste, amplify learning, decide as late as possible, deliver as fast as possible, empower the team, build integrity in, see the whole.

## Common mistakes

- Choosing waterfall just because the goal is clear.
- Calling the waterfall stages iterations.
- Reading the Agile Manifesto as "no documentation and no plan".
- Putting technology decisions into the analysis.
