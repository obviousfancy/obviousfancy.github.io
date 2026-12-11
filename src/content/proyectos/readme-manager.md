---
titulo: "README Manager"
descripcion: "Aplicación web que genera READMEs a partir de plantillas reutilizables, con editor por bloques y vista previa en vivo."
tecnologias: ["React", "Vite", "JavaScript"]
categoria: "Web"
github: https://github.com/obviousfancy/readme-manager
demo: https://obviousfancy.github.io/readme-manager/
estado: Completado
rol: "autor"
orden: 10
---

![Pantalla principal de README Manager con sus seis plantillas](/img/proyectos/readme-manager/app.png)

*Pantalla principal: las plantillas incluidas en el repositorio.*

## El problema

Escribir un README para cada proyecto de hardware, firmware o app significa repetir la misma estructura una y otra vez. README Manager separa las dos cosas: la estructura se define **una vez** como plantilla y después solo se llena un formulario.

## Qué desarrollé

- **Editor por bloques**: texto, código, imágenes, alertas, secciones colapsables y tablas combinadas en cualquier orden.
- **Vista previa en vivo** del README mientras se escribe.
- **Edición de la plantilla sobre la marcha**, sin salir del formulario, con reordenamiento de secciones.
- **Arrastrar y soltar imágenes**, que sugiere la ruta para el repositorio.
- **Importar y exportar plantillas** en JSON, guardadas en `localStorage`.
- **CI/CD** con GitHub Actions: lint, build y publicación en GitHub Pages en cada push.

## Cómo funciona

```text
plantilla.json ──► formulario ──► vista previa ──► README.md
      ▲                │
      └── importar / exportar (localStorage)
```

## Tipos de campo

| Campo | Genera en Markdown |
| :--- | :--- |
| `text` / `textarea` | Texto corto o párrafos |
| `list` | Viñetas, numerada o lista de tareas |
| `table` | Tabla con columnas y filas configurables |
| `image` / `video` | Imagen con pie, o miniatura enlazada |
| `code` | Bloque de código con lenguaje |
| `alert` | Alertas `NOTE`, `TIP`, `WARNING` |
| `collapsible` | `<details>` con resumen |
| `badges` | Insignias de Shields.io con vista previa |
| `blocks` | Combinación libre de todos los anteriores |

## Plantillas incluidas

Hardware / embebido, REST API, app móvil, librería open source, proyecto universitario e instalación y configuración.
