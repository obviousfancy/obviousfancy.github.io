---
titulo: "DevLab_Interface"
descripcion: "Abstracción de bus en C++ sin costo en tiempo de ejecución (CRTP) para drivers de sensores."
tecnologias: ["C++", "I2C", "CRTP"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_interface_library
estado: Completado
rol: "autor"
orden: 22
---

## El problema

Cada driver de sensor volvía a implementar lo mismo: leer y escribir registros por I2C, manejar el orden de bytes y las rarezas de cada chip. Y si el sensor también hablaba SPI, había que escribirlo dos veces.

## Qué desarrollé

La librería completa. Define **un contrato de bus** y cualquier transporte lo cumple implementando solo dos funciones: `writeBytes()` y `readBytes()`. Todo lo demás se obtiene gratis.

```text
        driver de sensor (se escribe una sola vez)
                          │
                 DevLab_BusIO<Derived>
        registros 8/16/32 bits · campos de bits
              │                          │
   DevLab_I2C_Interface            otro transporte
   (e I2C de 10 bits)           (implementa 2 funciones)
```

## Por qué CRTP

En lugar de funciones virtuales, la clase concreta se pasa como parámetro de plantilla. La llamada se resuelve **al compilar**: sin tabla virtual y sin costo en tiempo de ejecución.

```cpp
template <typename Derived>
class DevLab_BusIO {
public:
    bool readBytes(uint8_t reg, uint8_t *data, size_t len) {
        return static_cast<Derived*>(this)->readBytes(reg, data, len);
    }

    bool readRegister16(uint8_t reg, uint16_t &value) {
        uint8_t buf[2];
        if (!readBytes(reg, buf, 2)) return false;
        value = (uint16_t)buf[0] | ((uint16_t)buf[1] << 8);
        return true;
    }
};
```

## Características

- Manejo de **bytes de relleno** por dispositivo (el Bosch BMI323 los necesita), declarado una sola vez.
- Transferencias crudas (`writeRaw`, `readRaw`) para sensores que usan comandos en vez de registros.
- `DevLab_I2C_Orchestrator` para módulos DevLab, con **recuperación del bus** cuando un esclavo lo deja trabado, y reintentos.
- Pines SDA/SCL configurables en ESP32 y RP2040, y soporte para STM32duino.

## Ejemplo

```cpp
#include <DevLab_I2C_Interface.h>

// Wire, dirección, frecuencia, bytes de relleno
DevLab_I2C_Interface bus(Wire, 0x69, 400000, 0);

void setup() {
  Serial.begin(115200);
  bus.begin(24, 25);

  uint8_t whoAmI;
  if (bus.getWhoAmI(0x00, whoAmI)) Serial.println(whoAmI, HEX);
}
```

## Impacto

Muchas de las demás librerías DevLab de esta lista están construidas sobre ella.
## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_Interface`**. Publicada en el Arduino Library Manager (v1.3.4 a diciembre de 2026).
