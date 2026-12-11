---
titulo: "DevLab_TCAN1051HVD"
descripcion: "Librería para el transceptor CAN TCAN1051HVD."
tecnologias: ["C++", "CAN", "Arduino"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_tcan1051hvd_library
estado: Completado
rol: "autor principal"
orden: 23
---

## Qué es

Librería para comunicar por **bus CAN** con un ESP32 usando el transceptor TCAN1051HVD de Texas Instruments y el controlador TWAI integrado.

```text
ESP32 (controlador TWAI) ──TXD/RXD──► TCAN1051HVD ──► CANH / CANL ──► bus
```

## Mi parte

Autor principal: escribí las funciones de la librería.

- Envío y recepción de tramas estándar y extendidas (29 bits).
- Modos normal, sin ACK y solo escucha.
- **Diagnóstico**: contadores de errores, arbitrajes perdidos y mensajes no leídos.
- **Recuperación de *bus-off***.

## Uso

```cpp
#include <DevLab_TCAN1051HVD.h>

DevLab_TCAN1051HVD can(GPIO_NUM_12, GPIO_NUM_22);   // TX, RX

void setup() {
  can.begin();                      // 500 kbit/s por defecto
}

void loop() {
  uint8_t data[1] = { 42 };
  can.send(0x123, data, 1);

  DevLab_TCAN1051HVD::TCAN1051_Frame frame;
  if (can.receive(frame, 100)) {
    // frame.id, frame.data, frame.length
  }
}
```
## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_TCAN1051HVD`**. Publicada en el Arduino Library Manager (v1.0.0 a diciembre de 2026).
