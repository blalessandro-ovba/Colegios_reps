# Plan Técnico de Arquitectura — «Código en Misión: Transformación de Sistemas Numéricos»

**Plataforma Web Educativa de Pensamiento Computacional**  
**Institución:** Unidad Educativa Fiscomisional «Bernabé de Larraúl» (Fundada en 1988, Fe y Alegría Ecuador)  
**Destinatarios:** Estudiantes de 16 años — 1.º de Bachillerato Técnico en Desarrollo de Software  
**Enfoque Curricular:** Transformación algorítmica entre sistemas numéricos (Binario, Octal, Decimal, Hexadecimal) y conversiones directas entre potencias de 2 por agrupación de bits.

---

## 1. Estructura Exacta de Carpetas y Archivos

Cada archivo del proyecto cumple una responsabilidad única, clara y delimitada:

```
Proyecto taller/
├── index.html            # La aplicación completa autónoma ejecutable con doble clic sin servidor ni Internet.
├── AGENTS.md             # Manual de reglas estrictas, privacidad, tecnologías y protocolo de trabajo del agente.
├── css/
│   ├── fuentes.css       # Carga local de las familias tipográficas Barlow Condensed y Poppins en formato WOFF2.
│   ├── tokens.css        # Variables CSS (:root) de identidad institucional, paleta de bases numéricas y espaciados.
│   ├── base.css          # Estilos globales, normalización accesible, foco visible y diseño fluido responsive.
│   └── componentes.css   # Estilos de bits conmutables LED, agrupadores visuales, consola de depuración y tarjetas.
├── js/
│   ├── iconos.js         # Insumo protegido que provee los 83 iconos vectoriales de Lucide vía MM.icono().
│   ├── datos.js          # Banco pedagógico inmutable de retos, pistas graduadas, desgloses y retroalimentación.
│   ├── estado.js         # Memoria de sesión volátil (window.MM.estado) y métodos de mutación y reinicio en RAM.
│   ├── conversor.js      # Algoritmos puros de conversión (divisiones sucesivas, notación posicional y agrupación).
│   ├── utilidades.js     # Helpers visuales, síntesis de voz local accesible y formateadores de cadenas binarias.
│   ├── gamificacion.js   # Gestión de XP formativo, cálculo de porcentaje de dominio e insignias por evidencia.
│   ├── mision.js         # Controlador de la secuencia de retos paso a paso (Comprensión, Plan, Ejecución, Verificación).
│   └── app.js            # Inicialización global, enrutador por hash (#), gestión de vistas y despacho de eventos.
├── assets/
│   ├── marca/            # Emblemas institucionales: feyalegria-corazon.png y escudo-bernabe-larraul.png.
│   ├── fuentes/          # Archivos binarios tipográficos locales WOFF2 con licencia abierta OFL.
│   ├── iconos/           # Archivos SVG individuales de referencia de la librería Lucide.
│   └── insignias/        # Insignias vectoriales de reconocimiento formativo.
└── docs/
    ├── plan-tecnico.md             # Este documento de arquitectura técnica y decisiones de diseño.
    ├── especificacion-pedagogica.md # Mapeo curricular, momentos pedagógicos y desglose didáctico.
    └── bitacora-vibe-coding.md     # Registro histórico de tareas, prompts, pruebas y validaciones docentes.
```

---

## 2. Orden de Carga de Scripts Clásicos en `index.html`

Los scripts se cargan al final del `<body>` mediante etiquetas clásicas `<script src="..."></script>` bajo el espacio de nombres global unificado `window.MM` (*Misión Matemática / Código en Misión*). El orden estricto y su justificación técnica de dependencias es:

