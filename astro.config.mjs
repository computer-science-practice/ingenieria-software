// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'ingenieria-software',
	parts: [
		{ label: { es: 'La ingeniería del software', en: 'Software engineering' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Requisitos', en: 'Requirements' }, topics: [6, 7, 8, 9, 10] },
		{ label: { es: 'Modelar el comportamiento', en: 'Modelling behaviour' }, topics: [11, 12, 13] },
		{ label: { es: 'Modelo del dominio', en: 'Domain model' }, topics: [14, 15, 16, 17] },
	],
	name: { es: 'Ingeniería del Software', en: 'Software Engineering' },
	exerciseTypes: { diagrama: '@computer-science-practice/toolkit/builder/Builder.astro' },
	figures: '@computer-science-practice/toolkit/figures/uml/figure.js',
	starlight: { customCss: ['./src/styles/ingenieria-software.css', '@computer-science-practice/toolkit/styles/uml.css'] },
	description: {
		es: 'Desarrollar software con método: ciclos de vida y métodos de desarrollo, requisitos, casos de uso, diagramas de actividades y modelos del dominio con UML.',
		en: 'Developing software with a method: life cycles and development methods, requirements, use cases, activity diagrams and domain models with UML.',
	},
});
