---
titulo: "Generador de librerías DevLab"
descripcion: "Genera librerías Arduino para módulos DevLab a partir de un archivo JSON."
tecnologias: ["Python", "Arduino"]
categoria: "Herramientas"
github: https://github.com/obviousfancy/library_generator
rol: "autor"
orden: 19
---

## El problema

Cada módulo I2C de DevLab necesita su librería de Arduino, y todas comparten la misma base: iniciar el bus, verificar el ID del dispositivo, cambiar la dirección, ejemplos, README. Escribirlo a mano cada vez es lento y se desalinea.

## Qué desarrollé

Un generador en **Python** (sin dependencias) que, a partir de un cuestionario o un JSON, crea la librería completa siguiendo un estándar escrito.

```bash
./devlab_gen.py --output ../../libraries/atom                      # responde preguntas
./devlab_gen.py --config examples/gt365xx.json --output /tmp/out   # desde un JSON
```

```text
devlab_atom.json ──► devlab_gen.py ──► src/ + examples/ + README + library.properties
```

## Funciones que puede generar

| Opción | Métodos | Comandos DDP |
| :--- | :--- | :--- |
| Canales ADC | `read<N>Raw`, `read<N>Percentage` | `0x60`, `0x61` |
| Promediado | `setAveraging`, `readAveraging` | `0x62`, `0x63` |
| Entradas GPIO | `read<N>` | `0x40`, `0x41` |
| LED | `ledOn`, `ledOff`, `ledPulse` | `0xA0`–`0xA2` |
| Relevador | `relayOn`, `relayOff`, `relayToggle` | `0xA0`–`0xA2` |

También genera un encabezado que elige los pines según la tarjeta seleccionada, e incluye pruebas que compilan los ejemplos generados con `arduino-cli`.
