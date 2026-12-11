---
titulo: "DevLab_PhotoInterrupter"
descripcion: "Librería para módulos fotointerruptores."
tecnologias: ["C++", "Arduino", "Sensor"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_photointerrupter_library
estado: Completado
rol: "autor"
orden: 30
---

## Qué es

Librería para un **fotointerruptor de ranura** (2 mm): detecta cuando algo corta el haz, útil para contar vueltas o piezas.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- Lectura digital (bloqueado o libre) con histéresis y antirrebote.
- Lectura analógica en crudo o porcentaje.
- **Contador de pulsos** en el propio módulo.
- Búsqueda y reasignación de dirección I2C.

## Arquitectura

```text
tu sketch
   │
DevLab_PhotoInterrupter            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
PY32F003 + fotointerruptor de ranura
```


## Uso

```cpp
#include <DevLab_PhotoInterrupter.h>

DevLab_PhotoInterrupter itr(Wire, DevLab_PhotoInterrupter::DEFAULT_ADDRESS, 400000);

void setup() {
  Serial.begin(115200);
  itr.beginRecovered(SDA, SCL);
}

void loop() {
  bool blocked;
  if (itr.readBlocked(blocked)) Serial.println(blocked ? "bloqueado" : "libre");
  delay(50);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_PhotoInterrupter`**. Publicada en el Arduino Library Manager (v1.0.1 a diciembre de 2026).
