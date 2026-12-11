---
titulo: "Decodificador de microcontroladores ARM"
descripcion: "Herramienta que decodifica, arma y compara números de parte de STM32 y sus alternativas."
tecnologias: ["HTML", "CSS", "JavaScript"]
categoria: "Web"
github: https://github.com/obviousfancy/ARM32BitsFamilies
demo: https://obviousfancy.github.io/ARM32BitsFamilies/
estado: Completado
rol: "autor"
orden: 12
---

![Decodificador de números de parte de STM32](/img/proyectos/arm32-familias/app.png)

*Al escribir un número de parte, cada bloque se explica por separado.*

## El problema

Un código como `STM32G071CBT3TR` dice la familia, los pines, la memoria, el encapsulado y el rango de temperatura, pero hay que saber leerlo. Además existen fabricantes con partes parecidas que no siempre son equivalentes.

## Qué desarrollé

- **Decodificador**: escribes el número de parte y se separa en bloques explicados.
- **Constructor**: eliges familia, subserie, pines, flash y encapsulado para armar el código.
- **Comparador** de dos códigos para saber si son equivalentes.
- Selector de fabricantes: STM32, GD32, AT32, APM32, CH32, MM32 y FCM32.
- Tablas de referencia y avisos al comprar.

Todo está en un solo archivo HTML, sin dependencias ni proceso de compilación.

## Ejemplo de lectura

| Bloque | Valor | Significado |
| :--- | :--- | :--- |
| Prefijo | `STM32` | Microcontrolador Arm de 32 bits |
| Familia | `G0` | Cortex-M0+, uso general |
| Subserie | `71` | Línea y periféricos |
| Pines | `C` | 48 / 49 pines |
| Flash | `B` | 128 KB |
| Encapsulado | `T` | LQFP |
| Temperatura | `3` | −40 a +125 °C |
| Opciones | `TR` | Cinta y carrete |
