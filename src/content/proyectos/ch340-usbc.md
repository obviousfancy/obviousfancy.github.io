---
titulo: "CH340 USB-C"
descripcion: "Diseño en KiCad de un convertidor USB-C a serial con CH340."
tecnologias: ["KiCad", "USB-C", "PCB"]
categoria: "Hardware"
github: https://github.com/obviousfancy/CH340_USBC
rol: "autor"
orden: 40
---

## Qué es

Un adaptador **USB-C a UART** para programar y depurar tarjetas, explorando los puentes de WCH (CH340E y CH343P), con conector QWIIC.

> **Estado:** en desarrollo. Los componentes están seleccionados y colocados en el esquemático; falta conectarlos y rutear la placa.

## Componentes elegidos

![Componentes en el esquemático](/img/proyectos/ch340-usbc/esquematico.png)

| Parte | Función |
| :--- | :--- |
| CH340E / CH343P | Puente USB a UART (dos opciones en evaluación) |
| USB-C | Conexión con la computadora |
| QWIIC | Salida hacia módulos |
| Diodo Schottky y LED | Protección e indicador |
