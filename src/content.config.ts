import {defineCollection, reference, z} from 'astro:content';
import { glob } from 'astro/loaders'   // ← línea nueva

const proyectos =  defineCollection({

    loader: glob({ pattern: "**/*.md", base: "./src/content/proyectos" }),
    schema: z.object({
        titulo: z.string(),
        descripcion: z.string(),
        tecnologias: z.array(z.string()),
        hashtags: z.string().optional(),
        categoria: z.string().default('Aprendizaje y otros'),
        github: z.string().optional(),
        demo: z.string().url().optional(),
        estado: z.enum(['En desarrollo', 'Completado','Pausado','Abandonado']).optional(),
        rol: z.string().default('autor'),
        oculto: z.boolean().default(false),
        orden: z.number(),
        youtube: z.string().url().optional(),
        imagen: z.string().url().optional()
    })
})

const blog =  defineCollection({

    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: z.object({
        titulo: z.string(),
        autor: z.string(),
        fecha: z.date(),
        descripcion: z.string(),
        tecnologias: z.array(z.string()),
        hashtags: z.string(),
        github: z.string().optional(),
        proyecto: reference('proyectos').optional(),
        oculto: z.boolean().default(false),
        estado: z.enum(['En desarrollo', 'Completado','Pausado','Abandonado']),
        orden: z.number(),
        youtube: z.string().url().optional(),
        imagen: z.string().url().optional()
    })
})

const wiki = defineCollection({

    loader: glob({ pattern: "**/*.md", base: "./src/content/wiki" }),
    schema: z.object({
        titulo: z.string(),
        descripcion: z.string(),
        tecnologias: z.array(z.string()),
        orden: z.number()
    })
})

export const collections = { proyectos, blog, wiki }