# Software Engineering

The Software Engineering subject of **Computer Science Practice**, a project with study material for the
Computer Engineering degree: what software engineering is, life cycles and development methods, how
requirements are elicited and documented, use cases, activity diagrams, interface modelling and domain
models. Diagrams are in UML. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/ingenieria-software/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, techniques, methods… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | Interactive practice with hints and explanations, and one exam per topic. In topics 14 and 15, class diagrams built on the page. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Open guides, a book and external tools to draw UML diagrams and check constraints. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Seventeen topics in four blocks:

**Software engineering**

1. [What software engineering is](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-1/)
2. [Activities and roles in a project](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-2/)
3. [Life cycles: waterfall, iterative and incremental, agile](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-3/)
4. [Development methods: the Unified Process, Scrum and Métrica 3](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-4/)
5. [Reuse and abstraction: patterns, components, services, models, tools and standards](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-5/)

**Requirements**

6. [Requirements and stakeholders](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-6/)
7. [Eliciting requirements](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-7/)
8. [Estimating, prioritising and selecting](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-8/)
9. [Writing requirements and user stories](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-9/)
10. [Written use cases](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-10/)

**Modelling behaviour**

11. [Use case diagrams](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-11/)
12. [Activity diagrams](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-12/)
13. [Modelling the interface: screens, navigation and contracts](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-13/)

**Domain model**

14. [From the problem statement to the classes](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-14/)
15. [Associations](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-15/)
16. [Inheritance in the domain](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-16/)
17. [Constraints and derived information](https://computer-science-practice.github.io/ingenieria-software/en/temario/tema-17/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer, UML diagrams and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
