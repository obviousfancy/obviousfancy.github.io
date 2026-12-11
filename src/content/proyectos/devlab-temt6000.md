---
titulo: "DevLab_TEMT6000"
descripcion: "Librería para el sensor de luz ambiental TEMT6000."
tecnologias: ["C++", "Arduino", "Sensor"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_temt6000_library
estado: Completado
rol: "autor principal"
orden: 27
---

## Qué es

Librería para el módulo de **luz ambiental TEMT6000**, que se lee por I2C con el protocolo DevLab (DDP).

## Mi parte

Reestructuré los ejemplos para la versión 2.0, agregué soporte para tarjetas STM32 y escribí documentación. Es un trabajo compartido con otros colaboradores de UNIT.

## Qué permite

- Lectura de luz de 12 bits (0–4095).
- Promedio móvil en el propio módulo: 1, 4, 8, 16 o 24 muestras.
- Cambiar la dirección I2C.
- Ejemplos con gráfica en OLED y en una página web.

## Uso

```cpp
#include <DevLabDDP.h>
#include <DevLab_I2C_Orchestrator.h>

DevLab_I2C_Orchestrator bus(Wire, 400000);
DevLabDDP::Master master(bus, DevLabDDP::DEVICE_TEMT6000);

void setup() {
  bus.beginRecovered(6, 7, 20000, false);

  DevLabDDP::DeviceInfo info;
  bool ok = master.matchesExpectedDevice(0x20, &info);
}
```
## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_TEMT6000`**. Publicada en el Arduino Library Manager (v2.0.6 a diciembre de 2026).
