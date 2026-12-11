---
titulo: "Benchmarks de audio Q15 vs. f32"
descripcion: "Tesis de licenciatura: comparación de algoritmos de audio en punto fijo y flotante sobre un STM32F411."
tecnologias: ["C", "STM32F4", "CMSIS-DSP"]
categoria: "Audio y DSP"
github: https://github.com/obviousfancy/STM32F411Tesis
rol: "autor"
orden: 16
---

## Qué es

El firmware de mi tesis: **desarrollo de una plataforma embebida en microcontrolador para procesamiento de señales digitales acústicas basado en DSP**. La pregunta central es cuánto cuesta cada operación de audio en un Cortex-M4, y qué se gana o se pierde entre punto flotante (`f32`) y punto fijo (`q15`).

## Qué desarrollé

- Un **banco de pruebas** que mide cada algoritmo en ciclos de CPU con el contador `DWT->CYCCNT`.
- Señales generadas dentro del microcontrolador (acumulador de fase y ruido blanco LFSR), para que la medición no dependa de una entrada externa.
- Un pin de disparo para verificar tiempos con osciloscopio.
- Un **firmware de demostración** que reproduce las señales por I2S con DMA circular hacia un DAC PCM5102A, controlado por comandos UART.

## Condiciones de medición

| Parámetro | Valor |
| :--- | :--- |
| Microcontrolador | STM32F411 a 100 MHz |
| Frecuencia de muestreo | 44.1 kHz |
| Tamaño de bloque | 256 muestras |
| Iteraciones por prueba | 100 (mínimo, máximo y promedio) |
| Librería DSP | CMSIS-DSP |

## Pruebas

| ID | Algoritmo | Variantes |
| :--- | :--- | :--- |
| BM01–BM03 | Diente de sierra, cuadrada, triangular | f32 |
| BM04 | Senoidal con `sinf()` | f32 |
| BM05–BM07 | FFT de 64, 128 y 256 puntos | f32 y q15 |
| BM08 | Filtro FIR de 32 coeficientes | f32 y q15 |
| BM09 | Filtro IIR biquad de 4 etapas | f32 y q15 |
| BM10 | Cálculo de RMS | f32 |

## Cómo se mide

```c
#define BM_CYCLE_START()    uint32_t _bm_t0 = DWT->CYCCNT
#define BM_CYCLE_STOP()     (DWT->CYCCNT - _bm_t0)

/* Presupuesto de un bloque: ciclos disponibles antes de que llegue el siguiente */
#define BM_BUDGET_CYCLES    580352UL
```

Un algoritmo es viable en tiempo real si su promedio de ciclos cabe en ese presupuesto.

## Demostración por UART

```text
demo bm01     diente de sierra, 441 Hz
demo bm04     senoidal, 441 Hz
demo bm08     ruido filtrado con FIR, fc = 4 kHz
demo bm09     ruido filtrado con IIR, fc = 4 kHz
demo noise    el mismo ruido sin filtrar, para comparar de oído
```
