---
title: 'Tema 2. Actividades y roles de un proyecto'
description: Resumen del tema 2 de Ingeniería del Software para repasar.
sidebar:
  label: '2. Actividades y roles de un proyecto'
  order: 2
---

## Cómo se organiza

- [[proyecto-y-servicio|Proyecto]]: temporal y con resultado único (el desarrollo). Servicio: continuo y repetitivo (la operación).
- [[tipos-de-mantenimiento|Mantenimiento]] correctivo: corregir errores (continuo). Evolutivo: atender necesidades nuevas (como un proyecto). ISO/IEC 14764: correctivo, preventivo, adaptativo y perfectivo.
- [[metodo-de-desarrollo|Método de desarrollo]]: qué tareas y en qué orden, qué roles y qué artefactos de entrada y salida.
- [[artefacto|Artefacto]]: cualquier cosa que se produce o usa al desarrollar (documentos, modelos, código, pruebas).

## Actividades

- [[actividad-y-tarea|Tarea]]: trabajo concreto de un método. Actividad: grupo de tareas, común a todos los métodos.
- [[actividades-del-desarrollo|Actividades de cualquier proyecto]]: gestión del proyecto, requisitos, modelado, construcción y pruebas, calidad. Después: operación y mantenimiento.
- [[modelo|Modelo]]: representación simplificada para un propósito. [[uml|UML]]: notación estándar del OMG; no impone método.
- [[gestion-de-la-configuracion|Gestión de la configuración]]: qué versión de cada archivo hay en cada versión del sistema y cómo entran los cambios.
- [[gestion-de-la-calidad|Gestión de la calidad]]: criterios de aceptación, métricas y control del proceso, durante todo el proyecto.

## Gestión del proyecto

- [[gestion-del-proyecto|Tareas]]: viabilidad, estimación, objetivos, equipo, hitos, riesgos y seguimiento.
- [[alcance-tiempo-y-coste|Alcance, tiempo y coste]]: si cambia una, cambia al menos otra; si no, sufre la calidad.
- [[ley-de-brooks|Ley de Brooks]]: añadir personas a un proyecto retrasado lo retrasa más. Con $n$ personas hay $\dfrac{n(n-1)}{2}$ parejas.
- [[fases-de-un-proyecto|PMBOK]]: iniciación, planificación, ejecución, seguimiento y control, cierre. Se solapan.

## Roles

- [[rol|Rol]]: un papel, no una persona.
- [[jefe-de-proyecto|Jefe de proyecto]]: objetivos de alcance, plazo y coste. No técnico.
- [[experto-del-dominio|Experto del dominio]]: conoce el área; sabe qué hace falta. No técnico.
- [[analista-funcional|Analista funcional]]: une las visiones del dominio en un modelo único y coherente: el qué.
- [[arquitecto|Arquitecto]]: partes del sistema y tecnología.
- [[analista-organico|Analista orgánico]]: diseño detallado de cada parte: el cómo.
- [[programador|Programador]]: escribe el código. [[probador|Probador]]: prueba e informa de errores.
- [[responsable-del-despliegue|Responsable del despliegue]]: instala cada versión en el entorno real.
- [[responsable-de-producto|Responsable de producto]]: representa a clientes y usuarios; decide qué se hace y en qué orden.

## Errores típicos

- Llamar correctivo a añadir algo nuevo.
- Creer que añadir gente siempre acorta el plazo.
- Confundir analista funcional (qué) con analista orgánico (cómo).
- Confundir un rol con una persona.
