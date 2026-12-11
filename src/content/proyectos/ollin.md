---
titulo: "ollin"
descripcion: "Librería de DSP de audio en C: osciladores, envolvente ADSR, filtros biquad y conversión de notas."
tecnologias: ["C", "DSP", "Cortex-M7"]
categoria: "Audio y DSP"
github: https://github.com/obviousfancy/ollin
rol: "autor"
orden: 15
---

## Qué es

Una librería de síntesis y procesamiento de audio en **C**, pensada para un STM32H753 (Cortex-M7 con FPU). Son los bloques básicos de un sintetizador.

```text
nota MIDI ──► oscilador ──► filtro biquad ──► envolvente ADSR ──► DAC
                               ▲
                        suavizador de parámetros (perillas)
```

## Qué desarrollé

| Módulo | Qué hace |
| :--- | :--- |
| `wavegen` | Osciladores seno, cuadrada, triangular y sierra; mezcla de varios |
| `biquad` | Filtros paso bajas, altas, banda, notch, all-pass, peak y shelving, en cascada de hasta 8 etapas |
| `adsr` | Envolvente Attack–Decay–Sustain–Release |
| `smooth` | Suavizado de parámetros para evitar *zipper noise* |
| `note_freq` | Conversión entre nota MIDI, nombre y frecuencia |

## Decisiones de rendimiento

- **Tabla de seno** de 1024 puntos con interpolación, para no llamar `sinf()` por muestra.
- **PolyBLEP** en las ondas cuadrada y sierra, que reduce el aliasing sin FFT.
- Coeficientes e incrementos **precalculados**: en el camino de audio solo quedan sumas y multiplicaciones.
- El *release* de la envolvente parte del nivel actual y el retrigger no hace clic.

## El filtro, en tres líneas

Forma directa II transpuesta, con las fórmulas del *Audio EQ Cookbook* de Robert Bristow-Johnson:

```c
static inline float biquad_process_sample(biquad_t *bq, float x)
{
    float y = bq->b0 * x + bq->s1;
    bq->s1  = bq->b1 * x - bq->a1 * y + bq->s2;
    bq->s2  = bq->b2 * x - bq->a2 * y;
    return y;
}
```

## Uso

```c
adsr_t env;
adsr_init(&env, 44100.0f);
adsr_set_all(&env, 0.01f, 0.1f, 0.7f, 0.2f);  // A D S R

adsr_note_on(&env);
// ... generar muestras ...
adsr_note_off(&env);
```