```html
<!-- 1. Catálogo vectorial base (no depende de nada) -->
<script src="js/iconos.js"></script>

<!-- 2. Algoritmos puros matemáticos (funciones puras sin dependencias de estado ni DOM) -->
<script src="js/conversor.js"></script>

<!-- 3. Banco de datos estático (alimenta los retos y puede usar el conversor para verificaciones) -->
<script src="js/datos.js"></script>

<!-- 4. Estado reactivo en memoria RAM (gestiona la reactividad central de la sesión) -->
<script src="js/estado.js"></script>

<!-- 5. Utilidades y accesibilidad (asistencia auditiva, formateo y helpers del DOM) -->
<script src="js/utilidades.js"></script>

<!-- 6. Gamificación formativa (lee y actualiza el estado: XP, dominio e insignias) -->
<script src="js/gamificacion.js"></script>

<!-- 7. Controlador de misiones (depende de datos, conversor, estado y gamificación) -->
<script src="js/mision.js"></script>

<!-- 8. Orquestador de la aplicación (enrutador, escuchadores de eventos y arranque) -->
<script src="js/app.js"></script>
```

### Justificación técnica del orden:
- **`iconos.js` primero:** Asegura que cualquier componente renderizado por los módulos posteriores tenga disponible la función `MM.icono()`.
- **`conversor.js` antes de la lógica:** Permite que las rutinas de validación de datos o retos puedan invocar algoritmos puros de conversión sin retrasos de inicialización.
- **`datos.js` y `estado.js` antes de los controladores:** `estado.js` define la estructura central `MM.estado`. Los controladores (`mision.js`, `gamificacion.js`) requieren que el contenedor de datos y el estado existan en memoria antes de ejecutarse.
- **`app.js` estrictamente al final:** Es el pegamento del sistema. Lee el hash actual de la URL, enlaza los eventos de teclado/mouse, e invoca el arranque (`MM.app.iniciar()`) una vez que todos los módulos anteriores están instanciados en `window.MM`.

---

## 3. Navegación por Anclas (Hash Routing) y Reinicio Limpio

La aplicación implementa un enrutador basado en el evento nativo `window.addEventListener('hashchange', ...)` que no requiere servidor web ni altera el historial de navegación de forma invasiva.

### Mapa de rutas:
- `#/inicio`: Pantalla de bienvenida con la identidad institucional, presentación de «NEXO-88» y selección de modo (Estándar o Laboratorio).
- `#/mapa`: Tablero general de selección de misiones de transformación numérica con indicadores de progreso.
- `#/mision/binario`: Misión 1 — Transformación Binario $\leftrightarrow$ Decimal (pesos ponderados y divisiones sucesivas por 2).
- `#/mision/octal`: Misión 2 — Transformación Octal $\leftrightarrow$ Binario / Decimal (agrupación de 3 bits y divisiones por 8).
- `#/mision/hexadecimal`: Misión 3 — Transformación Hexadecimal $\leftrightarrow$ Binario / Decimal (agrupación de 4 bits / nibbles, símbolos $A-F$).
- `#/mision/multibase`: Misión 4 — El Hiper-Puente de potencias de 2 (Octal $\leftrightarrow$ Hexadecimal directo mediante puente binario).
- `#/avance`: Consola de telemetría personal del estudiante (dominio conceptual, XP acumulado y desglose de insignias).
- `#/ayuda`: Manual técnico de referencia rápida (tabla de potencias, atajos de teclado y accesibilidad).

### Mecanismo de reinicio limpio al recargar:
1. Al cargar la página (`window.addEventListener('DOMContentLoaded', ...)`), la aplicación redirige forzosamente el hash a `#/inicio`.
2. Se ejecuta `MM.estado.reiniciarTodo()`, inicializando el estado en memoria RAM a sus valores predeterminados (0 XP, arrays limpios).
3. Al cerrar la pestaña o pulsar `F5`, toda la memoria de variables de JavaScript se destruye de forma instantánea y nativa por el recolector de basura del navegador. No queda ningún residuo en disco ni en almacenamiento web.

---

## 4. Contrato de Datos (`js/datos.js`) y Estructura en Memoria (`js/estado.js`)

### 4.1 Contrato de cada reto en `js/datos.js`
Cada ítem o ejercicio dentro del banco de datos pedagógico se adhiere a este contrato formal de objeto JavaScript:

