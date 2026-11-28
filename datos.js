/* ==========================================================================
   js/datos.js — Banco Pedagógico de Retos y Misiones de Transformación
   Unidad Educativa Fiscomisional «Bernabé de Larraúl» · Fe y Alegría Ecuador
   1.º de Bachillerato Técnico en Desarrollo de Software
   ========================================================================== */

window.MM = window.MM || {};

MM.datos = {
  // Configuración curricular de territorios con estados de desbloqueo por etapas
  territorios: [
    {
      id: "binario",
      numero: "01",
      nombre: "Sistema Binario · Base 2 ↔ Base 10",
      subtitulo: "Potencias de 2, divisiones sucesivas y suma posicional de bits",
      color: "var(--base-binario)",
      colorClaro: "rgba(0, 229, 255, 0.15)",
      icono: "cpu",
      estado: "disponible",
      etiquetaEstado: "Disponible (Etapa 1)",
      niveles: ["Misión Esencial", "Práctica Guiada", "Desafío de Bits"],
      descripcion: "El fundamento de la arquitectura digital. Manipula registros de 4, 6 y 8 bits, analiza pesos ponderados y transforma tramas hacia decimal y viceversa mediante algoritmos posicionales.",
      diagramaSVG: `
        <svg viewBox="0 0 200 60" class="diagrama-territorio-svg" aria-label="Diagrama de potencias de dos">
          <rect x="5" y="10" width="38" height="40" rx="4" fill="rgba(0,229,255,0.15)" stroke="#00E5FF" stroke-width="1.5"/>
          <text x="24" y="28" fill="#00E5FF" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">2^7</text>
          <text x="24" y="44" fill="#94A3B8" font-family="monospace" font-size="9" text-anchor="middle">128</text>
          
          <rect x="52" y="10" width="38" height="40" rx="4" fill="rgba(0,229,255,0.15)" stroke="#00E5FF" stroke-width="1.5"/>
          <text x="71" y="28" fill="#00E5FF" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">2^2</text>
          <text x="71" y="44" fill="#94A3B8" font-family="monospace" font-size="9" text-anchor="middle">4</text>
          
          <rect x="99" y="10" width="38" height="40" rx="4" fill="rgba(0,229,255,0.15)" stroke="#00E5FF" stroke-width="1.5"/>
          <text x="118" y="28" fill="#00E5FF" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">2^1</text>
          <text x="118" y="44" fill="#94A3B8" font-family="monospace" font-size="9" text-anchor="middle">2</text>
          
          <rect x="146" y="10" width="48" height="40" rx="4" fill="rgba(0,229,255,0.25)" stroke="#00E5FF" stroke-width="2"/>
          <text x="170" y="28" fill="#00E5FF" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">2^0</text>
          <text x="170" y="44" fill="#FFF" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle">1 (LSB)</text>
        </svg>
      `
    },
    {
      id: "octal",
      numero: "02",
      nombre: "Sistema Octal · Base 8 ↔ Base 10 y Base 2",
      subtitulo: "Divisiones entre 8 y agrupación directa en tríos de 3 bits",
      color: "var(--base-octal)",
      colorClaro: "rgba(0, 230, 118, 0.15)",
      icono: "terminal",
      estado: "proximamente",
      etiquetaEstado: "Próximamente (Etapa 2)",
      niveles: ["Misión Esencial", "Práctica UNIX", "Desafío de Tríos"],
      descripcion: "Optimización posicional directa: cada dígito octal (0-7) representa con exactitud un trío de 3 bits (2³ = 8). Aplicado en permisos de archivos en servidores de desarrollo.",
      diagramaSVG: `
        <svg viewBox="0 0 200 60" class="diagrama-territorio-svg" aria-label="Diagrama de agrupación de tres bits a octal">
          <rect x="10" y="8" width="80" height="26" rx="4" fill="rgba(0,230,118,0.15)" stroke="#00E676" stroke-width="1.5"/>
          <text x="50" y="25" fill="#00E676" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">[ 1  1  0 ]_2</text>
          <path d="M50 36 L50 44 M46 40 L50 44 L54 40" stroke="#94A3B8" stroke-width="2" fill="none"/>
          <rect x="110" y="10" width="75" height="40" rx="4" fill="rgba(0,230,118,0.25)" stroke="#00E676" stroke-width="2"/>
          <text x="147" y="28" fill="#FFF" font-family="monospace" font-size="11" text-anchor="middle">Dígito 8</text>
          <text x="147" y="44" fill="#00E676" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">" 6 "</text>
        </svg>
      `
    },
    {
      id: "hexadecimal",
      numero: "03",
      nombre: "Sistema Hexadecimal · Base 16 ↔ Base 10 y Base 2",
      subtitulo: "Dígitos A–F y agrupación directa en nibbles de 4 bits",
      color: "var(--base-hexadecimal)",
      colorClaro: "rgba(213, 0, 249, 0.15)",
      icono: "code",
      estado: "proximamente",
      etiquetaEstado: "Próximamente (Etapa 2)",
      niveles: ["Misión Esencial", "Práctica CSS/RAM", "Desafío de Nibbles"],
      descripcion: "El estándar universal de programación: 4 bits forman un nibble (2⁴ = 16) y se representan con dígitos del 0 al 9 y símbolos de la A a la F. Clave en colores web y direcciones de memoria.",
      diagramaSVG: `
        <svg viewBox="0 0 200 60" class="diagrama-territorio-svg" aria-label="Diagrama de nibbles a hexadecimal">
          <rect x="5" y="8" width="90" height="26" rx="4" fill="rgba(213,0,249,0.15)" stroke="#D500F9" stroke-width="1.5"/>
          <text x="50" y="25" fill="#D500F9" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">[ 1 0 1 0 ]_2</text>
          <path d="M50 36 L50 44 M46 40 L50 44 L54 40" stroke="#94A3B8" stroke-width="2" fill="none"/>
          <rect x="115" y="10" width="75" height="40" rx="4" fill="rgba(213,0,249,0.25)" stroke="#D500F9" stroke-width="2"/>
          <text x="152" y="27" fill="#FFF" font-family="monospace" font-size="10" text-anchor="middle">Valor 10</text>
          <text x="152" y="44" fill="#D500F9" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">" A "</text>
        </svg>
      `
    },
    {
      id: "multibase",
      numero: "04",
      nombre: "Conversión Multi-Base Integrada · 2 ↔ 8 ↔ 10 ↔ 16",
      subtitulo: "Transformación encadenada Octal-Hexadecimal y aplicaciones en desarrollo de software",
      color: "var(--color-bernabecinta)",
      colorClaro: "rgba(0, 51, 153, 0.15)",
      icono: "zap",
      estado: "proximamente",
      etiquetaEstado: "Próximamente (Etapa 4)",
      niveles: ["Misión Esencial", "Práctica de Compilador", "Desafío de Rendimiento"],
      descripcion: "El pináculo del pensamiento computacional: enlaza Octal y Hexadecimal directamente a través del puente de bits sin recurrir a la base 10, simulando la velocidad de ejecución de un compilador.",
      diagramaSVG: `
        <svg viewBox="0 0 200 60" class="diagrama-territorio-svg" aria-label="Diagrama del puente binario multibase">
          <circle cx="35" cy="30" r="22" fill="rgba(0,230,118,0.2)" stroke="#00E676" stroke-width="1.5"/>
          <text x="35" y="34" fill="#00E676" font-family="monospace" font-size="10" font-weight="bold" text-anchor="middle">OCT (8)</text>
          <path d="M60 30 L95 30" stroke="#00E5FF" stroke-width="2" stroke-dasharray="3,3"/>
          <text x="78" y="24" fill="#00E5FF" font-size="8" text-anchor="middle">3 bits</text>
          <circle cx="105" cy="30" r="10" fill="var(--color-bernabecinta)" stroke="#FFF" stroke-width="1.5"/>
          <text x="105" y="34" fill="#FFF" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle">2</text>
          <path d="M117 30 L145 30" stroke="#D500F9" stroke-width="2" stroke-dasharray="3,3"/>
          <text x="131" y="24" fill="#D500F9" font-size="8" text-anchor="middle">4 bits</text>
          <circle cx="168" cy="30" r="22" fill="rgba(213,0,249,0.2)" stroke="#D500F9" stroke-width="1.5"/>
          <text x="168" y="34" fill="#D500F9" font-family="monospace" font-size="10" font-weight="bold" text-anchor="middle">HEX (16)</text>
        </svg>
      `
    }
  ],

  // Banco Curricular Calibrado: Retos B01 a B06 (Misión 1: Binario ↔ Decimal)
  retos: [
    // --- B01: Binario -> Decimal (4 bits) ---
    {
      id: "B01",
      territorio: "binario",
      tipoConversion: "Base 2 -> Base 10",
      dificultad: "Misión Esencial",
      enunciado: "Un registro binario de 4 bits almacena la secuencia 1011 (base 2). Aplicando el valor posicional de derecha a izquierda (1, 2, 4, 8), ¿cuál es su equivalente en sistema decimal (base 10)?",
      contextoTecnico: "Lectura del estado de 4 microinterruptores de configuración de placa (DIP Switch).",
      valorEntrada: "1011",
      baseOrigen: 2,
      baseDestino: 10,
      visual: {
        tipo: "bits",
        bits: [1, 0, 1, 1],
        longitud: 4,
        pesos: [8, 4, 2, 1],
        interactivo: true,
        mostrarPesos: false
      },
      formatoRespuesta: "numero",
      respuesta: "11",
      aceptadas: ["11", "11_10", "11d", "0d11"],
      errorFrecuente: {
        valor: "3",
        mensaje: "Has sumado únicamente la cantidad de unos presentes (1+1+1=3). Recuerda multiplicar cada bit por su peso posicional (8, 4, 2, 1)."
      },
      errorSecundario: {
        valor: "13",
        mensaje: "Asignaste los pesos en orden inverso (de izquierda a derecha: 1, 2, 4, 8). En sistemas posicionales, el bit menos significativo (peso 1) siempre está a la derecha."
      },
      pista1: "Multiplica cada bit por su peso de derecha a izquierda: (1×8) + (0×4) + (1×2) + (1×1).",
      pista2: "Activando los pesos visuales: los bits encendidos corresponden a 8 + 2 + 1.",
      explicacion: "Desglose posicional: 1×(2³=8) + 0×(2²=4) + 1×(2¹=2) + 1×(2⁰=1) = 8 + 0 + 2 + 1 = 11.",
      preguntasPolya: {
        comprender: {
          pregunta: "¿Qué significa que la posición de la extrema derecha sea el bit menos significativo (LSB)?",
          opciones: [
            { texto: "Que su peso es la potencia más baja: 2⁰ = 1.", correcta: true },
            { texto: "Que no se debe tomar en cuenta en la suma.", correcta: false, feedback: "El bit LSB siempre suma su valor cuando vale 1." },
            { texto: "Que su peso equivale al total de bits de la palabra.", correcta: false, feedback: "La cantidad de bits no determina el peso individual." }
          ]
        },
        planear: {
          pregunta: "¿Qué operación matemática directa permite obtener el valor decimal?",
          opciones: [
            { texto: "Sumar únicamente las potencias donde el bit sea igual a 1.", correcta: true },
            { texto: "Multiplicar todos los bits entre sí de forma consecutiva.", correcta: false, feedback: "Multiplicar los bits anularía el resultado si hay un cero." },
            { texto: "Dividir la cantidad de ceros entre el total de unos.", correcta: false, feedback: "La conversión posicional no emplea cocientes de conteo." }
          ]
        },
        comprobar: {
          pregunta: "¿Por qué sabemos de antemano que el resultado decimal debe ser un número impar?",
          opciones: [
            { texto: "Porque el último bit de la derecha (2⁰ = 1) está encendido.", correcta: true },
            { texto: "Porque la secuencia binaria contiene un total de 4 bits.", correcta: false, feedback: "Tener 4 bits permite formar números pares e impares." },
            { texto: "Porque el primer bit de la izquierda es igual a 1.", correcta: false, feedback: "El primer bit (peso 8) suma una cantidad estrictamente par." }
          ]
        }
      },
      transferencia: "En microcontroladores, un registro de 4 bits (nibble) puede representar valores desde 0 hasta 15 decimal. El valor 11 suele emplearse para seleccionar el modo de transmisión serie."
    },

    // --- B02: Decimal -> Binario (4 bits) ---
    {
      id: "B02",
      territorio: "binario",
      tipoConversion: "Base 10 -> Base 2",
      dificultad: "Misión Esencial",
      enunciado: "Convierte el número decimal 13 (base 10) a sistema binario (base 2) mediante divisiones sucesivas entre 2 o descomposición en potencias de 2.",
      contextoTecnico: "Máscara de 4 bits para habilitar interrupciones de hardware en periféricos.",
      valorEntrada: "13",
      baseOrigen: 10,
      baseDestino: 2,
      visual: {
        tipo: "bits",
        bits: [0, 0, 0, 0],
        longitud: 4,
        pesos: [8, 4, 2, 1],
        interactivo: true,
        mostrarPesos: false
      },
      formatoRespuesta: "binario",
      respuesta: "1101",
      aceptadas: ["1101", "0b1101", "1101_2", "1101b"],
      errorFrecuente: {
        valor: "1011",
        mensaje: "Has anotado los residuos de las divisiones de arriba hacia abajo. En el algoritmo de divisiones sucesivas, los residuos se ordenan de abajo hacia arriba (LIFO)."
      },
      pista1: "Descompón 13 en suma de potencias menores o iguales a 8: 13 = 8 + 4 + 1.",
      pista2: "Divisiones sucesivas: 13/2=6 (res 1), 6/2=3 (res 0), 3/2=1 (res 1), 1/2=0 (res 1). Leyendo en reversa: 1, 1, 0, 1.",
      explicacion: "13 = 8 (bit 3) + 4 (bit 2) + 0 (bit 1) + 1 (bit 0) → 1101_2.",
      preguntasPolya: {
        comprender: {
          pregunta: "¿Cuál es la mayor potencia de 2 que se puede restar de 13 sin obtener un número negativo?",
          opciones: [
            { texto: "La potencia 2³ = 8.", correcta: true },
            { texto: "La potencia 2⁴ = 16.", correcta: false, feedback: "16 es mayor que 13, por lo que no cabe." },
            { texto: "La potencia 2² = 4.", correcta: false, feedback: "Aunque cabe, existe una potencia mayor disponible (8)." }
          ]
        },
        planear: {
          pregunta: "Tras restar 8 a 13 nos queda 5. ¿Qué potencias forman exactamente 5?",
          opciones: [
            { texto: "La potencia 4 (2²) y la potencia 1 (2⁰).", correcta: true },
            { texto: "La potencia 4 (2²) y la potencia 2 (2¹).", correcta: false, feedback: "4 + 2 sumaría 6, superando a 5." },
            { texto: "Únicamente la potencia 2 (2¹).", correcta: false, feedback: "2 es insuficiente para alcanzar 5." }
          ]
        },
        comprobar: {
          pregunta: "¿Cómo verificamos que 1101 en base 2 es correcto?",
          opciones: [
            { texto: "Multiplicando 1×8 + 1×4 + 0×2 + 1×1 y confirmando que la suma da 13.", correcta: true },
            { texto: "Contando si hay cuatro dígitos en el resultado.", correcta: false, feedback: "Tener 4 dígitos no asegura que los valores sean correctos." },
            { texto: "Dividiendo 13 entre 4 y observando el cociente.", correcta: false, feedback: "La base del sistema binario es 2, no 4." }
          ]
        }
      },
      transferencia: "En lógica de programación, el valor binario 1101 se aplica como máscara AND para encender los canales 3, 2 y 0 de un bus de datos."
    },

    // --- B03: Binario -> Decimal (6 bits) ---
    {
      id: "B03",
      territorio: "binario",
      tipoConversion: "Base 2 -> Base 10",
      dificultad: "Práctica Guiada",
      enunciado: "Transforma el número binario 101101 (base 2) al sistema decimal (base 10) sumando las potencias de 2 correspondientes a cada bit en 1.",
      contextoTecnico: "Decodificación de bloques de 6 bits en algoritmos de codificación Base64.",
      valorEntrada: "101101",
      baseOrigen: 2,
      baseDestino: 10,
      visual: {
        tipo: "bits",
        bits: [1, 0, 1, 1, 0, 1],
        longitud: 6,
        pesos: [32, 16, 8, 4, 2, 1],
        interactivo: true,
        mostrarPesos: false
      },
      formatoRespuesta: "numero",
      respuesta: "45",
      aceptadas: ["45", "45_10", "45d"],
      errorFrecuente: {
        valor: "44",
        mensaje: "Has sumado 32 + 8 + 4 = 44, olvidando sumar el bit menos significativo en la posición 2⁰ = 1."
      },
      pista1: "Asigna los pesos de derecha a izquierda: 1, 2, 4, 8, 16, 32. Identifica cuáles tienen valor 1.",
      pista2: "Los bits activos son: 32 (bit 5), 8 (bit 3), 4 (bit 2) y 1 (bit 0). Suma: 32 + 8 + 4 + 1.",
      explicacion: "1×(32) + 0×(16) + 1×(8) + 1×(4) + 0×(2) + 1×(1) = 32 + 8 + 4 + 1 = 45.",
      preguntasPolya: {
        comprender: {
          pregunta: "¿Cuántos bits componen esta trama y cuál es el peso más alto?",
          opciones: [
            { texto: "6 bits en total, y el peso mayor es 2⁵ = 32.", correcta: true },
            { texto: "5 bits en total, y el peso mayor es 2⁴ = 16.", correcta: false, feedback: "La secuencia 101101 tiene 6 dígitos contados desde la derecha." },
            { texto: "6 bits en total, y el peso mayor es 2⁶ = 64.", correcta: false, feedback: "La posición 6 cuenta desde 0; su exponente es 6 - 1 = 5 (peso 32)." }
          ]
        },
        planear: {
          pregunta: "¿Qué términos se cancelan al multiplicar por cero?",
          opciones: [
            { texto: "Las posiciones con bit 0: la posición 4 (peso 16) y la posición 1 (peso 2).", correcta: true },
            { texto: "Las posiciones de los extremos de la trama.", correcta: false, feedback: "Los extremos tienen bits en 1, por lo que no se cancelan." },
            { texto: "Únicamente la posición del bit menos significativo.", correcta: false, feedback: "El bit menos significativo vale 1 y suma su valor." }
          ]
        },
        comprobar: {
          pregunta: "¿Cómo verificamos que 45 es coherente con el rango de 6 bits?",
          opciones: [
            { texto: "El rango de 6 bits sin signo es de 0 a 63, y 45 se encuentra dentro de ese intervalo.", correcta: true },
            { texto: "Porque 45 es un múltiplo exacto de 6.", correcta: false, feedback: "45 no es múltiplo de 6 ni eso garantiza validez binaria." },
            { texto: "Porque cualquier número mayor a 32 es válido en 6 bits.", correcta: false, feedback: "Valores como 70 superan el límite de 6 bits (63)." }
          ]
        }
      },
      transferencia: "En la codificación Base64 utilizada para transmitir imágenes en páginas web, cada carácter ASCII representa exactamente un bloque de 6 bits."
    },

    // --- B04: Decimal -> Binario (6 bits) ---
    {
      id: "B04",
      territorio: "binario",
      tipoConversion: "Base 10 -> Base 2",
      dificultad: "Práctica Guiada",
      enunciado: "Convierte el valor decimal 50 (base 10) a representación binaria (base 2) usando los bloques de potencia (32, 16, 8, 4, 2, 1).",
      contextoTecnico: "Temporizador de retardo en microsegundos configurado en un puerto de control.",
      valorEntrada: "50",
      baseOrigen: 10,
      baseDestino: 2,
      visual: {
        tipo: "bits",
        bits: [0, 0, 0, 0, 0, 0],
        longitud: 6,
        pesos: [32, 16, 8, 4, 2, 1],
        interactivo: true,
        mostrarPesos: false
      },
      formatoRespuesta: "binario",
      respuesta: "110010",
      aceptadas: ["110010", "0b110010", "110010_2", "110010b"],
      errorFrecuente: {
        valor: "010011",
        mensaje: "Has invertido completamente el orden de los bits. El bit más significativo (peso 32) debe colocarse a la izquierda."
      },
      errorSecundario: {
        valor: "11010",
        mensaje: "Omitiste el cero final en la posición 2⁰ = 1. Los ceros a la derecha son fundamentales para mantener el peso posicional."
      },
      pista1: "Descomposición: 50 = 32 + 16 + 2. Observa qué posiciones se encienden.",
      pista2: "Activa 32 (bit 5), activa 16 (bit 4), apaga 8 y 4, activa 2 (bit 1) y apaga 1 (bit 0).",
      explicacion: "50 = 32 + 16 + 2 → Posiciones activas: bit 5 (32), bit 4 (16), bit 1 (2) → 110010_2.",
      preguntasPolya: {
        comprender: {
          pregunta: "¿Por qué el bit de la extrema derecha (peso 1) debe ser obligatoriamente 0?",
          opciones: [
            { texto: "Porque 50 es un número par y no contiene la unidad impar 2⁰.", correcta: true },
            { texto: "Porque los números mayores a 40 siempre terminan en cero.", correcta: false, feedback: "La paridad no depende de que el número sea mayor a 40." },
            { texto: "Porque la longitud debe ser exactamente un número par de bits.", correcta: false, feedback: "El bit 0 indica paridad, no el conteo de dígitos." }
          ]
        },
        planear: {
          pregunta: "Si restamos 32 y 16 a 50 (50 - 48), ¿cuánto queda por representar?",
          opciones: [
            { texto: "Quedan exactamente 2 unidades, que corresponden a 2¹.", correcta: true },
            { texto: "Quedan 4 unidades, que corresponden a 2².", correcta: false, feedback: "50 - 48 = 2, no 4." },
            { texto: "No queda nada, el número se completó con 32 y 16.", correcta: false, feedback: "32 + 16 = 48, falta representar 2 unidades." }
          ]
        },
        comprobar: {
          pregunta: "¿Cómo verificamos que 110010 equivale a 50 sin rehacer las divisiones?",
          opciones: [
            { texto: "Sumando los pesos de los tres bits en uno: 32 + 16 + 2 = 50.", correcta: true },
            { texto: "Multiplicando 50 por 2 y comprobando que dé 100.", correcta: false, feedback: "Esa operación calcula el doble, no verifica la trama binaria." },
            { texto: "Verificando que la cantidad de ceros sea igual a la de unos.", correcta: false, feedback: "La igualdad de ceros y unos es una coincidencia, no una prueba." }
          ]
        }
      },
      transferencia: "En moduladores de ancho de pulso (PWM) de robótica escolar, el registro 110010 establece una potencia del 78% (50/64) en motores DC."
    },

    // --- B05: Binario -> Decimal (8 bits) ---
    {
      id: "B05",
      territorio: "binario",
      tipoConversion: "Base 2 -> Base 10",
      dificultad: "Desafío de Bits",
      enunciado: "En un byte de 8 bits se tiene el patrón binario 11001000 (base 2). ¿Qué número decimal (base 10) representa?",
      contextoTecnico: "Código de estado HTTP devuelto por un servidor web (ej. 200 OK).",
      valorEntrada: "11001000",
      baseOrigen: 2,
      baseDestino: 10,
      visual: {
        tipo: "bits",
        bits: [1, 1, 0, 0, 1, 0, 0, 0],
        longitud: 8,
        pesos: [128, 64, 32, 16, 8, 4, 2, 1],
        interactivo: true,
        mostrarPesos: false
      },
      formatoRespuesta: "numero",
      respuesta: "200",
      aceptadas: ["200", "200_10", "200d"],
      errorFrecuente: {
        valor: "192",
        mensaje: "Has sumado únicamente 128 + 64 = 192, olvidando el bit encendido en la posición 2³ = 8."
      },
      pista1: "Un byte completo tiene pesos: 128, 64, 32, 16, 8, 4, 2, 1. Identifica los bits en 1.",
      pista2: "Bits encendidos: posición 7 (128), posición 6 (64) y posición 3 (8). Suma: 128 + 64 + 8.",
      explicacion: "1×(128) + 1×(64) + 0×(32) + 0×(16) + 1×(8) + 0×(4) + 0×(2) + 0×(1) = 128 + 64 + 8 = 200.",
      preguntasPolya: {
        comprender: {
          pregunta: "¿Por qué los tres bits de la derecha (000) no alteran el valor decimal?",
          opciones: [
            { texto: "Porque cualquier número multiplicado por cero resulta en cero.", correcta: true },
            { texto: "Porque son bits de relleno sin significado en el byte.", correcta: false, feedback: "En un byte todos los bits tienen significado posicional." },
            { texto: "Porque están ubicados en la parte menos importante de la memoria.", correcta: false, feedback: "Aunque son menos significativos, si valieran 1 sí sumarían." }
          ]
        },
        planear: {
          pregunta: "¿Cuál es la estrategia más rápida para sumar los tres pesos activos?",
          opciones: [
            { texto: "Sumar primero 128 + 64 = 192, y luego añadir 8 para alcanzar 200.", correcta: true },
            { texto: "Restar 255 menos los pesos de los ceros.", correcta: false, feedback: "Restar 5 potencias es más largo que sumar 3 términos." },
            { texto: "Convertir primero a hexadecimal y luego multiplicar por 16.", correcta: false, feedback: "Añade un paso intermedio innecesario para este cálculo." }
          ]
        },
        comprobar: {
          pregunta: "¿Cómo confirmamos que el número 200 cabe exactamente en un byte sin signo?",
          opciones: [
            { texto: "Porque un byte sin signo admite valores desde 0 hasta 255 (2⁸ - 1).", correcta: true },
            { texto: "Porque 200 es divisible exactamente entre 8.", correcta: false, feedback: "La divisibilidad entre 8 no define el límite del byte." },
            { texto: "Porque tiene exactamente tres unos en su estructura.", correcta: false, feedback: "La cantidad de unos no limita el valor máximo." }
          ]
        }
      },
      transferencia: "En desarrollo web backend, el código 200 en binario (11001000) viaja en la cabecera de respuesta HTTP indicando que una petición fue exitosa."
    },

    // --- B06: Decimal -> Binario (8 bits) ---
    {
      id: "B06",
      territorio: "binario",
      tipoConversion: "Base 10 -> Base 2",
      dificultad: "Desafío de Bits",
      enunciado: "El valor máximo sin signo de un byte (11111111 en base 2) es 255. Convierte el número decimal 170 (base 10) a binario de 8 bits (base 2).",
      contextoTecnico: "Patrón de prueba alternado de memoria RAM (walking ones / test de integridad).",
      valorEntrada: "170",
      baseOrigen: 10,
      baseDestino: 2,
      visual: {
        tipo: "bits",
        bits: [0, 0, 0, 0, 0, 0, 0, 0],
        longitud: 8,
        pesos: [128, 64, 32, 16, 8, 4, 2, 1],
        interactivo: true,
        mostrarPesos: false
      },
      formatoRespuesta: "binario",
      respuesta: "10101010",
      aceptadas: ["10101010", "0b10101010", "10101010_2", "10101010b"],
      errorFrecuente: {
        valor: "01010101",
        mensaje: "Has invertido los unos y los ceros formando el complemento a 1 (que equivale al decimal 85). Revisa qué potencias suman exactamente 170."
      },
      pista1: "Descompón 170 en potencias pares de 2: 170 = 128 + 32 + 8 + 2.",
      pista2: "Observa el patrón alternado: enciende las posiciones 7 (128), 5 (32), 3 (8) y 1 (2). Deja en 0 las posiciones pares.",
      explicacion: "170 = 128 + 32 + 8 + 2 → Posiciones activas: bit 7, bit 5, bit 3, bit 1 → 10101010_2.",
      preguntasPolya: {
        comprender: {
          pregunta: "¿Qué particularidad geométrica presenta la cadena binaria de 170?",
          opciones: [
            { texto: "Forma un patrón perfectamente alternado de bits: uno, cero, uno, cero...", correcta: true },
            { texto: "Contiene todos sus bits en nivel lógico 1.", correcta: false, feedback: "11111111 corresponde a 255, no a 170." },
            { texto: "Está compuesta únicamente por potencias impares de dos.", correcta: false, feedback: "Todas las potencias de dos son números pares, excepto 2⁰." }
          ]
        },
        planear: {
          pregunta: "Si restamos la potencia mayor (170 - 128 = 42), ¿qué potencias forman 42?",
          opciones: [
            { texto: "32 + 8 + 2 = 42.", correcta: true },
            { texto: "32 + 16 + 2 = 50.", correcta: false, feedback: "Supera los 42 requeridos." },
            { texto: "16 + 8 + 4 = 28.", correcta: false, feedback: "Es inferior a los 42 requeridos." }
          ]
        },
        comprobar: {
          pregunta: "¿Por qué el patrón complementario 01010101 suma exactamente 85?",
          opciones: [
            { texto: "Porque 170 + 85 = 255 (el total de todos los bits encendidos en un byte).", correcta: true },
            { texto: "Porque 85 es la mitad exacta de 170.", correcta: false, feedback: "La mitad de 170 es 85, pero la relación de complemento sumatorio da 255." },
            { texto: "Porque al invertir los bits se divide la base entre dos.", correcta: false, feedback: "Invertir los bits no divide entre dos, calcula el complemento a base." }
          ]
        }
      },
      transferencia: "El patrón 10101010 (en hexadecimal 0xAA) se utiliza en pruebas de diagnóstico de hardware para verificar que ninguna pista de datos contigua esté en cortocircuito."
    }
  ]
};
