---
titulo: "DevLab_AudioInput"
descripcion: "Librería Arduino para capturar audio de micrófonos I2S y PDM en ESP32, RP2040 y RP2350."
tecnologias: ["C++", "I2S", "PDM", "ESP32", "RP2350"]
categoria: "Audio y DSP"
github: https://github.com/UNIT-Electronics-MX/unit_devlab_audioinput_library
estado: Completado
rol: "autor principal · UNIT Electronics"
orden: 14
---

## Qué es

Una librería para **capturar audio** de micrófonos I2S y PDM en ESP32, RP2040 y RP2350, con la misma función `read()` para ambos: siempre entrega muestras PCM de 16 bits.

```text
micrófono I2S (32 bits) ──► desplazamiento a PCM16 ──┐
                                                     ├──► read() ──► ganancia ──► tu código
micrófono PDM ──► conversión PDM → PCM (HW o PIO) ──┘
```

## Mi parte

Soy el autor principal: creé la librería, la interfaz común para I2S y PDM, los ejemplos y la herramienta para escuchar el audio en la computadora. Otros colaboradores de UNIT agregaron soporte para versiones nuevas de ESP-IDF y muestreo PDM hasta 48 kHz en RP.

## Uso

```cpp
#include <DevLab_AudioInput.h>

DevLab_AudioInput mic;
int16_t audio[512];

void setup() {
  mic.beginPDM(GPIO_NUM_2, GPIO_NUM_3, 48000, I2S_PDM_SLOT_LEFT);
}

void loop() {
  size_t samples = mic.read(audio, 512);
  // procesar audio[0 .. samples - 1]
}
```

## Escuchar el micrófono en la PC

El ejemplo `ComputerAudio` envía el audio por serie en tramas con *checksum*, y un script de Python lo reproduce, descarta tramas dañadas y se resincroniza.

```bash
python3 pc_audio.py /dev/ttyACM0 --meter
```

## Probado en

| Tarjeta | Entrada |
| :--- | :--- |
| ESP32-S3 | I2S y PDM |
| UNIT Pulsar RP2350A | PDM (micrófono ICS-41350), 16 a 48 kHz |

En RP2040 y en I2S sobre RP solo se ha verificado que compile.
## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `DevLab_AudioInput`**. Publicada en el Arduino Library Manager (v0.3.10 a diciembre de 2026).
