---
titulo: "picokit"
descripcion: "Herramienta que instala el SDK de Raspberry Pi Pico y crea, compila y flashea proyectos. Basada en picodev de UNIT Electronics."
tecnologias: ["Python", "CLI", "RP2040"]
categoria: "Herramientas"
github: https://github.com/obviousfancy/picosdk
demo: https://pypi.org/project/picokit/
estado: Completado
rol: "colaborador"
orden: 18
---

## Qué es

Una herramienta de línea de comandos para desarrollar en **Raspberry Pi Pico**: instala el SDK y el compilador, crea proyectos, compila y graba. Está publicada en PyPI.

Es un *fork* de `picodev`; la base original es de sus autores.

## Qué aporté

- Renombré y preparé el paquete como `picokit` para publicarlo de forma independiente.
- **Plantillas por periférico**: `--peripherals i2c,adc,pio` agrega librerías de CMake, `#include` y código de inicialización comentado.
- **Asistente interactivo** para elegir tarjeta y periféricos.
- Soporte de pantalla OLED SSD1306 en las plantillas.
- Ninja como herramienta administrada en todos los sistemas, para no depender de que `make` esté instalado.

## Uso

```bash
pip install picokit
picokit install                 # Pico SDK y ARM GCC
picokit new blink --peripherals gpio,i2c
cd blink
picokit build
picokit flash
```

Soporta Linux (x64 y arm64), macOS y Windows, y verifica las descargas con SHA-256.
