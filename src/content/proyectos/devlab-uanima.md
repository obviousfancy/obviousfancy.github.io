---
titulo: "DevLab_UANIMA"
descripcion: "Efectos y animaciones para tiras y matrices de LEDs NeoPixel."
tecnologias: ["C++", "Arduino", "NeoPixel"]
categoria: "Librerías en UNIT Electronics"
github: https://github.com/UNIT-Electronics-MX/unit_uanima_library
estado: Completado
rol: "co-autor"
orden: 37
---

## Qué es

**UANIMA**: efectos y animaciones listos para tiras y matrices de LEDs direccionables (NeoPixel), sobre Adafruit NeoPixel.

## Mi parte

La creé junto con Cesar Bautista. Escribí el código de las animaciones, los ejemplos y la documentación.

## Efectos

Cada efecto tiene una versión **bloqueante** y otra **no bloqueante** basada en `millis()`.

| Efecto | Qué hace |
| :--- | :--- |
| `colorWipe` | Llena la tira pixel por pixel |
| `rainbowCycle` | Arcoíris en movimiento |
| `meteor` | Punta brillante con estela |
| `fire` | Simulación de fuego |
| `breathe` | Pulso de brillo senoidal |
| `scanner` | Barrido de ida y vuelta |
| `quetzalcoatlEffect` | Serpiente de colores de inspiración azteca |
| `mexicanFlag` | La bandera de México ondeando en una matriz |

## Matrices 2D

Se direcciona por coordenadas sin importar cómo esté cableado el panel (por filas o columnas, progresivo o en zigzag).

```cpp
unStrip.setMatrixSize(16, 8, DevLab_UANIMA::MATRIX_COLUMN_MAJOR_PROGRESSIVE);
unStrip.setPixelColorXY(0, 0, unStrip.Color(255, 0, 0));
```

## Sin bloquear el programa

```cpp
unStrip.startMeteor(unStrip.Color(0, 128, 255), 20);

void loop() {
  unStrip.update();   // avanza un cuadro y regresa
}
```
## Instalación

En el IDE de Arduino: **Gestor de librerías → buscar `UANIMA`**. Publicada en el Arduino Library Manager (v2.0.1 a diciembre de 2026).
