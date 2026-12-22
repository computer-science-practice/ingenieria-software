---
title: 'Tema 5. Reutilizar y abstraer: patrones, componentes, servicios, modelos, herramientas y estándares'
description: Resumen del tema 5 de Ingeniería del Software para repasar.
sidebar:
  label: '5. Reutilizar y abstraer: patrones, componentes, servicios, modelos, herramientas y estándares'
  order: 5
---

## Reutilizar

- [[reutilizacion|Reutilización]]: antes, más barato, menos fallos, mejor. Costes: hacerlo genérico y documentarlo, errores que se propagan, control de versiones.
- Versionado semántico `MAYOR.MENOR.PARCHE`: parche corrige, menor añade sin romper, mayor rompe.
- [[interfaz-e-implementacion|Interfaz]]: lo que se ve. Implementación: lo que se oculta. Cambiar solo la implementación no afecta a quien la usa.
- [[biblioteca-o-marco|Biblioteca]]: tu código la llama. Marco: llama a tu código; reutiliza también el diseño.
- [[componente|Componente]]: una o varias clases que se reutilizan enteras, con interfaz y contrato; se despliega dentro de tu sistema.
- [[servicio|Servicio]]: se ejecuta en el sistema de quien lo ofrece y se llama a distancia; tiene su propio ciclo de vida.
- [[patron|Patrón]]: solución general con nombre a un problema que se repite. Nombre, problema, solución y consecuencias. Alexander (1977); GoF (1994).
- [[linea-de-productos|Línea de productos]]: base común y partes configurables por cliente.

## Abstraer

- [[ingenieria-dirigida-por-modelos|Ingeniería dirigida por modelos]]: el artefacto principal es el modelo; el código se genera.
- [[mda|MDA]] (OMG): CIM (dominio) → PIM (software sin plataforma) → PSM (plataforma concreta), con reglas de transformación.
- [[lenguaje-especifico-del-dominio|DSL]]: lenguaje pequeño para un solo problema (SQL, expresiones regulares).

## Herramientas y estándares

- [[herramienta-case|CASE]]: gestión, requisitos, modelado, ingeniería inversa, desarrollo, pruebas, métricas, configuración. Mejor integradas.
- [[swebok|SWEBOK]] (IEEE): el conocimiento común de la profesión, por áreas.
- [[cmmi|CMMI]] (SEI): madurez del proceso en cinco niveles: inicial, gestionado, definido, gestionado cuantitativamente, en optimización.
- [[pmbok|PMBOK]] (PMI): gestión de proyectos de cualquier tipo.

## Errores típicos

- Confundir componente (dentro de tu sistema) y servicio (en el de otro).
- Llamar biblioteca a un marco.
- Copiar un patrón como si fuera código.
- Poner tecnología en el PIM.
- Pensar que CMMI dice qué método seguir.
