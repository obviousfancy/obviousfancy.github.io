---
titulo: "STM32F103 Pulsar USB"
descripcion: "Tarjeta con STM32F103C8T6 y USB-C nativo. Ruteada y sin errores de DRC; aún sin probar en hardware."
tecnologias: ["KiCad", "STM32F1", "PCB"]
categoria: "Hardware"
github: https://github.com/obviousfancy/stm32f103Pulsar
estado: En desarrollo
rol: "autor"
orden: 38
---

![Render 3D de la tarjeta](/img/proyectos/stm32f103-pulsar/pcb-3d.png)

*Render 3D de la versión 0.2.*

> **Estado:** ruteada y sin errores de DRC. Todavía no se ha fabricado un prototipo, así que nada está probado en hardware.

## Qué es

Una tarjeta de desarrollo con **STM32F103C8T6** y USB-C nativo en formato Pulsar (17.78 × 43.18 mm). El formato Pulsar es de UNIT Electronics; este diseño es mío y está publicado como hardware abierto (CERN-OHL-S v2).

## Qué desarrollé

- Esquemático y PCB de **4 capas** en KiCad.
- USB-C directo al USB del microcontrolador, con protección ESD (USBLC6).
- Regulador de 3.3 V, cristales de 8 MHz y 32.768 kHz, conector QWIIC, SWD y botones.
- Cálculos y análisis térmico, y simulación de integridad de señal del USB.
- Archivos de fabricación para JLCPCB, incluido un panel.

## Esquemático

![Esquemático completo por bloques](/img/proyectos/stm32f103-pulsar/esquematico.png)

## Análisis

![Simulación del diagrama de ojo del USB](/img/proyectos/stm32f103-pulsar/usb-ojo.png)

*Simulación del diagrama de ojo a 12 Mbps: debe quedar abierto entre las líneas rojas.*

![Mapa térmico simulado](/img/proyectos/stm32f103-pulsar/mapa-termico.png)

*Mapa térmico calculado con VIN = 5 V y 0.3 A.*

## Límites del diseño

| Parámetro | Valor |
| :--- | :--- |
| VIN | 4.15 V a 6.0 V |
| Corriente en 3V3 | hasta 0.3 A |
| ERC | 0 errores, 0 avisos |
| DRC | 0 errores, 0 sin conectar |
