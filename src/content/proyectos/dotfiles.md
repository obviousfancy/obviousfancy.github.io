---
titulo: "dotfiles"
descripcion: "Scripts que instalan un entorno de desarrollo de sistemas embebidos en Linux."
tecnologias: ["Shell", "Linux"]
categoria: "Herramientas"
github: https://github.com/obviousfancy/dotfiles
rol: "autor"
orden: 21
---

## El problema

Reinstalar un entorno de desarrollo embebido en Linux toma horas: EDA, compiladores, depuradores, IDEs.

## Qué desarrollé

Scripts que detectan la distribución e instalan todo por categorías.

```bash
git clone https://github.com/obviousfancy/dotfiles.git
cd dotfiles
./install.sh           # menú interactivo
./install.sh --hw      # solo hardware
./install.sh --emb     # solo toolchain embebido
```

## Qué instala

| Categoría | Herramientas |
| :--- | :--- |
| Hardware | KiCad, OpenOCD, Arduino IDE |
| Desarrollo | VS Code, Docker, Git, JetBrains Toolbox |
| Embebido | ARM GCC, GDB, stlink-tools, sigrok/PulseView, monitores serie |

## Compatibilidad

Probado en Ubuntu 24.04 y 26.04. Los scripts para Fedora y Arch están incluidos pero no probados.
