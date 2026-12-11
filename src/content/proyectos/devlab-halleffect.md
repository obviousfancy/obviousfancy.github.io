---
titulo: "DevLab_HallEffect"
descripcion: "Librería para sensores de efecto Hall de la serie 50xx."
tecnologias: ["C++", "Arduino", "Sensor"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_halleffect_50xx_library
estado: Completado
rol: "autor"
orden: 28
---

## Qué es

Librería para un **sensor magnético** de efecto Hall que se lee por I2C.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- `readDetected()` indica si hay un imán presente.
- Verifica el ID del módulo antes de enviar comandos.
- Búsqueda y reasignación de dirección I2C.
- Ejemplos para los sensores 5013, 5032 y 5055.

## Arquitectura

```text
tu sketch
   │
DevLab_HallEffect            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
módulo de efecto Hall
```


## Uso

```cpp
#include <DevLab_HallEffect.h>

DevLab_HallEffect hall(Wire, DevLab_HallEffect::DEFAULT_ADDRESS, 400000);

void setup() {
  Serial.begin(115200);
  hall.beginRecovered(6, 7);
}

void loop() {
  bool detected;
  if (hall.readDetected(detected)) {
    Serial.println(detected ? "Iman detectado" : "Sin iman");
  }
  delay(100);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_HallEffect`**. Publicada en el Arduino Library Manager (v1.0.2 a diciembre de 2026).
