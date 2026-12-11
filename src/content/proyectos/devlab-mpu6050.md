---
titulo: "DevLab_MPU6050"
descripcion: "Librería para la IMU de 6 ejes MPU6050 por I2C."
tecnologias: ["C++", "I2C", "IMU"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_mpu6050_library
estado: Completado
rol: "autor principal"
orden: 25
---

## Qué es

Driver para el **MPU6050**, una de las unidades inerciales de 6 ejes más usadas, construido sobre `DevLab_Interface`.

## Mi parte

Autor principal. Reorganicé las funciones de configuración, integré la librería con `DevLab_Interface`, agregué nuevos ajustes y ejemplos.

## Funciones principales

| Método | Para qué |
| :--- | :--- |
| `readData()` | Aceleración, giro y temperatura |
| `setAccelScale()` / `setGyroScale()` | Rango de medición |
| `setDLPF()` | Filtro paso bajas digital |
| `sampleRateDiv()` | Frecuencia de muestreo |
| `enableInterrupt()` / `interruptStatus()` | Interrupciones |

## Uso

```cpp
#include <DevLab_MPU6050.h>

DevLab_MPU6050 imu(Wire, 0x68);
DevLab_MPU6050::SensorData data;

void setup() {
  Serial.begin(115200);
  imu.begin(12, 22, 400000);
}

void loop() {
  if (imu.readData(data)) Serial.println(data.accX);
}
```
## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_MPU6050`**. Publicada en el Arduino Library Manager (v2.1.1 a diciembre de 2026).
