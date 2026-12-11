---
titulo: "DevLab_AnalogInterface"
descripcion: "Librería para la interfaz analógica DevLab."
tecnologias: ["C++", "Arduino"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_analog_interface_library
estado: Completado
rol: "autor"
orden: 36
---

## Qué es

Librería para el módulo **UE0177**, que permite conectar *cualquier sensor analógico* a un bus I2C: lee la señal con un ADC de 12 bits y la reporta por I2C.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- Lectura en cuentas, milivolts, volts o porcentaje.
- Umbral por software con **histéresis**, antirrebote y eventos de flanco.
- Una línea GPIO configurable como entrada, salida, o salida que sigue al umbral.
- Recuperación del bus I2C y cambio de dirección.
- Ejemplos para varios sensores de la serie KY.

## Arquitectura

```text
tu sketch
   │
DevLab_AnalogInterface            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
módulo UE0177 (analógico/digital a I2C)
```

## Camino de la señal

```text
sensor ──► SIGIN ──┬──► comparador (potenciómetro) ──► salida digital
                   └──► buffer ──► ADC 12 bits ──► I2C
```

## Uso

```cpp
#include <DevLab_AnalogInterface.h>

DevLab_AnalogInterface analog(Wire, DevLab_AnalogInterface::DEFAULT_ADDRESS, 100000UL);

void setup() {
  Serial.begin(115200);
  analog.beginRecovered(6, 7, DevLab_AnalogGpioMode::FollowThreshold);
  analog.setSupplyMillivolts(3300);
}

void loop() {
  uint16_t mv;
  if (analog.readMillivolts(mv)) Serial.println(mv);
  delay(100);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_AnalogInterface`**. Publicada en el Arduino Library Manager (v1.0.1 a diciembre de 2026).
