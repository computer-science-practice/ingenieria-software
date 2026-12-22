---
title: 'Tema 14. Del enunciado a las clases'
description: Resumen del tema 14 de Ingeniería del Software para repasar.
sidebar:
  label: '14. Del enunciado a las clases'
  order: 14
---

## El modelo del dominio

- [[modelo-del-dominio|Modelo del dominio]]: diagrama de clases con perspectiva conceptual. Sin clases de software, sin operaciones, sin visibilidad.
- [[clase-del-dominio|Clase del dominio]]: concepto con ejemplares que tienen identidad. Caja con nombre y atributos.
- [[nombres-en-el-modelo|Nombres]]: clases en singular y con mayúscula; atributos en minúscula; sin espacios (fechaAlta); sin tildes ni eñes.

## Encontrar las clases

- Subrayar los sustantivos del enunciado; descartar lo que no interesa, los datos de otros y los sinónimos.
- [[categorias-de-clases|Categorías]]: personas, papeles, lugares, cosas, descripciones, hechos y sus líneas, contenedores, registros.
- [[regla-del-cartografo|Regla del cartógrafo]]: nombres del lugar, fuera lo que no interesa, no inventar.

## Atributos

- [[atributo-de-una-clase|Atributo]]: `nombre: Tipo [multiplicidad]`. Sin multiplicidad, exactamente uno. `[0..1]` opcional; `[1..*]`, `[*]` varios.
- [[tipos-de-los-atributos|Tipos]]: Nat, Int, Real, String, Boolean, Fecha, Hora, Momento, Duracion, Importe… El más preciso posible.
- [[clase-o-atributo|¿Clase o atributo?]]: clase si tiene identidad, datos propios o relaciones; atributo si es solo un valor.
- [[diagrama-de-objetos|Diagrama de objetos]]: ejemplares (`carmen: Socio`) con valores, para probar el modelo.

## Errores típicos

- Clases como Pantalla, BaseDeDatos o GestorDeReservas.
- Poner operaciones o visibilidad en el modelo del dominio.
- Hacer obligatorio un dato que no todos tienen.
- Olvidar las descripciones (Tarifa) y confundirlas con las cosas (Pista).
