---
titulo: "gd32kit"
descripcion: "Herramienta de línea de comandos que genera proyectos para GD32F527 con Makefile y OpenOCD."
tecnologias: ["Python", "CLI", "GD32"]
categoria: "Herramientas"
github: https://github.com/obviousfancy/gd32kit
demo: https://pypi.org/project/gd32kit/
estado: Completado
rol: "autor"
orden: 17
---

## El problema

Empezar un proyecto para el **GD32F527** sin Keil ni IAR implica escribir a mano el Makefile, el linker script y la configuración de OpenOCD. Y además este chip no se deja grabar por las vías usuales.

## Qué desarrollé

Una herramienta de línea de comandos, publicada en PyPI, que genera un proyecto listo para compilar y grabar:

```bash
pip install gd32kit
gd32kit new
make && make flash
```

Pregunta el nombre, la descripción, los periféricos y la carpeta, y genera:

```text
mi_proyecto/
├── Makefile
├── main.c
├── gd32f527_it.c / .h
├── gd32f527_libopt.h
├── gd32f527_flash.ld
├── systick.c / .h
├── openocd_gd32f527.cfg
├── openocd_flash.cfg
└── fmc_prog.c
```

## La parte interesante: `fmc_prog.c`

Ni pyOCD con el algoritmo genérico ni el archivo `.FLM` oficial escribían realmente la flash. La solución fue una rutina que se **carga en RAM** y que el propio CPU ejecuta, a través de OpenOCD, para desbloquear, borrar y programar.

```text
PC ──SWD──► OpenOCD ──► carga fmc_prog en RAM ──► el CPU graba su propia flash
```

El SDK del fabricante se toma de un repositorio aparte, indicado con `GD32_SDK_ROOT`.
