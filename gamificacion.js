/* ==========================================================================
   js/gamificacion.js — Gamificación Formativa y Reconocimiento Pedagógico
   Unidad Educativa Fiscomisional «Bernabé de Larraúl» · Fe y Alegría Ecuador
   ========================================================================== */

window.MM = window.MM || {};

MM.gamificacion = {
  // Catálogo de insignias formativas de ingeniería de software
  insignias: [
    {
      id: "bit-master",
      nombre: "Maestro del Silicio",
      criterio: "Completar la Misión 1 (Binario ↔ Decimal)",
      icono: "cpu",
      color: "var(--base-binario)"
    },
    {
      id: "octal-optimizer",
      nombre: "Estratega de Tríos",
      criterio: "Dominar la agrupación de 3 bits en la Misión 2",
      icono: "terminal",
      color: "var(--base-octal)"
    },
    {
      id: "nibble-hacker",
      nombre: "Arquitecto del Nibble",
      criterio: "Resolver conversiones hexadecimales en la Misión 3",
      icono: "code",
      color: "var(--base-hexadecimal)"
    },
    {
      id: "potencia-puente",
      nombre: "Ingeniero del Hiper-Puente",
      criterio: "Transformar entre Octal y Hexadecimal sin pasar por base 10",
      icono: "zap",
      color: "var(--color-bernabecinta)"
    }
  ],

  /**
   * Evalúa y asigna insignias formativas basadas en el progreso actual en RAM
   */
  comprobarInsignias: function() {
    var estado = MM.estado;
    var nuevas = [];

    if (estado.dominioTerritorios.binario >= 100 && !estado.insigniasGanadas.includes("bit-master")) {
      estado.insigniasGanadas.push("bit-master");
      nuevas.push("bit-master");
    }
    if (estado.dominioTerritorios.octal >= 100 && !estado.insigniasGanadas.includes("octal-optimizer")) {
      estado.insigniasGanadas.push("octal-optimizer");
      nuevas.push("octal-optimizer");
    }
    if (estado.dominioTerritorios.hexadecimal >= 100 && !estado.insigniasGanadas.includes("nibble-hacker")) {
      estado.insigniasGanadas.push("nibble-hacker");
      nuevas.push("nibble-hacker");
    }
    if (estado.dominioTerritorios.multibase >= 100 && !estado.insigniasGanadas.includes("potencia-puente")) {
      estado.insigniasGanadas.push("potencia-puente");
      nuevas.push("potencia-puente");
    }

    return nuevas;
  },

  /**
   * Retorna el resumen consolidado de experiencia y dominio
   */
  obtenerEstadisticas: function() {
    var dom = MM.estado.dominioTerritorios;
    var promedioDominio = Math.round((dom.binario + dom.octal + dom.hexadecimal + dom.multibase) / 4);

    return {
      xp: MM.estado.xp,
      retosCompletados: MM.estado.retosCompletados.length,
      promedioDominio: promedioDominio,
      insignias: MM.estado.insigniasGanadas
    };
  }
};
