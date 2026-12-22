---
title: 'Tema 13. Modelar la interfaz'
description: Resumen del tema 13 de Ingeniería del Software para repasar.
sidebar:
  label: '13. Modelar la interfaz: pantallas, navegación y contratos'
  order: 13
---

## De lo esencial a lo concreto

- [[caso-de-uso-esencial-y-concreto|Esencial]]: sin tecnología ni interfaz. Concreto: con una interfaz determinada. De un esencial, un concreto por interfaz.
- [[especialistas-de-la-interfaz|Especialistas]]: interacción (tareas), usabilidad (observar con método), arquitectura de la información (que todo se encuentre).

## Pantallas y navegación

- [[boceto-de-pantalla|Boceto]]: qué información, cómo se distribuye, qué acciones y qué pasos. Sin colores ni tipos de letra.
- [[diagrama-de-estados|Diagrama de estados]]: estados y transiciones con `evento [guarda]`. Un estado es una situación; se sale de él por un evento.
- [[mapa-navegacional|Mapa navegacional]]: estados = pantallas; transiciones = eventos del usuario con sus datos.

## Contratos

- [[operacion-del-sistema|Operación del sistema]]: petición del actor al sistema como caja negra. Sale de los eventos del mapa o de los pasos del caso de uso.
- [[contrato-de-una-operacion|Contrato]]: firma, precondiciones (si no se cumplen, se rechaza sin cambios) y postcondiciones (cómo queda todo al final).

## Errores típicos

- Poner detalles de la interfaz en los casos de uso esenciales.
- Confundir estados (situaciones) con acciones (cosas que se hacen).
- Escribir en la postcondición los pasos en vez del resultado.
- Pulir el aspecto del boceto en vez de su contenido.
