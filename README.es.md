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
| Ejercicios | Práctica interactiva con pistas y explicación, y un examen por tema. En los temas 14 y 15, diagramas de clases que se construyen en la página. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Guías abiertas, un libro y herramientas externas para dibujar diagramas UML y comprobar restricciones. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Diecisiete temas en cuatro bloques:

**La ingeniería del software**

1. [Qué es la ingeniería del software](https://computer-science-practice.github.io/ingenieria-software/temario/tema-1/)
2. [Actividades y roles de un proyecto](https://computer-science-practice.github.io/ingenieria-software/temario/tema-2/)
3. [Ciclos de vida: cascada, iterativo e incremental, ágil](https://computer-science-practice.github.io/ingenieria-software/temario/tema-3/)
4. [Métodos de desarrollo: Proceso Unificado, Scrum y Métrica 3](https://computer-science-practice.github.io/ingenieria-software/temario/tema-4/)
5. [Reutilizar y abstraer: patrones, componentes, servicios, modelos, herramientas y estándares](https://computer-science-practice.github.io/ingenieria-software/temario/tema-5/)

**Requisitos**

6. [Requisitos y partes interesadas](https://computer-science-practice.github.io/ingenieria-software/temario/tema-6/)
7. [Cómo se obtienen los requisitos](https://computer-science-practice.github.io/ingenieria-software/temario/tema-7/)
8. [Valorar, priorizar y elegir](https://computer-science-practice.github.io/ingenieria-software/temario/tema-8/)
9. [Escribir requisitos e historias de usuario](https://computer-science-practice.github.io/ingenieria-software/temario/tema-9/)
10. [Casos de uso escritos](https://computer-science-practice.github.io/ingenieria-software/temario/tema-10/)

**Modelar el comportamiento**

11. [Diagramas de casos de uso](https://computer-science-practice.github.io/ingenieria-software/temario/tema-11/)
12. [Diagramas de actividades](https://computer-science-practice.github.io/ingenieria-software/temario/tema-12/)
13. [Modelar la interfaz: pantallas, navegación y contratos](https://computer-science-practice.github.io/ingenieria-software/temario/tema-13/)

**Modelo del dominio**

14. [Del enunciado a las clases](https://computer-science-practice.github.io/ingenieria-software/temario/tema-14/)
15. [Asociaciones](https://computer-science-practice.github.io/ingenieria-software/temario/tema-15/)
16. [Herencia en el dominio](https://computer-science-practice.github.io/ingenieria-software/temario/tema-16/)
17. [Restricciones e información derivada](https://computer-science-practice.github.io/ingenieria-software/temario/tema-17/)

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

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
