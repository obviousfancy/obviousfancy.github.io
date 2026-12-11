---
titulo: "DevLab_TrafficLights"
descripcion: "Librería para el módulo de semáforo DevLab."
tecnologias: ["C++", "Arduino"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_trafficlight_library
estado: Completado
rol: "autor"
orden: 35
---

## Qué es

Librería para un **módulo semáforo** (rojo, amarillo y verde) controlado por I2C.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- Las tres luces a la vez con una máscara, o una por una.
- Lectura del estado real de las salidas desde el módulo.
- Dirección configurable y guardada en flash, para usar varios en un bus.
- Ejemplos de secuencias sin bloqueo y de varios semáforos coordinados.

## Arquitectura

```text
tu sketch
   │
DevLab_TrafficLights            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
módulo semáforo UE0183
```


## Uso

```cpp
#include <DevLab_TrafficLights.h>

DevLab_TrafficLights lights(Wire, DevLab_TrafficLights::DEFAULT_ADDRESS, 100000);

void setup() {
  lights.beginRecovered(6, 7);
}

void loop() {
  lights.red();    delay(1000);
  lights.yellow(); delay(1000);
  lights.green();  delay(1000);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_TrafficLights`**. Publicada en el Arduino Library Manager (v1.0.0 a diciembre de 2026).
