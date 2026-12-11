---
titulo: "DevLab_DPad"
descripcion: "Librería para el módulo de cruceta (D-Pad) DevLab."
tecnologias: ["C++", "Arduino"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_dpad_library
estado: Completado
rol: "autor"
orden: 33
---

## Qué es

Librería para una **cruceta de cuatro botones** que usa solo dos cables.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- Los cuatro botones se leen de una vez como máscara de bits.
- Detección de presionado y liberado por botón.
- Búsqueda y reasignación de dirección I2C (por defecto `0x27`).
- Recuperación del bus.

## Arquitectura

```text
tu sketch
   │
DevLab_DPad            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
módulo D-Pad (4 botones)
```

## Detección de flancos

Se compara la lectura actual con la anterior usando operaciones de bits:

```cpp
bool wasPressed(uint8_t mask)  const { return ((_state & ~_previous) & mask) != 0U; }
bool wasReleased(uint8_t mask) const { return ((_previous & ~_state) & mask) != 0U; }
```

## Uso

```cpp
#include <DevLab_DPad.h>

DevLab_DPad dpad(Wire, DevLab_DPad::DEFAULT_ADDRESS, 400000);

void setup() {
  Serial.begin(115200);
  dpad.beginRecovered(6, 7);
}

void loop() {
  if (dpad.update()) {
    if (dpad.wasPressed(DevLab_DPad::S1)) Serial.println("S1");
  }
  delay(10);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_DPad`**. Publicada en el Arduino Library Manager (v1.0.1 a diciembre de 2026).