```javascript
{
  id: "BIN-DEC-01",
  territorio: "binario", // "binario" | "octal" | "hexadecimal" | "multibase"
  tipoConversion: "binario-a-decimal", // "decimal-a-binario" | "binario-a-octal" | "octal-a-binario" | etc.
  dificultad: "esencial", // "esencial" | "intermedio" | "desafio"
  enunciado: "Una tarjeta controladora reporta el registro binario 00101101_2. ¿Cuál es su valor equivalente en base decimal?",
  contextoTecnico: "Lectura de estado en un puerto de entrada de 8 bits (GPIO).",
  valorEntrada: "00101101",
  baseOrigen: 2,
  baseDestino: 10,
  visualSVG: "tablero-8bits", // Identificador de plantilla gráfica interactiva
  formatoRespuesta: "numero", // "numero" | "texto" | "opcion-multiple" | "bits-interactivos"
  respuesta: "45",
  aceptadas: ["45", "45_10", "45d"],
  errorFrecuente: {
    valor: "90",
    explicacion: "Has sumado potencias desplazadas una posición a la izquierda. Verifica que el bit de la derecha tiene peso 2^0 = 1."
  },
  pista1: "Multiplica cada bit por su peso ponderado correspondiente: 32 + 8 + 4 + 1.",
  pista2: "Activa los bits en el tablero interactivo para observar la acumulación de potencias.",
  explicacion: "Procedimiento: 1*(32) + 0*(16) + 1*(8) + 1*(4) + 0*(2) + 1*(1) = 32 + 8 + 4 + 1 = 45.",
  preguntasPolya: {
    comprender: "¿Cuántos bits están encendidos en nivel lógico 1?",
    planear: "¿Cuál es la potencia de dos correspondiente a la posición más significativa con valor 1?",
    comprobar: "¿La suma de las potencias activadas produce un número impar al terminar en 1?"
  },
  transferencia: "¿Qué ocurriría con el valor si encendemos el bit más significativo (2^7 = 128)?"
}
```

### 4.2 Estructura de `MM.estado` en memoria RAM (`js/estado.js`)
```javascript
window.MM = window.MM || {};

MM.estado = {
  // Navegación actual
  rutaActual: "#/inicio",
  misionActiva: null,
  indiceRetoActual: 0,

  // Datos del estudiante (100 % anónimos)
  sesion: {
    alias: "DevStudent",
    modoOscuro: false,
    lectorVozActivo: false
  },

  // Registro del tablero interactivo (8 bits: LSB a la derecha)
  bitsControlador: [0, 0, 0, 0, 0, 0, 0, 0],

  // Puntuación y progreso formativo (se reinicia al recargar)
  progreso: {
    xp: 0,
    retosCompletados: [],
    pistasSolicitadasPorReto: {},
    intentosPorReto: {},
    dominioBases: {
      binario: 0,      // 0 a 100 %
      octal: 0,        // 0 a 100 %
      hexadecimal: 0,  // 0 a 100 %
      multibase: 0     // 0 a 100 %
    },
    insigniasGanadas: [] // Array de IDs de insignias obtenidas
  }
};
```

---

## 5. Arquitectura de Diseño Interactivo y Sentido de Pertenencia

### 5.1 Paleta Institucional y Técnica Juvenil
Diseñada para estudiantes de 16 años de la especialidad de desarrollo de software, combinando sobriedad institucional con un entorno tipo IDE/Terminal de ingeniería:

