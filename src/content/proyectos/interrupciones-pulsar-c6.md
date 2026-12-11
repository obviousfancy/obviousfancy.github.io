---
titulo: "Interrupciones en PULSAR ESP32-C6"
descripcion: "Ejemplos de interrupciones externas por flanco de subida, bajada y ambos."
tecnologias: ["Arduino", "ESP32-C6"]
categoria: "Firmware y ejemplos"
github: https://github.com/obviousfancy/interrupts_pulsar_c6
estado: Completado
rol: "autor"
orden: 43
---

## Qué es

Ejemplos de **interrupciones externas** para la tarjeta PULSAR ESP32-C6 de UNIT Electronics, con las particularidades de esa placa documentadas.

## Los tres ejemplos

| Ejemplo | Se dispara |
| :--- | :--- |
| `interrupt_rising` | Al pasar de bajo a alto |
| `interrupt_falling` | Al pasar de alto a bajo |
| `interrupt_change` | En ambos flancos |

## Conexión

```text
D7 ──── botón ──── GND        (INPUT_PULLUP: presionar = flanco de bajada)
GPIO6 ── LED integrado
```

## La interrupción

```cpp
volatile bool interrupcionOcurrida = false;

// IRAM_ATTR: la rutina vive en RAM interna
void IRAM_ATTR manejadorFalling() {
  interrupcionOcurrida = true;
}

void setup() {
  pinMode(7, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(7), manejadorFalling, FALLING);
}
```

La rutina solo levanta una bandera; el trabajo se hace en `loop()`.

## Un detalle que causa fallos

El LED integrado **no** está en el pin 13 como en un Arduino Nano. Hay que usar `LED_BUILTIN` (GPIO 6); usar el 13 hace que la tarjeta falle.
