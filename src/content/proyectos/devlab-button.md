---
titulo: "DevLab_Button"
descripcion: "Librería para el módulo de botón DevLab."
tecnologias: ["C++", "Arduino"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_button_library
estado: Completado
rol: "autor"
orden: 32
---

## Qué es

Librería para un **botón que se lee por I2C**, con un LED controlable en el mismo módulo.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- Estado del botón ya sin rebotes (el firmware muestrea cada 5 ms).
- Detección de flancos: `wasPressed()` y `wasReleased()`.
- LED: encender, apagar y pulso temporizado.
- Búsqueda y reasignación de dirección I2C.

## Arquitectura

```text
tu sketch
   │
DevLab_Button            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
módulo de botón I2C
```


## Uso

```cpp
#include <DevLab_Button.h>

DevLab_Button button(Wire, DevLab_Button::DEFAULT_ADDRESS, 400000);

void setup() {
  Serial.begin(115200);
  button.beginRecovered(6, 7);
}

void loop() {
  if (button.update()) {
    if (button.wasPressed())  Serial.println("Presionado");
    if (button.wasReleased()) Serial.println("Liberado");
  }
  delay(10);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_Button`**. Publicada en el Arduino Library Manager (v1.1.2 a diciembre de 2026).
