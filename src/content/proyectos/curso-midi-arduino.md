---
titulo: "Ejercicios de MIDI con Arduino"
descripcion: "Ejercicios del curso de Nerd Musician: botones, entradas analógicas y MIDI."
tecnologias: ["Arduino", "MIDI"]
categoria: "Aprendizaje y otros"
github: https://github.com/obviousfancy/ArduinoNerdMusicianCourse
rol: "autor"
orden: 48
---

## Qué es

Mis prácticas de un curso de **controladores MIDI con Arduino**, desde leer un botón hasta recibir mensajes MIDI.

## Progresión

| Prácticas | Tema |
| :--- | :--- |
| 01–04 | Botones y entradas analógicas |
| 05–07 | Enviar MIDI desde un potenciómetro |
| 08–15 | Arreglos y funciones para manejar muchos botones y perillas |
| 16–19 | Encoders, primero por sondeo y luego con interrupciones |
| 20 | Multiplexor CD4067 para ampliar entradas |
| 21–23 | Entrada MIDI controlando LEDs con PWM |

## Ejemplo: encoder con interrupciones

```cpp
attachInterrupt(0, encoder, CHANGE);
attachInterrupt(1, encoder, CHANGE);

void encoder() {
  aState = digitalRead(outputA);
  if (aState != aLastState) {
    // Si B es distinto de A, gira en sentido horario
    if (digitalRead(outputB) != aState) counter++;
    else counter--;
  }
  aLastState = aState;
}
```
