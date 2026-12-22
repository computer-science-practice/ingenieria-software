---
title: 'Tema 4. Métodos de desarrollo: Proceso Unificado, Scrum y Métrica 3'
description: Resumen del tema 4 de Ingeniería del Software para repasar.
sidebar:
  label: '4. Métodos de desarrollo: Proceso Unificado, Scrum y Métrica 3'
  order: 4
---

## Métrica 3 (cascada)

- [[metrica-3|Métrica 3]]: método de la Administración pública española. Cubre antes, durante y después del desarrollo. Interfaces: gestión del proyecto, seguridad, calidad y configuración.
- [[procesos-de-metrica-3|Procesos]]: PSI (plan de sistemas de información) → DSI (desarrollo) → MSI (mantenimiento).
- Dentro del DSI: EVS (viabilidad) → ASI (análisis) → DSI (diseño) → CSI (construcción) → IAS (implantación y aceptación).

## Proceso Unificado (iterativo e incremental)

- [[proceso-unificado|Proceso Unificado]] (Jacobson, Booch y Rumbaugh, 1999): marco adaptable; variantes RUP y OpenUP.
- Iterativo e incremental, dirigido por los casos de uso y centrado en la arquitectura. Primero los riesgos.
- [[fases-del-proceso-unificado|Fases]], cada una con un hito:
  - Inicio: alcance y viabilidad.
  - Elaboración: requisitos estables, riesgos resueltos, arquitectura que funciona.
  - Construcción: el resto de la funcionalidad.
  - Transición: entrega a los usuarios.
- [[disciplinas-del-proceso-unificado|Disciplinas]]: modelado del negocio, requisitos, análisis y diseño, implementación, pruebas, despliegue y las de apoyo. Todas en todas las fases, con distinto peso.
- [[roles-de-openup|Roles de OpenUP]]: parte interesada, jefe de proyecto, analista, arquitecto, desarrollador y probador.

## Scrum (ágil)

- [[scrum|Scrum]]: marco mínimo; sprints de un mes o menos que acaban con un incremento.
- [[roles-de-scrum|Responsabilidades]]:
  - Product Owner: qué y en qué orden.
  - Scrum Master: que se siga Scrum; quita obstáculos; no es jefe.
  - Developers: hacen el trabajo y se organizan solos.
- [[artefactos-de-scrum|Artefactos]] y sus compromisos: Product Backlog (Product Goal), Sprint Backlog (Sprint Goal), Increment (Definition of Done).
- [[eventos-de-scrum|Eventos]]:
  - Sprint, que contiene a los demás.
  - Sprint Planning: por qué, qué y cómo.
  - Daily Scrum: 15 minutos.
  - Sprint Review: el producto, con las partes interesadas.
  - Sprint Retrospective: cómo ha trabajado el equipo.

## Errores típicos

- Confundir el DSI proceso con el DSI subproceso.
- Hacer el Proceso Unificado como una cascada: un tipo de trabajo por fase.
- Tratar al Scrum Master como jefe.
- Contar en el incremento algo que no cumple la Definition of Done.
- Confundir Review (producto) con Retrospective (forma de trabajar).
