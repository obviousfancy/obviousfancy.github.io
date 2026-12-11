---
titulo: "DevLab_LM35"
descripcion: "Librería para el sensor de temperatura LM35."
tecnologias: ["C++", "Arduino", "Sensor"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_lm35_library
estado: Completado
rol: "autor"
orden: 29
---

## Qué es

Librería para un **sensor de temperatura LM35** convertido en módulo I2C.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- Temperatura en grados o en centésimas de grado.
- Lectura en milivolts y valor crudo del ADC para calibrar.
- Búsqueda y reasignación de dirección I2C (por defecto `0x32`).

## Arquitectura

```text
tu sketch
   │
DevLab_LM35            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
módulo con sensor LM35
```


## Uso

```cpp
#include <DevLab_LM35.h>

DevLab_LM35 lm35(Wire, DevLab_LM35::DEFAULT_ADDRESS, 400000);

void setup() {
  Serial.begin(115200);
  lm35.beginRecovered(6, 7);
}

void loop() {
  float celsius;
  if (lm35.readCelsius(celsius)) Serial.println(celsius, 2);
  delay(1000);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_LM35`**. Publicada en el Arduino Library Manager (v1.0.1 a diciembre de 2026).
