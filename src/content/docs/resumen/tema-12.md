---
title: 'Tema 12. Diagramas de actividades'
description: Resumen del tema 12 de Ingeniería del Software para repasar.
sidebar:
  label: '12. Diagramas de actividades'
  order: 12
---

## Elementos

- [[diagrama-de-actividades|Diagrama de actividades]]: un proceso paso a paso. Como un diagrama de flujo, más caminos en paralelo y responsables.
- [[acciones-y-flujos|Acción]]: rectángulo redondeado con un verbo. Flujo: flecha a la siguiente acción.
- [[nodos-inicial-y-finales|Inicio]]: círculo negro. Final de actividad (diana): termina todo. Final de flujo (círculo con cruz): termina solo ese camino.

## Decisiones y paralelo

- [[decision-y-fusion|Decisión]]: rombo, una entrada y varias salidas con guardas `[…]` excluyentes y completas; `[else]` si hace falta. Fusión: rombo, varias entradas alternativas y una salida.
- En UML 2, una acción con varias entradas espera a todas: los caminos alternativos se juntan antes con una fusión.
- [[bifurcacion-y-union|Bifurcación]]: barra, una entrada y varias salidas, todas a la vez. Unión: barra, espera a todas las entradas.
- [[carril|Carriles]]: columnas por responsable; cada flecha que cruza es un traspaso.

## Cuándo

- [[cuando-usar-un-diagrama-de-actividades|Merece la pena]] con muchos caminos, trabajo en paralelo o varios participantes, como los procesos de negocio. Complementa el texto.

## Errores típicos

- Confundir fusión (sigue con una) y unión (espera a todas).
- Guardas que se solapan o dejan casos sin cubrir.
- Acabar un camino en paralelo con un final de actividad.
- Dibujar casos de uso sencillos que el texto ya explica bien.
