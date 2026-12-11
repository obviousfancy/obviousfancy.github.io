---
titulo: "DevLab_IR"
descripcion: "Librería para el módulo infrarrojo DevLab."
tecnologias: ["C++", "Arduino", "IR"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_ir_library
estado: Completado
rol: "autor"
orden: 31
---

## Qué es

Librería para un **receptor de control remoto** (infrarrojo, 38 kHz). El módulo decodifica el protocolo NEC y entrega el resultado por I2C.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- `poll()` devuelve dirección, comando, repetición y errores en una sola llamada.
- Funciones de bajo nivel para ver la portadora y la trama cruda.
- Búsqueda y reasignación de dirección I2C.

## Arquitectura

```text
tu sketch
   │
DevLab_IR            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
PY32F003 + receptor infrarrojo IRM-V838M3
```


## Uso

```cpp
#include <DevLab_IR.h>

DevLab_IR ir(Wire, DevLab_IR::DEFAULT_ADDRESS, 400000);

void setup() {
  Serial.begin(115200);
  ir.beginRecovered(SDA, SCL);
}

void loop() {
  DevLab_IR_Frame f;
  if (ir.poll(f) && f.newFrame && f.valid) {
    Serial.printf("addr=0x%02X cmd=0x%02X\n", f.address, f.command);
  }
  delay(20);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_IR`**. Publicada en el Arduino Library Manager (v1.0.3 a diciembre de 2026).
