---
title: 'Topic 2. Activities and roles in a project'
description: Summary of topic 2 of Software Engineering for revision.
sidebar:
  label: '2. Activities and roles in a project'
  order: 2
---

## How it is organised

- [[proyecto-y-servicio|Project]]: temporary, with a unique result (development). Service: continuous and repetitive (operation).
- Corrective [[tipos-de-mantenimiento|maintenance]]: fixing errors (continuous). Evolutionary: meeting new needs (like a project). ISO/IEC 14764: corrective, preventive, adaptive and perfective.
- [[metodo-de-desarrollo|Development method]]: which tasks and in what order, which roles and which input and output artefacts.
- [[artefacto|Artefact]]: anything produced or used while developing (documents, models, code, tests).

## Activities

- [[actividad-y-tarea|Task]]: a specific piece of work in a method. Activity: a group of tasks, common to all methods.
- [[actividades-del-desarrollo|Activities of every project]]: project management, requirements, modelling, construction and testing, quality. Afterwards: operation and maintenance.
- [[modelo|Model]]: simplified representation for one purpose. [[uml|UML]]: the OMG's standard notation; imposes no method.
- [[gestion-de-la-configuracion|Configuration management]]: which version of each file is in each version of the system and how changes go in.
- [[gestion-de-la-calidad|Quality management]]: acceptance criteria, metrics and process control, throughout the project.

## Project management

- [[gestion-del-proyecto|Tasks]]: feasibility, estimation, objectives, team, milestones, risks and monitoring.
- [[alcance-tiempo-y-coste|Scope, time and cost]]: if one changes, at least one other changes; if not, quality suffers.
- [[ley-de-brooks|Brooks's law]]: adding people to a late project makes it later. With $n$ people there are $\dfrac{n(n-1)}{2}$ pairs.
- [[fases-de-un-proyecto|PMBOK]]: initiating, planning, executing, monitoring and controlling, closing. They overlap.

## Roles

- [[rol|Role]]: a part, not a person.
- [[jefe-de-proyecto|Project manager]]: scope, time and cost objectives. Not technical.
- [[experto-del-dominio|Domain expert]]: knows the area; knows what is needed. Not technical.
- [[analista-funcional|Functional analyst]]: joins the views of the domain into one consistent model: the what.
- [[arquitecto|Architect]]: parts of the system and technology.
- [[analista-organico|Technical analyst]]: detailed design of each part: the how.
- [[programador|Programmer]]: writes the code. [[probador|Tester]]: tests and reports errors.
- [[responsable-del-despliegue|Deployment manager]]: installs each version in the real environment.
- [[responsable-de-producto|Product owner]]: represents clients and users; decides what is done and in what order.

## Common mistakes

- Calling the addition of something new corrective.
- Believing that adding people always shortens the schedule.
- Confusing functional analyst (what) with technical analyst (how).
- Confusing a role with a person.