```css
:root {
  /* Identidad Institucional Oficial */
  --color-feyalegria: #D5001C;        /* Rojo Corazón oficial Fe y Alegría */
  --color-feyalegria-dark: #A80016;   /* Rojo intenso para estados activos/hover */
  --color-bernabecinta: #003399;      /* Azul Cinta heráldica U.E.F. «Bernabé de Larraúl» */
  --color-bernabecinta-dark: #002266; /* Azul profundo institucional */
  
  /* Degradado Identitario del Escudo */
  --gradiente-institucional: linear-gradient(135deg, #D5001C 0%, #003399 100%);
  --gradiente-terminal: linear-gradient(180deg, #111827 0%, #1F2937 100%);

  /* Paleta Técnica de Sistemas Numéricos */
  --base-binario: #00E5FF;     /* Cian neón — bits, pulsos lógicos y transistores */
  --base-octal: #00E676;       /* Verde consola — permisos UNIX y tríos de bits */
  --base-decimal: #FFB300;     /* Ámbar técnico — sistema de referencia humano */
  --base-hexadecimal: #D500F9; /* Púrpura neón — direccionamiento y código de color web */

  /* Retroalimentación Formativa (No Punitiva) */
  --estado-acierto: #00C853;  /* Verde confirmación algorítmica */
  --estado-revision: #FF9100; /* Ocre para ajustes de procedimiento */
  --estado-pista: #2979FF;    /* Azul para pistas y andamiaje */

  /* Superficies (Modo Estándar / Claro) */
  --bg-principal: #F4F6F9;
  --bg-tarjeta: #FFFFFF;
  --borde-suave: #E2E8F0;
  --texto-principal: #0F172A;
  --texto-secundario: #475569;

  /* Modo Laboratorio Oscuro (Opcional) */
  --dark-bg-principal: #0B0F19;
  --dark-bg-tarjeta: #151D2E;
  --dark-borde-suave: #26354A;
  --dark-texto-principal: #F8FAFC;
  --dark-texto-secundario: #94A3B8;
}
```

### 5.2 Emblemas Institucionales y Copiloto «NEXO-88»
- **Cabecera Institucional:**
  - Contenedor simétrico con soporte para el **Corazón oficial de Fe y Alegría Ecuador** a la izquierda y el **Escudo de la U.E.F. «Bernabé de Larraúl» (Fundada en 1988)** a la derecha.
  - Subtítulo tipográfico en *Barlow Condensed*: «Bachillerato Técnico en Desarrollo de Software · 1.º BT».
  - Tratamiento mediante `object-fit: contain` con fondos con alto contraste para preservar la nitidez de los escudos sin distorsión.
- **Copiloto Geométrico «NEXO-88»:**
  - Personaje conceptual y tutor algorítmico nombrado en conmemoración al año de fundación del colegio (**1988**).
  - Estructurado como un nodo geométrico poligonal estilo *wireframe* vectorial (en SVG) que rota sutilmente según el estado del reto (modo reposo, analizando, celebrando acierto algorítmico).
  - Emite mensajes breves, motivadores y con rigor técnico de programación.

### 5.3 Microinteracciones de Ingeniería de Software (Sin librerías)
- **Interruptores de bits clicables (LED Switches):**
  - Módulos de 8 bits donde cada interruptor es un elemento accesible por teclado (`<button role="switch">`).
  - Al alternar entre 0 y 1, el elemento experimenta una transición CSS suave con un resplandor LED (`box-shadow: 0 0 12px var(--base-binario)`).
- **Llaves interactivas de agrupación de bits:**
  - En las misiones de Octal y Hexadecimal, los bits se agrupan visualmente bajo corchetes o llaves SVG coloreadas con animaciones de contracción/expansión que muestran cómo 3 bits forman 1 dígito octal y 4 bits forman 1 dígito hexadecimal.
- **Tarjetas con elevación y brillo de borde:**
  - Efecto de borde iluminado mediante CSS pseudo-elementos (`::before` con gradiente dinámico) al pasar el cursor o recibir el foco del teclado.
- **Anillos de progreso circulares:**
  - Indicadores de dominio en SVG mediante la propiedad `stroke-dasharray` y `stroke-dashoffset` calculados matemáticamente en tiempo de ejecución.
- **Modo Laboratorio Oscuro:**
  - Alternador accesible en la cabecera que activa la clase `.modo-laboratorio` en `<body>`, ofreciendo una experiencia visual idéntica a los entornos de desarrollo profesionales (IDE).

