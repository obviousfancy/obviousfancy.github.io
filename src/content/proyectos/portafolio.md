---
titulo: "Portafolio y blog"
descripcion: "Este sitio: portafolio y blog técnico con una interfaz estilo editor de código."
tecnologias: ["Astro", "React", "TypeScript", "Tailwind CSS"]
categoria: "Web"
github: https://github.com/obviousfancy/obviousfancy.github.io
estado: En desarrollo
rol: "autor"
orden: 11
---

![Página de proyectos del portafolio](/img/proyectos/portafolio/proyectos.png)

*La sección de proyectos de este sitio.*

## Qué es

El sitio que estás viendo: mi portafolio, blog y wiki, con una interfaz inspirada en un editor de código.

## Qué desarrollé

- Interfaz tipo **IDE**: barra lateral, pestañas y barra de estado.
- Una **terminal interactiva** en React para recorrer el sitio con comandos.
- **Colecciones de contenido** en Markdown (proyectos, blog y wiki) validadas con un esquema.
- Páginas generadas de forma estática a partir de esas colecciones.
- Despliegue automático a **GitHub Pages** con GitHub Actions.

## Arquitectura

```text
src/content/*.md ──► esquema (zod) ──► páginas .astro ──► HTML estático
                                          │
                              componentes React (terminal, sidebar)
```

## Agregar un proyecto

Basta con un archivo Markdown nuevo:

```yaml
---
titulo: "Mi proyecto"
descripcion: "Qué hace, en una línea."
tecnologias: ["C", "STM32"]
categoria: "Hardware"
github: https://github.com/obviousfancy/mi-proyecto
orden: 60
---

Aquí va la explicación completa.
```
