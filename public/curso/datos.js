const CURSO = [
 {
  "t": "1. La máquina y la memoria",
  "w": "Semanas 1 a 5",
  "temas": [
   "Binario, hexadecimal y operaciones de bits",
   "Punteros, aritmética de punteros y punteros a función",
   "Stack, heap, .data, .bss y .rodata",
   "Alineación, padding y endianness",
   "Quién es dueño de cada dato y cuánto vive"
  ],
  "proy": [
   "Buffer circular genérico",
   "Asignador de memoria por bloques fijos"
  ],
  "mat": "Computer Systems: A Programmer's Perspective (Bryant y O'Hallaron), capítulos 2, 3 y 9.",
  "ex": [
   {
    "n": "Memoria con vida corta",
    "c": "int *crear_lectura(void) {\n    int valor = 25;\n    return &valor;\n}\n\nint main(void) {\n    int *a = crear_lectura();\n    printf(\"%d\\n\", *a);\n\n    int *b = malloc(sizeof *b);\n    *b = 10;\n    free(b);\n    printf(\"%d\\n\", *b);\n}",
    "p": "Hay dos errores. ¿Cuánto vive cada dato?",
    "s": "1) Devuelve la dirección de una variable local, que muere al salir de la función. 2) Lee b después de free. Arreglo: devolver el valor (o recibir un puntero del llamador) y usar b antes de liberarlo. Además falta revisar si malloc devolvió NULL."
   },
   {
    "n": "Puntero por valor",
    "c": "void reservar(int *p) {\n    p = malloc(sizeof *p);\n}\n\nint main(void) {\n    int *x = NULL;\n    reservar(x);\n    *x = 5;\n}",
    "p": "¿Qué recibe la función, x o una copia de x?",
    "s": "Recibe una copia: x sigue siendo NULL y *x = 5 falla. Además la memoria reservada se pierde. Devuelve el puntero o recibe int ** y asigna *p."
   },
   {
    "n": "El byte que falta",
    "c": "char *duplicar(const char *s) {\n    char *d = malloc(strlen(s));\n    strcpy(d, s);\n    return d;\n}",
    "p": "¿Cuánto ocupa \"hola\" en memoria?",
    "s": "Falta el terminador: deben ser strlen(s) + 1 bytes. También hay que revisar que malloc no devuelva NULL, y documentar que quien llama debe hacer free."
   },
   {
    "n": "Uno de más",
    "c": "int suma(const int *v, size_t n) {\n    int total = 0;\n    for (size_t i = 0; i <= n; i++) total += v[i];\n    return total;\n}",
    "p": "¿Cuál es el último índice válido?",
    "s": "Lee v[n], fuera del arreglo. La condición es i < n. Con -fsanitize=address se detecta al probar."
   },
   {
    "n": "La fuga escondida",
    "c": "int procesar(size_t n) {\n    char *a = malloc(n);\n    if (!a) return -1;\n    char *b = malloc(n);\n    if (!b) return -1;\n    /* ... */\n    free(b);\n    free(a);\n    return 0;\n}",
    "p": "Sigue el camino en que falla la segunda reserva.",
    "s": "Si b es NULL se sale sin liberar a. Los caminos de error son donde más se escapan recursos: libera en cada salida o usa un único bloque de limpieza con goto."
   }
  ],
  "lec": [
   {
    "n": "Qué es un puntero en realidad",
    "p": "La memoria es un arreglo enorme de bytes y cada byte tiene un número: su dirección. Un puntero es una variable que guarda una dirección, y su tipo dice cuántos bytes leer desde ahí y cómo interpretarlos. & obtiene la dirección y * va a ella. Sumar 1 a un puntero avanza un elemento, no un byte.",
    "c": "uint32_t x = 0x11223344;\nuint32_t *p = &x;              // p guarda la direccion de x\nuint8_t  *b = (uint8_t *)&x;   // la misma direccion, vista por bytes\n\nprintf(\"%08X\\n\", *p);          // 11223344\nprintf(\"%02X\\n\", b[0]);        // 44 en una maquina little endian"
   },
   {
    "n": "Las zonas de memoria",
    "p": "El código y las constantes suelen ir a flash. Las variables globales con valor inicial van a .data (se copian a RAM al arrancar) y las que empiezan en cero a .bss. El stack guarda las variables locales y las direcciones de retorno, y el heap lo que pides con malloc. En un micro, stack y heap compiten por la misma RAM y nadie te avisa si chocan.",
    "c": "const int tabla[4] = {1, 2, 3, 4};  // .rodata (flash)\nint contador = 5;                   // .data\nint buffer[256];                    // .bss\n\nvoid f(void) {\n    int local = 0;                  // stack\n    static int veces = 0;           // .bss: sobrevive entre llamadas\n    int *h = malloc(64);            // h vive en el stack, los 64 bytes en el heap\n    free(h);\n}"
   },
   {
    "n": "Arreglos y punteros no son lo mismo",
    "p": "Un arreglo es un bloque de elementos. En casi todas las expresiones se convierte en puntero al primero, y por eso al pasarlo a una función se pierde su tamaño. Regla: si una función recibe un arreglo, recibe también su longitud.",
    "c": "void f(int *v) {\n    printf(\"%zu\\n\", sizeof v);   // tamano de un puntero, no del arreglo\n}\n\nint datos[10];\nprintf(\"%zu\\n\", sizeof datos);   // 10 * sizeof(int)\nf(datos);"
   },
   {
    "n": "La regla del dueño",
    "p": "Cada bloque de memoria debe tener un único responsable de liberarlo, y eso se escribe en la interfaz. Las funciones crear/destruir en pareja dejan claro quién libera. En C nada lo comprueba por ti: es un acuerdo que tienes que cumplir.",
    "c": "typedef struct { uint8_t *datos; size_t n; } buf_t;\n\nbool buf_init(buf_t *b, size_t n) {     // buf_t pasa a ser dueno de datos\n    b->datos = malloc(n);\n    b->n = b->datos ? n : 0;\n    return b->datos != NULL;\n}\n\nvoid buf_free(buf_t *b) {\n    free(b->datos);\n    b->datos = NULL;                    // evita usarlo o liberarlo otra vez\n    b->n = 0;\n}"
   }
  ]
 },
 {
  "t": "2. C a fondo",
  "w": "Semanas 6 a 10",
  "temas": [
   "Comportamiento indefinido",
   "Promoción de enteros y mezcla de signed y unsigned",
   "const, static, extern y unidades de compilación",
   "Preprocesador y sus trampas",
   "Del .c al binario: compilar, ensamblar y enlazar",
   "Manejo de errores con códigos de retorno"
  ],
  "proy": [
   "Biblioteca de cadenas segura, con pruebas",
   "Intérprete de comandos por texto"
  ],
  "mat": "C Programming: A Modern Approach (K. N. King) y Embedded C Coding Standard (Barr Group).",
  "ex": [
   {
    "n": "La resta que nunca es negativa",
    "c": "bool hay_espacio(size_t usado, size_t total, size_t pedido) {\n    return total - usado - pedido >= 0;\n}",
    "p": "¿Qué devuelve si pides más de lo que queda?",
    "s": "Siempre true: size_t no tiene signo, así que la resta da un número enorme. Correcto: usado <= total && pedido <= total - usado."
   },
   {
    "n": "El macro inocente",
    "c": "#define CUADRADO(x) x * x\n\nint y = CUADRADO(2 + 3);",
    "p": "Expande el macro a mano.",
    "s": "Queda 2 + 3 * 2 + 3 = 11. Mejor una función static inline; un macro con paréntesis todavía evaluaría x dos veces."
   },
   {
    "n": "Orden de recepción",
    "c": "uint32_t leer_be32(const uint8_t *p) {\n    return p[0] << 24 | p[1] << 16 | p[2] << 8 | p[3];\n}",
    "p": "¿A qué tipo se promueve p[0] antes del desplazamiento?",
    "s": "A int. Si p[0] >= 0x80, desplazarlo 24 posiciones desborda un int con signo: comportamiento indefinido. Convierte antes: (uint32_t)p[0] << 24."
   },
   {
    "n": "Comparar cadenas",
    "c": "if (comando == \"reset\") {\n    reiniciar();\n}",
    "p": "¿Qué se está comparando?",
    "s": "Dos direcciones, no el contenido. Usa strcmp(comando, \"reset\") == 0."
   },
   {
    "n": "La cuenta regresiva infinita",
    "c": "for (unsigned i = 9; i >= 0; i--) {\n    printf(\"%u\\n\", i);\n}",
    "p": "¿Puede un unsigned ser negativo?",
    "s": "Nunca: la condición siempre es cierta y al pasar de 0 da el valor máximo. Escribe for (unsigned i = 10; i-- > 0; )."
   }
  ],
  "lec": [
   {
    "n": "Comportamiento indefinido",
    "p": "Hay operaciones para las que el estándar no promete nada: desbordar un entero con signo, leer fuera de un arreglo, usar una variable sin inicializar, desreferenciar NULL. No significa que falle: puede funcionar hoy y romperse al activar la optimización, porque el compilador supone que nunca ocurre.",
    "c": "int siguiente_mayor(int x) {\n    return x + 1 > x;   // con -O2 puede reducirse a \"return 1\"\n}"
   },
   {
    "n": "Promoción de enteros",
    "p": "Los tipos pequeños (uint8_t, uint16_t) se convierten a int antes de operar. Y si mezclas int con unsigned del mismo tamaño, el con signo se convierte a sin signo. De aquí salen errores que se ven correctos al leerlos. Compila con -Wextra y -Wconversion.",
    "c": "uint8_t a = 200, b = 100;\nint s = a + b;                // 300, se suma como int\nuint8_t t = a + b;            // 44, se recorta al guardar\n\nint i = -1;\nunsigned u = 1;\nif (i < u) puts(\"menor\");     // no imprime nada"
   },
   {
    "n": "const y static",
    "p": "const promete no modificar a través de ese nombre, y sirve como documentación que el compilador verifica. static en una global o función la hace privada del archivo; en una local, conserva su valor entre llamadas. Todo lo que no forme parte de la interfaz debe ser static.",
    "c": "const uint8_t *p;     // datos de solo lectura, el puntero puede cambiar\nuint8_t *const q = buf;  // el puntero no cambia, los datos si\n\nstatic int privado;   // visible solo en este .c"
   },
   {
    "n": "Errores que no se ignoran",
    "p": "C no tiene excepciones. Cada función que puede fallar devuelve un código, y quien llama debe revisarlo. Usa un enum propio y marca las funciones para que el compilador avise si se ignora el resultado (warn_unused_result en GCC).",
    "c": "typedef enum { ERR_OK, ERR_TIMEOUT, ERR_ARG } err_t;\n\n__attribute__((warn_unused_result))\nerr_t sensor_leer(int16_t *salida);"
   }
  ]
 },
 {
  "t": "3. Embebido avanzado",
  "w": "Semanas 11 a 17",
  "temas": [
   "volatile: qué garantiza y qué no",
   "Interrupciones, prioridades y secciones críticas",
   "DMA y coherencia de caché",
   "Árbol de relojes, timers y watchdog",
   "Máquinas de estados sin delay",
   "RTOS: tareas, colas, mutex, inversión de prioridad",
   "Linker script, arranque y HardFault",
   "Bajo consumo"
  ],
  "proy": [
   "UART con DMA y buffer circular",
   "Planificador cooperativo propio",
   "La misma aplicación con un RTOS"
  ],
  "mat": "Making Embedded Systems (Elecia White), el manual de referencia de tu chip y el manual de programación del núcleo Cortex-M.",
  "ex": [
   {
    "n": "La bandera que se pierde",
    "c": "volatile uint32_t eventos;\n\nvoid TIM_IRQHandler(void) { eventos++; }\n\nvoid loop(void) {\n    if (eventos > 0) {\n        procesar();\n        eventos--;\n    }\n}",
    "p": "volatile está bien puesto. ¿Qué falla entonces?",
    "s": "eventos-- es leer, modificar y escribir. Si la interrupción cae en medio, se pierde un incremento. volatile no da atomicidad: usa una sección crítica u operaciones atómicas. En el manejador real también hay que limpiar la bandera del timer."
   },
   {
    "n": "Espera que se rompe",
    "c": "uint32_t fin = HAL_GetTick() + 100;\nwhile (HAL_GetTick() < fin) {\n    if (dato_listo()) return true;\n}\nreturn false;",
    "p": "¿Qué pasa cerca del desbordamiento del contador?",
    "s": "fin puede dar la vuelta y quedar menor que la hora actual, y el bucle no espera nada. Usa while (HAL_GetTick() - inicio < 100)."
   },
   {
    "n": "DMA al stack",
    "c": "void enviar(void) {\n    uint8_t msg[] = \"hola\\r\\n\";\n    HAL_UART_Transmit_DMA(&huart2, msg, sizeof msg - 1);\n}",
    "p": "¿La función espera a que termine el envío?",
    "s": "No: regresa de inmediato y msg muere mientras el DMA sigue leyendo. El buffer debe vivir hasta que acabe la transferencia (static). En algunos chips además el DMA no llega a la DTCM, donde puede estar el stack."
   },
   {
    "n": "Trabajo pesado en la interrupción",
    "c": "void USART2_IRQHandler(void) {\n    char c = USART2->RDR;\n    printf(\"recibido %c\\r\\n\", c);\n}",
    "p": "¿Cuánto tarda printf comparado con un byte de UART?",
    "s": "Bloquea mucho tiempo dentro de la interrupción, se pierden bytes y printf no suele ser reentrante. La ISR solo guarda el byte en un buffer y el bucle principal lo procesa."
   }
  ],
  "lec": [
   {
    "n": "volatile",
    "p": "Le dice al compilador que el valor puede cambiar por fuera del flujo normal (un registro, una interrupción, DMA), así que cada lectura y escritura del código debe ocurrir de verdad. No hace atómica una operación ni sustituye a una sección crítica ni a las barreras de memoria.",
    "c": "static volatile bool listo;\n\nvoid DMA_IRQHandler(void) { listo = true; /* y limpiar la bandera */ }\n\nvoid esperar(void) {\n    while (!listo) { }   // sin volatile podria no volver a leer\n}"
   },
   {
    "n": "Secciones críticas",
    "p": "Si el programa principal y una interrupción modifican el mismo dato, hay que impedir que se crucen. Mantén la sección lo más corta posible y restaura el estado anterior en lugar de habilitar interrupciones a ciegas.",
    "c": "uint32_t primask = __get_PRIMASK();\n__disable_irq();\neventos--;\n__set_PRIMASK(primask);"
   },
   {
    "n": "DMA y caché",
    "p": "El DMA mueve datos sin la CPU. En núcleos con caché de datos, como Cortex-M7, la CPU puede ver una copia vieja: antes de transmitir hay que limpiar la caché y después de recibir invalidarla, con buffers alineados a la línea de 32 bytes. La otra opción es poner esos buffers en una zona no cacheable. Revisa además que el DMA tenga acceso a la RAM que elegiste.",
    "c": "static uint8_t rx[64] __attribute__((aligned(32)));\n\n/* despues de que el DMA termino de escribir */\nSCB_InvalidateDCache_by_Addr((uint32_t *)rx, sizeof rx);"
   },
   {
    "n": "No bloquear",
    "p": "Un delay detiene todo. La alternativa es una máquina de estados que se consulta seguido y compara tiempos. Restar marcas sin signo funciona aunque el contador dé la vuelta.",
    "c": "void led_tarea(void) {\n    static uint32_t anterior;\n    if (HAL_GetTick() - anterior >= 500u) {\n        anterior += 500u;\n        led_toggle();\n    }\n}"
   }
  ]
 },
 {
  "t": "4. Probar y depurar",
  "w": "Semanas 18 a 21",
  "temas": [
   "Pruebas unitarias y casos límite",
   "Separar lógica de hardware para probar en la PC",
   "GDB: breakpoints, watchpoints y backtrace",
   "AddressSanitizer y UndefinedBehaviorSanitizer",
   "Análisis estático: -fanalyzer, cppcheck, clang-tidy",
   "Analizador lógico y osciloscopio",
   "git bisect"
  ],
  "proy": [
   "Pruebas en PC para un driver",
   "Integración continua que compile y pruebe"
  ],
  "mat": "Test-Driven Development for Embedded C (James Grenning).",
  "ex": [
   {
    "n": "La prueba que no prueba",
    "c": "int promedio(const int *v, size_t n);\n\nvoid prueba_promedio(void) {\n    int v[] = {4, 4, 4};\n    assert(promedio(v, 3) == 4);\n}",
    "p": "Escribe una implementación equivocada que pase esta prueba.",
    "s": "return v[0]; pasa. Faltan datos distintos, n igual a 0, negativos (ojo al dividir un int negativo entre un size_t) y sumas que desbordan."
   },
   {
    "n": "El assert que trabaja",
    "c": "assert(iniciar_sensor() == 0);",
    "p": "¿Qué pasa al compilar con -DNDEBUG?",
    "s": "Todo el assert desaparece, incluida la llamada. Nunca pongas efectos necesarios dentro de un assert: guarda el resultado y luego verifícalo."
   },
   {
    "n": "Comparar flotantes",
    "c": "float t = 0.0f;\nfor (int i = 0; i < 10; i++) t += 0.1f;\nassert(t == 1.0f);",
    "p": "¿0.1 se puede representar exactamente en binario?",
    "s": "No, el error se acumula y la comparación falla. Compara con tolerancia, o trabaja en enteros (décimas)."
   },
   {
    "n": "Falla solo a veces",
    "c": "int maximo(const int *v, size_t n) {\n    int m;\n    for (size_t i = 0; i < n; i++)\n        if (i == 0 || v[i] > m) m = v[i];\n    return m;\n}",
    "p": "Prueba el caso límite más pequeño.",
    "s": "Con n = 0 devuelve una variable sin inicializar. Hay que decidir el contrato: devolver error o exigir n > 0 y comprobarlo."
   }
  ],
  "lec": [
   {
    "n": "Probar en la PC",
    "p": "La mayor parte de un firmware es lógica que no necesita hardware. Si el driver recibe las funciones de bus como parámetros, en la PC le das unas falsas y pruebas errores que en la placa casi no podrías provocar.",
    "c": "typedef struct {\n    int (*leer)(uint8_t reg, uint8_t *dato);\n} bus_t;\n\nstatic int leer_falla(uint8_t reg, uint8_t *dato) { return -1; }\n\nbus_t bus = { .leer = leer_falla };\nassert(sensor_init(&bus) != 0);"
   },
   {
    "n": "Sanitizers y avisos",
    "p": "Los sanitizers revisan el programa mientras corre y señalan la línea exacta de accesos inválidos, fugas y operaciones indefinidas. Solo ven los caminos que ejecutas, por eso las pruebas importan.",
    "c": "gcc -g -Wall -Wextra -Werror -fsanitize=address,undefined prueba.c -o prueba\n./prueba\ngcc -fanalyzer -c modulo.c\ncppcheck --enable=warning,style modulo.c"
   },
   {
    "n": "Depurar con método",
    "p": "Primero reproduce el fallo. Después formula una hipótesis, decide qué observación la desmentiría y cambia una sola cosa a la vez. Un watchpoint en GDB detiene el programa en el momento en que alguien modifica una variable.",
    "c": "(gdb) break procesar\n(gdb) watch contador\n(gdb) continue\n(gdb) backtrace"
   }
  ]
 },
 {
  "t": "5. C++ moderno",
  "w": "Semanas 22 a 26",
  "temas": [
   "RAII, constructores y destructores",
   "Referencias, const y semántica de movimiento",
   "unique_ptr y shared_ptr",
   "Contenedores y algoritmos de la STL",
   "Plantillas y constexpr",
   "C++ en embebido: qué evitar y por qué"
  ],
  "proy": [
   "Reescribir un driver con RAII",
   "Máquina de estados con tipos"
  ],
  "mat": "learncpp.com y las C++ Core Guidelines.",
  "ex": [
   {
    "n": "El puntero que se quedó atrás",
    "c": "std::vector<int> v{1, 2, 3};\nint &primero = v[0];\nv.push_back(4);\nstd::cout << primero;",
    "p": "¿Qué puede hacer push_back con la memoria?",
    "s": "Si no hay capacidad, mueve los elementos a otra zona y la referencia queda colgando. Usa el índice, o toma la referencia después de modificar el vector."
   },
   {
    "n": "delete equivocado",
    "c": "int* v = new int[10];\ndelete v;",
    "p": "¿Cómo se reservó?",
    "s": "new[] exige delete[]. Mejor std::vector o std::array y no hacerlo a mano."
   },
   {
    "n": "Copia peligrosa",
    "c": "struct Buffer {\n    char* p;\n    Buffer() : p(new char[64]) {}\n    ~Buffer() { delete[] p; }\n};\n\nvoid usar(Buffer b) {}\n\nint main() {\n    Buffer a;\n    usar(a);\n}",
    "p": "¿Qué copia el compilador al pasar a?",
    "s": "Copia el puntero: dos objetos creen ser dueños y se libera dos veces. Define o prohíbe la copia (regla de tres o cinco), o usa std::vector (regla de cero)."
   },
   {
    "n": "Destructor incompleto",
    "c": "struct Base { ~Base() {} };\nstruct Derivada : Base { std::vector<int> datos; };\n\nBase* b = new Derivada;\ndelete b;",
    "p": "¿Qué destructor se llama a través de Base*?",
    "s": "Sin destructor virtual en Base esto es comportamiento indefinido y lo habitual es que datos no se libere. Declara virtual ~Base() = default."
   }
  ],
  "lec": [
   {
    "n": "RAII",
    "p": "Un recurso se toma en el constructor y se suelta en el destructor, que se ejecuta solo al salir del ámbito, también con return o excepciones. Sirve para memoria, archivos, mutex, pines o interrupciones deshabilitadas.",
    "c": "class SeccionCritica {\npublic:\n    SeccionCritica() : estado_(__get_PRIMASK()) { __disable_irq(); }\n    ~SeccionCritica() { __set_PRIMASK(estado_); }\n    SeccionCritica(const SeccionCritica&) = delete;\n    SeccionCritica& operator=(const SeccionCritica&) = delete;\nprivate:\n    uint32_t estado_;\n};"
   },
   {
    "n": "Smart pointers",
    "p": "unique_ptr expresa un solo dueño y libera solo; es la opción por defecto. shared_ptr cuenta referencias y se usa cuando de verdad hay varios dueños. Un puntero crudo queda como préstamo: apunta pero no libera.",
    "c": "auto a = std::make_unique<Sensor>();\nauto b = std::move(a);   // a queda vacio, b es el dueno\nSensor* visto = b.get(); // prestamo, no llamar delete"
   },
   {
    "n": "En embebido",
    "p": "Plantillas, constexpr, enum class y RAII no cuestan nada o casi nada en ejecución. Cuidado con la memoria dinámica, las excepciones y RTTI: suelen desactivarse por tamaño o porque su tiempo no es predecible. std::array tiene tamaño fijo y vive donde lo declares.",
    "c": "constexpr uint32_t baudios = 115200;\nenum class Estado { Reposo, Midiendo, Error };\nstd::array<uint8_t, 64> rx{};"
   }
  ]
 },
 {
  "t": "6. Python para herramientas",
  "w": "Semanas 27 y 28",
  "temas": [
   "Listas, diccionarios y mutabilidad",
   "Excepciones y gestores de contexto",
   "Entornos virtuales y dependencias",
   "Anotaciones de tipos y pytest",
   "Puerto serie y análisis de datos"
  ],
  "proy": [
   "Script que pruebe tu placa por serie y genere un reporte"
  ],
  "mat": "El tutorial oficial de docs.python.org y PEP 8.",
  "ex": [
   {
    "n": "La lista con memoria",
    "c": "def agregar(x, lista=[]):\n    lista.append(x)\n    return lista\n\nprint(agregar(1))\nprint(agregar(2))",
    "p": "¿Qué imprime la segunda llamada?",
    "s": "[1, 2]. El valor por defecto se crea una sola vez. Usa lista=None y crea la lista dentro."
   },
   {
    "n": "Borrar recorriendo",
    "c": "v = [1, 2, 2, 3]\nfor x in v:\n    if x == 2:\n        v.remove(x)\nprint(v)",
    "p": "La lista se encoge mientras el índice avanza.",
    "s": "Imprime [1, 2, 3]: se salta un elemento. Construye una lista nueva: [x for x in v if x != 2]."
   },
   {
    "n": "Las funciones tardías",
    "c": "fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])",
    "p": "¿Cuándo se lee i?",
    "s": "[2, 2, 2]: la lambda lee i al ejecutarse, no al crearse. Usa lambda i=i: i."
   },
   {
    "n": "El except que esconde todo",
    "c": "def leer(puerto):\n    try:\n        return float(puerto.readline())\n    except:\n        return 0.0",
    "p": "¿Cómo distingues un 0 real de un cable desconectado?",
    "s": "Oculta cualquier error, incluso Ctrl+C, y devuelve un dato falso. Captura ValueError y deja ver el resto, o devuelve None."
   }
  ],
  "lec": [
   {
    "n": "Nombres que apuntan a objetos",
    "p": "En Python una variable es un nombre ligado a un objeto. Asignar no copia. Las listas y diccionarios se pueden modificar, así que dos nombres ven el mismo cambio.",
    "c": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)          # [1, 2, 3]\nc = a.copy()      # copia superficial"
   },
   {
    "n": "Recursos y errores",
    "p": "with cierra el recurso aunque haya una excepción. Captura solo las excepciones que sabes manejar y deja que las demás se vean.",
    "c": "try:\n    with open(\"lecturas.csv\", encoding=\"utf-8\") as f:\n        for linea in f:\n            procesar(linea)\nexcept FileNotFoundError:\n    print(\"No hay lecturas todavia\")"
   },
   {
    "n": "Entornos y pruebas",
    "p": "Cada proyecto con su entorno virtual, para que sus dependencias no choquen. pytest ejecuta las funciones que empiezan con test_.",
    "c": "python3 -m venv .venv\n. .venv/bin/activate\npip install pyserial pytest\npytest"
   }
  ]
 },
 {
  "t": "7. Rust",
  "w": "Semanas 29 a 34",
  "temas": [
   "Ownership y movimientos",
   "Borrowing y lifetimes",
   "Option, Result y match",
   "Traits y genéricos",
   "Hilos, Send y Sync",
   "unsafe y no_std"
  ],
  "proy": [
   "El buffer circular del módulo 1 en Rust",
   "Parpadeo y UART en tu placa con no_std"
  ],
  "mat": "The Rust Programming Language (doc.rust-lang.org/book), Rustlings y The Embedded Rust Book. Instala con rustup.",
  "ex": [
   {
    "n": "¿Compila?",
    "c": "fn main() {\n    let a = String::from(\"sensor\");\n    let b = a;\n    println!(\"{a} {b}\");\n}",
    "p": "¿Quién es dueño del texto en la última línea?",
    "s": "No compila: la propiedad pasó a b y a ya no se puede usar. Puedes prestar (let b = &a;) o copiar de verdad (a.clone())."
   },
   {
    "n": "Modificar mientras se lee",
    "c": "let mut v = vec![1, 2, 3];\nlet primero = &v[0];\nv.push(4);\nprintln!(\"{primero}\");",
    "p": "Es el mismo problema que viste en C++.",
    "s": "No compila: hay un préstamo de lectura vivo y push necesita escribir. Usa primero antes del push o copia el valor: let primero = v[0];."
   },
   {
    "n": "Referencia a algo muerto",
    "c": "fn crear() -> &String {\n    let s = String::from(\"x\");\n    &s\n}",
    "p": "¿Cuánto vive s?",
    "s": "No compila: s muere al terminar la función. Devuelve String y entrega la propiedad."
   }
  ],
  "lec": [
   {
    "n": "Ownership",
    "p": "Cada valor tiene un dueño y se libera cuando el dueño sale del ámbito. Asignar o pasar un valor que no es Copy lo mueve: el nombre anterior deja de servir. El compilador lo comprueba.",
    "c": "let a = String::from(\"hola\");\nlet b = a;            // se movio a b\nlet c = b.clone();    // copia real\nprintln!(\"{b} {c}\");"
   },
   {
    "n": "Borrowing",
    "p": "Puedes prestar un valor con referencias. En cada momento: o varias referencias de lectura, o una sola de escritura. Así se evitan las referencias colgantes y las condiciones de carrera sobre datos.",
    "c": "fn largo(s: &str) -> usize { s.len() }\nfn saludar(s: &mut String) { s.push_str(\" mundo\"); }\n\nlet mut t = String::from(\"hola\");\nsaludar(&mut t);\nprintln!(\"{}\", largo(&t));"
   },
   {
    "n": "Errores sin excepciones",
    "p": "Option representa que puede no haber valor y Result que puede haber un error. El operador ? devuelve el error al que llamó. unwrap corta el programa: déjalo para pruebas.",
    "c": "fn leer_numero(s: &str) -> Result<u32, std::num::ParseIntError> {\n    let n: u32 = s.trim().parse()?;\n    Ok(n * 2)\n}"
   }
  ]
 },
 {
  "t": "8. Diseño y arquitectura",
  "w": "Semanas 35 a 37",
  "temas": [
   "Interfaces pequeñas y bajo acoplamiento",
   "Capas: hardware, driver, módulo, aplicación",
   "Diseño de errores y recuperación",
   "Protocolos: tramas, CRC, versiones",
   "Medir antes de optimizar",
   "Actualización de firmware y seguridad básica"
  ],
  "proy": [
   "Protocolo propio con CRC y pruebas",
   "Documento de diseño antes de programar un proyecto"
  ],
  "mat": "A Philosophy of Software Design (John Ousterhout).",
  "ex": [
   {
    "n": "Diseña el fallo",
    "c": "/* Un sensor I2C se desconecta mientras el equipo funciona. */\nwhile (!(estado_i2c() & DATO_LISTO)) { }\nreturn leer_dato();",
    "p": "¿Qué hace el equipo y qué debería hacer?",
    "s": "Se queda colgado para siempre. Necesita timeout, devolver un error y que una capa superior decida: reintentar, recuperar el bus o marcar el dato como inválido."
   },
   {
    "n": "Struct por el cable",
    "c": "struct trama { uint8_t tipo; uint32_t valor; };\nstruct trama t = { 1, 500 };\nuart_enviar((uint8_t *)&t, sizeof t);",
    "p": "¿Cuánto mide el struct?",
    "s": "Suele medir 8 bytes por el relleno, y el orden de bytes depende de la máquina. Serializa campo por campo con un orden definido."
   },
   {
    "n": "Largo confiado",
    "c": "uint8_t datos[32];\nuint8_t largo = leer_byte();\nfor (uint8_t i = 0; i < largo; i++)\n    datos[i] = leer_byte();",
    "p": "¿Quién decide el valor de largo?",
    "s": "El otro extremo: puede ser hasta 255 y desborda datos. Rechaza la trama si largo > sizeof datos, y pon timeout a leer_byte."
   }
  ],
  "lec": [
   {
    "n": "Capas",
    "p": "La aplicación dice qué quiere, el módulo de un dispositivo sabe cómo hablarle, el driver sabe usar el periférico y solo la capa más baja toca registros. Cada capa usa la interfaz de la de abajo. Si cambias de chip, cambias lo de abajo.",
    "c": "app        ->  \"dame la temperatura\"\nmodulo     ->  registros del sensor\ndriver I2C ->  transferencias, timeouts\nregistros  ->  el chip concreto"
   },
   {
    "n": "Protocolos",
    "p": "Un protocolo robusto marca dónde empieza la trama, cuánto mide, qué versión es y si llegó bien. El receptor nunca confía en la longitud recibida sin compararla con su buffer.",
    "c": "| 0xAA | version | tipo | largo | datos ... | CRC16 |\n\nif (largo > sizeof datos) descartar();"
   },
   {
    "n": "Diseñar antes",
    "p": "Antes de programar, escribe en media página: qué debe hacer, qué no, qué puede fallar, qué límites de tiempo y memoria tiene y cómo se probará. Ese texto es también la especificación que le darás a un agente.",
    "c": "Objetivo: registrar temperatura cada 1 s\nFallos:   sensor desconectado, memoria llena\nLimites:  4 KB de RAM\nPrueba:   desconectar el sensor no detiene el equipo"
   }
  ]
 },
 {
  "t": "9. Dirigir y revisar a la IA",
  "w": "Semanas 38 a 40, y practícalo desde el módulo 2",
  "temas": [
   "Escribir la especificación: entradas, salidas, fallos y criterio de aceptación",
   "Dividir en cambios pequeños que puedas leer completos",
   "Verificar registros y funciones contra el manual",
   "Revisar las pruebas antes que el código",
   "Revisar licencias y qué datos se pueden compartir con una IA",
   "Explicar cada línea antes de aceptarla"
  ],
  "proy": [
   "Pedir un driver a un agente con tu especificación, revisarlo y escribir el informe de fallos"
  ],
  "mat": "Lista de revisión: ¿quién libera cada memoria? ¿Qué pasa con 0, el máximo y NULL? ¿Hay esperas sin timeout? ¿Qué comparten la interrupción y el programa? ¿Existe eso en el manual? ¿La prueba fallaría si el código estuviera mal?",
  "ex": [
   {
    "n": "Revisión de una respuesta plausible",
    "c": "/* Pedido: copiar el nombre del dispositivo */\nvoid copiar_nombre(char *dst, const char *src) {\n    char buf[16];\n    strncpy(buf, src, sizeof buf);\n    strcpy(dst, buf);\n}",
    "p": "Encuentra dos problemas y di qué faltó en el pedido.",
    "s": "Si src tiene 16 caracteres o más, buf queda sin terminador y strcpy se pasa. Además no se conoce el tamaño de dst. Faltó especificar el tamaño del destino y qué hacer si el nombre no cabe."
   },
   {
    "n": "La prueba complaciente",
    "c": "void prueba_crc(void) {\n    uint8_t d[] = {1, 2, 3};\n    assert(crc16(d, 3) == crc16(d, 3));\n}",
    "p": "¿Puede fallar alguna vez?",
    "s": "No con una función determinista: compara el código consigo mismo. Usa un valor de referencia obtenido de la especificación o de otra implementación confiable."
   },
   {
    "n": "El error silenciado",
    "c": "if (i2c_escribir(reg, val) != ERR_OK) {\n    /* reintentar despues */\n}\nreturn ERR_OK;",
    "p": "Compara el comentario con lo que hace.",
    "s": "No reintenta nada y reporta éxito. Los comentarios no son prueba de comportamiento: propaga el error."
   }
  ],
  "lec": [
   {
    "n": "Especificar",
    "p": "Un buen pedido da contexto (chip, restricciones, convenciones), la interfaz esperada, los casos de error y cómo se comprobará. Si el agente tiene que adivinar, revisa con más cuidado justo esa parte.",
    "c": "Driver I2C para el sensor X en STM32F411, sin HAL.\nInterfaz: err_t x_leer(x_t *s, int16_t *centigrados);\nToda espera con timeout. Sin malloc.\nEntrega pruebas en PC con un bus falso que falle.\nCita la seccion del datasheet de cada registro."
   },
   {
    "n": "Revisar en orden",
    "p": "1) ¿El cambio hace solo lo pedido? 2) ¿Las pruebas fallarían con código malo? 3) Registros, funciones y bibliotecas: ¿existen? 4) Errores y límites. 5) Memoria y concurrencia. 6) Legibilidad: ¿lo podrías mantener tú?",
    "c": "git diff --stat      # que se toco\ngit diff             # leerlo completo"
   },
   {
    "n": "Verificar, no creer",
    "p": "Que compile y que el agente diga que funciona no es evidencia. Lo son una prueba que viste fallar y luego pasar, una captura del analizador lógico o la sección del manual. Respeta además las reglas de tu empresa sobre qué código puede salir a un servicio externo.",
    "c": "1. Rompe el codigo a proposito\n2. Corre las pruebas: deben fallar\n3. Restaura y corre de nuevo"
   }
  ]
 }
];
