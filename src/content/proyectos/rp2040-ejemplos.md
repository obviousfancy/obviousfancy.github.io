---
titulo: "Ejemplos para Raspberry Pi Pico"
descripcion: "Proyectos de ejemplo con el Pico SDK y guía de instalación en Ubuntu."
tecnologias: ["C", "Pico SDK", "RP2040"]
categoria: "Firmware y ejemplos"
github: https://github.com/obviousfancy/RP2040_ExampleProjects
rol: "autor"
orden: 42
---

## Qué es

Una serie de prácticas progresivas en **C con el Pico SDK**, desde parpadear un LED hasta usar los dos núcleos y PIO. Incluye una guía de instalación del SDK en Ubuntu, escrita a partir de configurarlo yo mismo.

## Recorrido

| Práctica | Tema |
| :--- | :--- |
| 00–02 | Blink, entrada/salida estándar, GPIO |
| 03–06 | Interrupciones, ADC, PWM, temporizadores |
| 07–09 | UART, I2C, SPI |
| 10–11 | Multinúcleo y PIO |
| 12–14 | Pantalla OLED y sensor BMI270 por SPI |
| 15–16 | NeoPixel con PIO y ADC con PWM |

También hay un blink en ensamblador.

## Ejemplo: texto en una OLED

```c
i2c_init(i2c1, 400 * 1000);
gpio_set_function(2, GPIO_FUNC_I2C);   // SDA
gpio_set_function(3, GPIO_FUNC_I2C);   // SCL

ssd1306_t oled;
ssd1306_init(&oled, 128, 64, 0x3C, i2c1);
ssd1306_clear(&oled);
ssd1306_draw_string(&oled, 0, 0, 1, "Hello, picokit!");
ssd1306_show(&oled);
```
