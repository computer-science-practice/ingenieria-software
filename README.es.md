# Ingeniería del Software

Asignatura de Ingeniería del Software de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática: qué es la ingeniería del software, ciclos de vida y
métodos de desarrollo, cómo se obtienen y se documentan los requisitos, casos de uso, diagramas de
actividades, modelado de la interfaz y modelos del dominio. Los diagramas son de UML. El contenido sigue
los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/ingenieria-software/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, técnicas, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia. Los temas se publican uno a
uno.

## Temario

Diecisiete temas en cuatro bloques:

**La ingeniería del software**

1. Qué es la ingeniería del software
2. Actividades y roles de un proyecto
3. Ciclos de vida: cascada, iterativo e incremental, ágil
4. Métodos de desarrollo: Proceso Unificado, Scrum y Métrica 3
5. Reutilizar y abstraer: patrones, componentes, servicios, modelos, herramientas y estándares

**Requisitos**

6. Requisitos y partes interesadas
7. Cómo se obtienen los requisitos
8. Valorar, priorizar y elegir
9. Escribir requisitos e historias de usuario
10. Casos de uso escritos

**Modelar el comportamiento**

11. Diagramas de casos de uso
12. Diagramas de actividades
13. Modelar la interfaz: pantallas, navegación y contratos

**Modelo del dominio**

14. Del enunciado a las clases
15. Asociaciones
16. Herencia en el dominio
17. Restricciones e información derivada

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, los diagramas UML y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Cada cambio que llega a `main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
