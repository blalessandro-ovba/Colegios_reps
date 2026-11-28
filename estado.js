/* ==========================================================================
   js/estado.js — Memoria de Sesión Volátil en RAM (Sin almacenamiento)
   Unidad Educativa Fiscomisional «Bernabé de Larraúl» · Fe y Alegría Ecuador
   Privacidad absoluta: todo se destruye al recargar o cerrar la pestaña
   ========================================================================== */

window.MM = window.MM || {};

MM.estado = {
  // Navegación y vista activa
  rutaActual: "#/inicio",
  territorioActivo: "binario",
  indiceRetoActivo: 0,
  modoLaboratorio: false,
  lectorVozHabilitado: false,

  // Tablero de 8 bits interactivo (índices 0 = bit 7 a 7 = bit 0)
  bitsTablero: [0, 0, 0, 0, 0, 0, 0, 0],

  // Puntuación y progreso pedagógico formativo
  xp: 0,
  retosCompletados: [],
  pistasUsadas: {},
  intentosPorReto: {},
  dominioTerritorios: {
    binario: 0,
    octal: 0,
    hexadecimal: 0,
    multibase: 0
  },
  insigniasGanadas: [],

  /**
   * Conmuta el valor lógico de un bit en el tablero (0 <-> 1)
   */
  conmutarBit: function(indice) {
    if (indice >= 0 && indice < 8) {
      this.bitsTablero[indice] = this.bitsTablero[indice] === 0 ? 1 : 0;
      return this.obtenerTotalesTablero();
    }
    return null;
  },

  /**
   * Establece todos los bits del tablero a 0
   */
  limpiarTablero: function() {
    this.bitsTablero = [0, 0, 0, 0, 0, 0, 0, 0];
    return this.obtenerTotalesTablero();
  },

  /**
   * Carga una cadena binaria directamente en los 8 bits del tablero
   */
  cargarCadenaEnTablero: function(cadenaBinaria) {
    var limpia = String(cadenaBinaria).replace(/[^01]/g, "").padStart(8, "0").slice(-8);
    for (var i = 0; i < 8; i++) {
      this.bitsTablero[i] = parseInt(limpia.charAt(i), 10);
    }
    return this.obtenerTotalesTablero();
  },

  /**
   * Calcula en tiempo real las representaciones del byte activo
   */
  obtenerTotalesTablero: function() {
    var cadena = this.bitsTablero.join("");
    var dec = parseInt(cadena, 2);
    var oct = dec.toString(8);
    var hex = dec.toString(16).toUpperCase();

    return {
      binario: cadena,
      decimal: dec,
      octal: oct,
      hexadecimal: hex
    };
  },

  /**
   * Suma puntos de experiencia formativa
   */
  sumarXP: function(puntos) {
    this.xp += Math.max(0, puntos);
  },

  /**
   * Registra la finalización exitosa de un reto y actualiza el dominio
   */
  registrarAcierto: function(idReto, territorio) {
    if (!this.retosCompletados.includes(idReto)) {
      this.retosCompletados.push(idReto);
      this.sumarXP(50);
      
      // Actualizar porcentaje de dominio del territorio
      var totalRetosTerritorio = MM.datos.retos.filter(function(r) {
        return r.territorio === territorio;
      }).length;

      var resueltos = this.retosCompletados.filter(function(id) {
        var reto = MM.datos.retos.find(function(r) { return r.id === id; });
        return reto && reto.territorio === territorio;
      }).length;

      if (totalRetosTerritorio > 0) {
        this.dominioTerritorios[territorio] = Math.round((resueltos / totalRetosTerritorio) * 100);
      }
    }
  },

  /**
   * Reinicio total de la sesión en RAM (se ejecuta al arrancar y al recargar)
   */
  reiniciarTodo: function() {
    this.rutaActual = "#/inicio";
    this.territorioActivo = "binario";
    this.indiceRetoActivo = 0;
    this.bitsTablero = [0, 0, 0, 0, 0, 0, 0, 0];
    this.xp = 0;
    this.retosCompletados = [];
    this.pistasUsadas = {};
    this.intentosPorReto = {};
    this.dominioTerritorios = {
      binario: 0,
      octal: 0,
      hexadecimal: 0,
      multibase: 0
    };
    this.insigniasGanadas = [];
  }
};
