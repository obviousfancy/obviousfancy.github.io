---
titulo: "readmerag"
descripcion: "Herramientas de IA local con memoria RAG para analizar proyectos y generar READMEs."
tecnologias: ["Python", "Ollama", "RAG"]
categoria: "Herramientas"
github: https://github.com/obviousfancy/readmerag
rol: "autor"
orden: 20
---

## Qué es

Un conjunto de herramientas de IA que corren **en mi computadora**, sin servicios externos, usando modelos locales con Ollama y una memoria con recuperación de contexto (RAG).

## Qué desarrollé

- El comando `ai readme`, que lee la estructura de un proyecto, su historial de git y su código, y redacta un README.
- El comando `ai memory`, para consultar y administrar la memoria vectorial.
- Una pequeña aplicación de escritorio para conversar con el agente.

## Flujo

```text
proyecto ──► estructura + git log + código
                      │
                      ▼
          modelo local: análisis técnico
                      │
                      ▼
          agente: redacta el README ──► pide confirmación antes de escribir
```

## Uso

```bash
ai readme ~/ruta/al/proyecto
ai memory status
ai memory search "interrupciones"
```
