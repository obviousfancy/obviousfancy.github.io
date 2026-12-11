---
titulo: "Electrónica para dron"
descripcion: "Diseño en KiCad de la tarjeta de un dron."
tecnologias: ["KiCad", "PCB"]
categoria: "Hardware"
github: https://github.com/obviousfancy/stm32_drone
estado: En desarrollo
rol: "autor"
orden: 41
---

## Qué es

El diseño de una controladora para dron basada en **STM32F103R8T6**, con una unidad de medición inercial MPU-6050.

> **Estado:** en desarrollo. El trabajo está en el esquemático; el ruteo de la PCB apenas comienza.

## Bloques del diseño

```text
XT-60 (batería) ──► alimentación ──► STM32F103R8T6 ──► 4 salidas de motor
                                          │
                          USB-C · SWD ────┼──── I2C ──► MPU-6050
```

## Microcontrolador

![Esquemático del microcontrolador](/img/proyectos/stm32-drone/esquematico-mcu.png)

*STM32 con cristales, desacoplo, USB-C protegido, SWD y conectores de motores.*

## Sensor inercial

![Esquemático del MPU-6050](/img/proyectos/stm32-drone/esquematico-imu.png)

*MPU-6050 por I2C con sus resistencias de pull-up y capacitores de regulación.*
