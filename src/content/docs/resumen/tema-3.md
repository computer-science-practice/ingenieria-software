---
title: 'Tema 3. Ciclos de vida: cascada, iterativo e incremental, ágil'
description: Resumen del tema 3 de Ingeniería del Software para repasar.
sidebar:
  label: '3. Ciclos de vida: cascada, iterativo e incremental, ágil'
  order: 3
---

## Elegir

- [[ciclo-de-vida|Ciclo de vida]]: las etapas de un proyecto y su orden.
- [[objetivo-y-solucion|Cuatro tipos de proyecto]] según si el objetivo está claro y si se conoce la solución.
  - Objetivo y solución claros (grupo 1): cascada.
  - Objetivo claro, solución por descubrir (grupo 2, la mayoría): iterativo e incremental o ágil.

## Cascada

- [[ciclo-en-cascada|Cascada]]: requisitos → análisis y diseño → implementación → pruebas → mantenimiento, una vez y en orden. Especialistas por etapa.
- Ventaja: sencilla de aplicar y controlar. Inconveniente: tolera mal los cambios; nada que probar hasta el final.
- [[analisis-y-diseno|Análisis]]: qué hace el sistema, desde fuera. Diseño: cómo lo hace, por dentro.
- [[coste-de-corregir-tarde|Coste de corregir tarde]]: un error cuesta más cuanto más tarde se descubre.

## Iterativo e incremental

- [[iterativo-e-incremental|Iteración]]: un miniproyecto completo (requisitos, análisis, diseño, implementación, pruebas). Incremento: cada iteración deja un producto que funciona.
- Ventajas: información real desde el principio y producto utilizable en todo momento.
- Primero lo más arriesgado y lo de más valor; el cliente elige qué entra en cada iteración.
- [[iteracion-de-duracion-fija|Duración fija]]: de 1 a 6 semanas, todas iguales; se recorta el trabajo, no se alarga la iteración.
- [[cascada-disfrazada|Cascada disfrazada]]: iteraciones por etapas, sin producto que funcione.
- [[modelo-en-espiral|Espiral]] (Boehm, 1988): cada vuelta ataca el mayor riesgo.

## Ágil y lean

- [[manifiesto-agil|Manifiesto ágil]] (2001): personas e interacciones, software que funciona, colaboración con el cliente y respuesta al cambio, por encima de procesos y herramientas, documentación exhaustiva, negociación del contrato y seguir un plan.
- Casi todos los métodos ágiles son iterativos e incrementales.
- [[desarrollo-lean|Lean]] (Toyota; Poppendieck, 2003): eliminar lo que no aporta, amplificar el aprendizaje, decidir lo más tarde posible, entregar lo antes posible, dar poder al equipo, construir con integridad, ver el conjunto.

## Errores típicos

- Elegir la cascada solo porque el objetivo está claro.
- Llamar iteraciones a las etapas de la cascada.
- Leer el manifiesto ágil como "sin documentación ni plan".
- Meter decisiones de tecnología en el análisis.
