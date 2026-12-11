---
titulo: "DevLab_GT365xx"
descripcion: "Librería para los sensores de luz GT365xx."
tecnologias: ["C++", "Arduino", "Sensor"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_gt365xx_library
estado: Completado
rol: "autor"
orden: 26
---

## Qué es

Librería para un **sensor de luz** (fotorresistencia GT36537) montado en un módulo con un microcontrolador PY32F003 que se lee por I2C.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- Lectura de 12 bits, directa o invertida, también en porcentaje.
- Promediado configurable: 1, 4, 8, 16 o 24 muestras.
- `locate()` encuentra el sensor aunque no se conozca su dirección.
- Varios sensores en el mismo bus, cada uno con su dirección.
- Control del LED indicador y la duración de su pulso.

## Arquitectura

```text
tu sketch
   │
DevLab_GT365xx            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
nodo PY32F003 + fotorresistencia GT36537
```


## Uso

```cpp
#include <DevLab_GT365xx.h>

DevLab_GT365xx sensor(Wire);   // dirección de fábrica 0x26

void setup() {
  Serial.begin(115200);
  sensor.beginRecovered(6, 7);
  sensor.locate();
}

void loop() {
  uint16_t raw;
  if (sensor.readRaw(raw)) Serial.println(raw);
  delay(100);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_GT365xx`**. Publicada en el Arduino Library Manager (v1.1.1 a diciembre de 2026).
