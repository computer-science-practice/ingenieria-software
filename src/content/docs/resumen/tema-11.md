---
title: 'Tema 11. Diagramas de casos de uso'
description: Resumen del tema 11 de Ingeniería del Software para repasar.
sidebar:
  label: '11. Diagramas de casos de uso'
  order: 11
---

## UML en el análisis

- [[analisis-orientado-a-objetos|Análisis orientado a objetos]]: describir el problema con sus conceptos, datos y relaciones; el paso al programa es más directo.
- [[usos-de-uml|Usos]]: boceto, plano o lenguaje de programación. Perspectiva conceptual (el problema) o de software (el programa); en el análisis, conceptual.
- [[tipos-de-diagramas-uml|Tipos]]: catorce en UML 2.5. Estructura (clases, objetos, paquetes, componentes…) y comportamiento (casos de uso, actividades, estados, interacción).
- Origen: Booch, Rumbaugh y Jacobson en Rational; estándar del OMG desde 1997.

## El diagrama

- [[diagrama-de-casos-de-uso|Diagrama de casos de uso]]: actores (monigotes), casos (elipses) y líneas de participación. No dice nada del comportamiento ni del orden; complementa el texto.
- [[frontera-del-sistema|Frontera]]: el rectángulo con el nombre del sistema; muestra el ámbito.
- [[generalizacion-de-actores|Generalización]]: triángulo hueco del específico al general; el específico hereda los casos del general.
- `<<include>>`: del que incluye al incluido. `<<extend>>`: del que extiende al original, con la condición. Discontinuas, del que depende al que no.

## Buen uso

- [[descomposicion-funcional-en-casos-de-uso|Descomposición funcional]]: partir un caso en sus pasos con inclusiones. Error: no hay orden ni extensiones.
- [[modelo-de-casos-de-uso|Modelo]]: actores, descripciones y varios diagramas con un criterio cada uno. Un caso puede salir en varios.

## Errores típicos

- Creer que el diagrama sustituye a las descripciones escritas.
- Leer la posición de las elipses como un orden.
- Mezclar niveles en un mismo diagrama.
- Poner al revés la flecha de la generalización o la del extend.
