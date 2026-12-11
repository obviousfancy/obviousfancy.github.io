---
titulo: "DevLab_BMI323"
descripcion: "Librería para la IMU de 6 ejes Bosch BMI323 por I2C."
tecnologias: ["C++", "I2C", "IMU"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_library_devlab_bmi323
estado: Completado
rol: "autor principal"
orden: 24
---

## Qué es

Driver para el **Bosch BMI323**, una unidad inercial de 6 ejes (acelerómetro, giroscopio y temperatura), por I2C y SPI.

## Mi parte

Autor principal. Entre otras cosas desarrollé:

- El soporte por **SPI**.
- Las funciones de configuración de acelerómetro y giroscopio.
- El manejo de **interrupciones**: mapeo de fuentes a los pines INT1 e INT2.
- La lectura de registros usando `union` para los datos.
- Los ejemplos y la documentación.

## Funciones principales

| Método | Para qué |
| :--- | :--- |
| `begin()` | Inicializa el bus y el sensor |
| `configureAccGyr()` | Rango y frecuencia de muestreo |
| `readData()` | Aceleración, giro y temperatura |
| `configINT()` / `setINTMap1()` | Configura las interrupciones |
| `configAnyMotion()` | Detección de movimiento |
| `softReset()` | Reinicia el sensor |

## Uso

```cpp
#include <DevLab_BMI323.h>

DevLab_BMI323 imu(Wire, 0x69);
BMI323_SensorData data;

void setup() {
  Serial.begin(115200);
  imu.begin(1, 6, 400000);   // SDA, SCL, frecuencia
}

void loop() {
  if (imu.readData(data)) Serial.println(data.accX);
}
```
## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_BMI323`**. Publicada en el Arduino Library Manager (v1.0.3 a diciembre de 2026).
