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
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version. Topics are published one at a
time.

## Syllabus

Seventeen topics in four blocks:

**Software engineering**

1. What software engineering is
2. Activities and roles in a project
3. Life cycles: waterfall, iterative and incremental, agile
4. Development methods: the Unified Process, Scrum and Métrica 3
5. Reuse and abstraction: patterns, components, services, models, tools and standards

**Requirements**

6. Requirements and stakeholders
7. Eliciting requirements
8. Estimating, prioritising and selecting
9. Writing requirements and user stories
10. Written use cases

**Modelling behaviour**

11. Use case diagrams
12. Activity diagrams
13. Modelling the interface: screens, navigation and contracts

**Domain model**

14. From the problem statement to the classes
15. Associations
16. Inheritance in the domain
17. Constraints and derived information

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

Every change that reaches `main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
