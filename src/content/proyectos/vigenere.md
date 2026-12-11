---
titulo: "Cifrado Vigenère"
descripcion: "Programas en C para cifrar y descifrar con el método Vigenère."
tecnologias: ["C"]
categoria: "Aprendizaje y otros"
github: https://github.com/obviousfancy/BasicVigenere
estado: Completado
rol: "autor"
orden: 47
---

## Qué es

Una práctica en **C** del cifrado de Vigenère, con programas separados para cifrar y descifrar.

## Cómo funciona

Cada letra del texto se desplaza según la letra correspondiente de una clave que se repite:

```text
texto:   MEJORADO
clave:   CLAVECLA
         ────────  (desplazamiento letra por letra)
cifrado: OPJJVCOO
```

## Extender la clave

```c
for (int i = 0; i < textLength; i++) {
    extendKey[i] = key[i % keyLength];   // la clave se repite hasta cubrir el texto
}
extendKey[textLength] = '\0';
```
