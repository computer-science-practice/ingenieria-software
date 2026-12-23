import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { conceptSchema, conceptsLoader } from '@computer-science-practice/toolkit/concepts';
import {
	exerciseSchema,
	exercisesLoader,
	topicSchema,
	topicsLoader,
} from '@computer-science-practice/toolkit/exercises';
import { diagramSchema } from '@computer-science-practice/toolkit/figures/uml';
import { diagrama } from '@computer-science-practice/toolkit/builder';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Fichas de concepto: un YAML por concepto en src/content/conceptos/.
	conceptos: defineCollection({ loader: conceptsLoader(), schema: conceptSchema }),
	// Diagramas UML del temario (cómo se escriben: figures/uml/schema.js de toolkit): src/content/diagramas/<tema>/<nombre>.yaml.
	diagramas: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/diagramas' }), schema: diagramSchema }),
	// Ejercicios: un YAML por ejercicio en src/content/ejercicios/<tema>/. Además de los tipos comunes, el de construir un diagrama de clases (constructor de toolkit).
	ejercicios: defineCollection({ loader: exercisesLoader(), schema: exerciseSchema([diagrama]) }),
	// Configuración de cada tema (cuántos ejercicios de cada nivel se sortean): src/content/temas/.
	temas: defineCollection({ loader: topicsLoader(), schema: topicSchema }),
};
