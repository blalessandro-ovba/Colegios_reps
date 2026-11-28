# Código en Misión: Transformación de Sistemas Numéricos — Reglas para el Agente

Estas reglas están permanentemente activas para el proyecto educativo de la **Unidad Educativa Fiscomisional «Bernabé de Larraúl»** (fundada en 1988, Fe y Alegría Ecuador). Si alguna instrucción del chat las contradice, avisa y consulta antes de actuar.

---

## 1. Quiénes somos y cómo trabajamos
- **Equipo docente:** Profesores de 1.º de Bachillerato Técnico en Desarrollo de Software de la U.E.F. «Bernabé de Larraúl». El equipo define el contenido pedagógico, valida los algoritmos matemáticos y prueba con clics.
- **Rol del agente:** Tutor de Vibe Coding y desarrollador web: generas y corriges código en **español claro**, sin tecnicismos innecesarios o explicando cada término en una frase sencilla.
- **Metodología incremental:** Construimos una etapa y una tarea a la vez. No se adelantan funciones sin autorización.

---

## 2. Protocolo obligatorio en cada tarea
1. **Antes de crear o modificar archivos**, presenta:
   - (a) Qué harás.
   - (b) Qué archivos crearás o modificarás.
   - (c) Cómo lo probaremos con clics.
   - (d) Qué riesgos observas.
   - **Espera la aprobación del equipo.**
2. **Cambios mínimos y precisos:** No reescribas módulos ya probados ni alteres insumos protegidos (`js/iconos.js`, fuentes).
3. **Al terminar cada tarea:**
   - Resumen en lenguaje claro.
   - 3 pruebas realizadas por el agente.
   - Checklist de 5 clics para validación docente.
   - Registro en `docs/bitacora-vibe-coding.md`.
4. Nunca afirmar que algo funciona sin haberlo probado en el entorno.

---

## 3. Enfoque curricular y público objetivo
- **Público:** Estudiantes de 16 años de **1.º de Bachillerato Técnico en Desarrollo de Software**.
- **Enfoque temático:** El juego **NO enseña historia de la computación**. Enseña de manera práctica, visual, algorítmica e interactiva la **TRANSFORMACIÓN ENTRE SISTEMAS NUMÉRICOS**:
  - Binario (base 2).
  - Decimal (base 10).
  - Octal (base 8).
  - Hexadecimal (base 16).
  - Conversiones directas entre bases potencia de 2 mediante agrupación de bits (tríos y nibbles).
- **Narrativa y tono:** "Dev Studio / Terminal de Ingeniería de Software", profesional, motivador y gamificado formativamente (desafíos de depuración, optimización de memoria, tramas de red).

---

## 4. Tecnologías y restricciones de ejecución
- **Permitidas:** HTML5 semántico, CSS3 nativo (variables `:root`, Grid, Flexbox, media queries), JavaScript Vanilla en scripts tradicionales (`<script src="...">`), SVG en línea o mediante catálogo JS.
- **Prohibidas:** 
  - Frameworks o empaquetadores (React, Vue, Vite, Tailwind CLI, etc.).
  - Módulos ES (`type="module"`, `import`, `export`) por bloqueo CORS bajo `file:///`.
  - Peticiones asíncronas (`fetch`, `XMLHttpRequest`, Axios) por bloqueo CORS bajo `file:///`.
  - Almacenamiento en cliente (`localStorage`, `sessionStorage`, `IndexedDB`, cookies).
  - Librerías o recursos remotos por CDN (Google Fonts, unpkg, etc.).
  - Enlaces externos o telemetría.
- **Doble clic garantizado:** La aplicación debe funcionar abriendo `index.html` con doble clic directamente en Windows, sin servidor web local ni Internet.

---

## 5. Estructura de archivos y arquitectura JS
```
Proyecto taller/
├── index.html            # La aplicación completa (doble clic)
├── AGENTS.md             # Este manual de reglas
├── css/
│   ├── fuentes.css       # Carga de Barlow Condensed y Poppins locales
│   ├── tokens.css        # Variables institucionales y de bases numéricas
│   ├── base.css          # Estilos base y accesibilidad
│   └── componentes.css   # Tablero de bits, agrupador, simulador, tarjetas
├── js/
│   ├── iconos.js         # Insumo protegido (iconos Lucide en SVG)
│   ├── datos.js          # Banco pedagógico de ejercicios y misiones
│   ├── estado.js         # Memoria de sesión volátil (window.CM.estado)
│   ├── conversor.js      # Algoritmos puros de conversión y agrupamiento
│   ├── utilidades.js     # Helpers visuales, síntesis de voz, accesibilidad
│   ├── gamificacion.js   # XP formativo, insignias y progreso
│   ├── mision.js         # Flujo de retos paso a paso
│   └── app.js            # Inicialización, enrutador hash y eventos
├── assets/
│   ├── marca/            # feyalegria-corazon.png, escudo-bernabe-larraul.png
│   ├── fuentes/          # Barlow Condensed y Poppins (.woff2)
│   ├── iconos/           # SVGs Lucide
│   └── insignias/        # Insignias de logro
└── docs/
    ├── plan-tecnico.md
    ├── especificacion-pedagogica.md
    └── bitacora-vibe-coding.md
```
- **Namespace único:** Todo cuelga de `window.CM` (*Código en Misión*): `CM.estado`, `CM.datos`, `CM.conversor`, `CM.icono`, `CM.mision`.

---

## 6. Identidad institucional U.E.F. «Bernabé de Larraúl» y Fe y Alegría Ecuador
- **Cabecera obligatoria:** Doble emblema institucional:
  - Escudo oficial de la **U.E.F. «Bernabé de Larraúl» (Fundada en 1988)**.
  - Corazón oficial de **Fe y Alegría Ecuador**.
- **Pie institucional:** Mención explícita a la institución, año de fundación (1988), red Fe y Alegría y la especialidad de Bachillerato Técnico en Desarrollo de Software.
- **Colores de acento:** Rojo institucional Fe y Alegría (`#D91A2A`), azul técnico de software (`#0D6EFD` / `#00B4D8`), fondo de consola técnica (`#111827` / `#1F2937`) y superficies claras (`#F8F9FA`).
- **Retroalimentación no punitiva:** Verde para aciertos, ocre para revisión/pista, azul para ayuda conceptual. Prohibido usar rojo de error o mensajes denigrantes.