### 5.4 Adaptabilidad Fluida Responsive
- **Celular (360 px):** Tablero de bits en disposición de 2 filas de 4 bits o scroll horizontal contenido; navegación inferior fija tipo barra de herramientas accesible con objetivos táctiles de 48 × 48 px.
- **Tablet (768 px):** Tablero de 8 bits horizontal completo; disposición en cuadrícula de 2 columnas para el enunciado y el simulador de cálculo.
- **Laptop (1280 px):** Panel lateral de control con telemetría de bits y consola central de depuración algorítmica.
- **Pizarra Digital de Aula (1920 px):** Escala ampliada con tipografía de alto impacto, modos de alto contraste para visibilidad a distancia y soporte táctil multitáctil para demostración colectiva docente.

---

## 6. Riesgos Técnicos Bajo `file:///` y Medidas Preventivas

| Riesgo Técnico en `file:///` | Causa en Navegadores Modernos | Medida Preventiva Implementada |
|---|---|---|
| **Bloqueo de Módulos ES (`import`/`export`)** | CORS restringe la carga asíncrona de scripts en orígenes locales tratados como opacos (`null`). | Arquitectura clásica de scripts secuenciales con un único namespace global `window.MM`. |
| **Fallo en peticiones `fetch()` locales** | Bloqueo estricto de lectura de archivos locales `.json` o `.html` vía XMLHttpRequest o Fetch API. | El banco de ítems se almacena directamente como estructuras de datos nativas en `js/datos.js`. |
| **Invisibilidad de iconos SVG externos** | Chrome/Edge bloquea el uso de `<use href="iconos.svg#id">` bajo el protocolo de archivos locales. | Catálogo `js/iconos.js` que inyecta los SVGs en línea directamente en el DOM mediante cadenas de texto y `innerHTML`. |
| **Fuentes tipográficas no renderizadas** | Rutas absolutas o restricciones MIME locales de fuentes remotas. | Tipografías locales en `assets/fuentes/` referenciadas con rutas relativas locales en `css/fuentes.css` en formato estándar WOFF2. |
| **Pérdida de privacidad en laboratorios** | Persistencia accidental de respuestas o identificadores entre distintos turnos de estudiantes. | Ausencia total de `localStorage`, `sessionStorage` o cookies. La memoria de sesión se destruye automáticamente al cerrar o recargar. |

---

## 7. Cinco Decisiones Clave de Diseño para Confirmación Docente

Antes de proceder a la construcción de las hojas de estilo y módulos de código, el equipo docente debe validar:

1. **Rango numérico de los ejercicios:** ¿Desean restringir los cálculos a valores representables en **1 byte (0 a 255 decimal, 8 bits)** para las primeras misiones, o incluimos desafíos avanzados con palabras de **16 bits (0 a 65535, 4 dígitos hex)**?
2. **Representación de prefijos de bases numéricas:** En el ámbito de desarrollo de software existen dos convenciones comunes: notación matemática de subíndice ($1011_2$, $75_8$, $2F_{16}$) o notación de código (`0b1011`, `0o75`, `0x2F`). ¿Prefieren mostrar ambas combinadas o priorizar una de ellas en los enunciados?
3. **Mecanismo de respuesta en el simulador:** ¿Prefieren que en las misiones iniciales los estudiantes puedan resolver haciendo clic directo sobre los interruptores del tablero de bits, o que siempre deban escribir la respuesta en una casilla de texto validada?
4. **Nivel de detalle de las preguntas Pólya:** ¿Desean que los 4 pasos de Pólya (Comprender, Planear, Ejecutar, Comprobar) sean obligatorios para avanzar en cada reto, o que se desplieguen como andamiaje interactivo opcional cuando el estudiante requiere orientación?
5. **Formato de los emblemas institucionales:** Si el equipo no cuenta de inmediato con los archivos finales `feyalegria-corazon.png` y `escudo-bernabe-larraul.png`, ¿aprueban que la aplicación inicie con escudos vectoriales heráldicos de alta fidelidad en SVG para que puedan reemplazarlos luego con un simple copiado y pegado?
