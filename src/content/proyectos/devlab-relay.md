---
titulo: "DevLab_Relay"
descripcion: "Librería para el módulo de relevador DevLab."
tecnologias: ["C++", "Arduino"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_relay_library
estado: Completado
rol: "autor"
orden: 34
---

## Qué es

Librería para los **módulos relevadores** I2C. Reconoce el modelo por su ID, así que el mismo código sirve para ambos.

## Qué desarrollé

La librería de Arduino completa, con sus ejemplos y documentación.

- `on()`, `off()`, `toggle()` y `set()`, devolviendo el estado resultante.
- Consulta del estado en cualquier momento.
- Cambio de dirección, reinicio y restauración de fábrica.
- Ejemplos con consola serie, modo automático y UART.

## Arquitectura

```text
tu sketch
   │
DevLab_Relay            ← esta librería
   │
DevLabDDP  +  DevLab_I2C_Orchestrator     (protocolo y bus compartidos)
   │  I2C
módulo relevador I2C o UE0161
```

## Módulos soportados

| Módulo | ID | Dirección de fábrica |
| :--- | :--- | :--- |
| Relevador I2C | `0x0108` | `0x28` |
| UE0161 | `0x011B` | `0x3B` |

## Uso

```cpp
#include <DevLab_Relay.h>

DevLab_Relay relay;

void setup() {
  Serial.begin(115200);
  relay.beginRecovered(6, 7);
}

void loop() {
  bool state;
  if (relay.toggle(&state)) Serial.println(state ? "ON" : "OFF");
  delay(2000);
}
```

Compatible con ESP32, RP2040/RP2350 y más tarjetas Arduino.

## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_Relay`**. Publicada en el Arduino Library Manager (v1.1.1 a diciembre de 2026).
