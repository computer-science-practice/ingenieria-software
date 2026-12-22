---
title: 'Tema 10. Casos de uso'
description: Resumen del tema 10 de Ingeniería del Software para repasar.
sidebar:
  label: '10. Casos de uso'
  order: 10
---

## Qué es

- [[caso-de-uso|Caso de uso]]: cómo un actor usa el sistema para conseguir un objetivo. Solo lo que se ve desde fuera; protege los intereses de todas las partes interesadas.
- [[formatos-de-caso-de-uso|Formatos]]: breve, informal y completo. El completo, solo para los casos complicados.

## Actores

- [[actor|Actor]]: persona, organización o sistema que interactúa desde fuera. Es un papel, no alguien concreto. Todo actor es parte interesada, pero no al revés.
- [[actor-principal-y-de-apoyo|Principal]]: quiere el objetivo. De apoyo: presta un servicio al sistema. Iniciador: lo pone en marcha (a veces el reloj).

## Partes y escenarios

- [[partes-de-un-caso-de-uso|Partes]]: nombre (verbo en activa con el objetivo), actores, partes interesadas e intereses, ámbito, nivel, precondiciones, garantías, escenario principal, extensiones.
- [[precondiciones-y-garantias|Precondición]]: se cumple antes de empezar; no se trata. Garantía mínima: acabe como acabe. Garantía de éxito: si se consigue el objetivo.
- [[escenario|Escenario principal]]: una secuencia de éxito, sin "si…". Extensiones: 9a sale del paso 9; \*a, de cualquiera. Pasos con quién, intenciones y sin tecnología.

## Nivel y ámbito

- [[nivel-de-objetivo|Niveles]]: general, usuario (el importante), tarea. Subir: "¿para qué?"; bajar: "¿cómo?".
- [[ambito-de-un-caso-de-uso|Ámbito]]: organización (procesos de negocio), sistema, subsistema.

## Relaciones

- [[inclusion-de-casos-de-uso|Inclusión]]: un paso remite a otro caso de uso. Para no repetir, para detallar o para sacar una extensión larga.
- [[extension-de-casos-de-uso|Extensión]]: añade comportamiento sin tocar el original, en un punto de extensión. Si A nombra a B, A incluye a B.

## Casos especiales

- [[autenticacion-en-casos-de-uso|Identificarse]]: nivel de tarea; precondición o paso. Darse de alta puede ser un objetivo de usuario.
- [[mantenimiento-crud|CRUD]]: crear, consultar, modificar y borrar, agrupados en un caso general.
- [[caso-de-uso-parametrizado|Parametrizado]]: plantilla con parámetros para mantenimientos parecidos.

## Errores típicos

- Describir tablas, botones o consultas en los pasos.
- Meter "si…" en el escenario principal en vez de extensiones.
- Confundir actor iniciador con actor principal.
- Tratar como extensión lo que es una precondición.
- Mezclar niveles en la lista de casos de uso.
- Usar la extensión cuando bastaba la inclusión.
