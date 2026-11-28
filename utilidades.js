/* ==========================================================================
   js/utilidades.js — Helpers Visuales, Accesibilidad y Síntesis de Voz
   Unidad Educativa Fiscomisional «Bernabé de Larraúl» · Fe y Alegría Ecuador
   ========================================================================== */

window.MM = window.MM || {};

MM.utilidades = {
  /**
   * Lee un texto utilizando la síntesis de voz local nativa del navegador.
   * Velocidad calibrada a 0.80 para facilitar que los estudiantes anoten.
   */
  hablar: function(texto, callbackFin) {
    if (!('speechSynthesis' in window)) {
      if (typeof callbackFin === 'function') callbackFin();
      return;
    }
    window.speechSynthesis.cancel(); // Cancelar locución previa si existe

    var locucion = new SpeechSynthesisUtterance(texto);
    locucion.lang = 'es-EC';
    locucion.rate = 0.80; // Velocidad pausada para dictado y toma de apuntes
    locucion.pitch = 1.0;

    // Buscar voz en español si está disponible localmente
    var voces = window.speechSynthesis.getVoices();
    var vozEs = voces.find(function(v) { return v.lang.startsWith('es'); });
    if (vozEs) locucion.voice = vozEs;

    if (typeof callbackFin === 'function') {
      locucion.onend = function() {
        callbackFin();
      };
      locucion.onerror = function() {
        callbackFin();
      };
    }

    window.speechSynthesis.speak(locucion);
  },

  /**
   * Dicta un número específico dos veces con una pausa clara intermedia
   * para dar tiempo a los estudiantes a copiarlo en su cuaderno.
   */
  dictarNumeroDosVeces: function(numeroStr, baseNombre, callbackFin) {
    var separada = String(numeroStr).split('').join('... ');
    var mensajeDictado = "Atención estudiantes, tomen nota del número a transformar en base " + baseNombre + "... " +
                         separada + "... Repito para que puedan copiarlo... " + separada + "...";
    this.hablar(mensajeDictado, callbackFin);
  },

  /**
   * Normaliza la respuesta del estudiante eliminando espacios, prefijos técnicos
   * (0b, 0x, 0o) y subíndices (_2, _10, _8, _16) para una validación limpia.
   */
  normalizarRespuesta: function(valor) {
    if (valor === null || valor === undefined) return '';
    var str = String(valor).trim();
    // Eliminar prefijos de código comunes
    str = str.replace(/^(0b|0o|0x|0d)/i, '');
    // Eliminar subíndices de base comunes
    str = str.replace(/(_2|_8|_10|_16|b|d|h)$/i, '');
    // Eliminar espacios intermedios
    str = str.replace(/\s+/g, '');
    return str.toUpperCase();
  },

  /**
   * Detiene la reproducción de voz inmediatamente
   */
  detenerVoz: function() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  },

  /**
   * Emite un anuncio dinámico accesible para lectores de pantalla
   */
  anunciar: function(mensaje) {
    var anunciador = document.getElementById('anunciador-aria');
    if (!anunciador) {
      anunciador = document.createElement('div');
      anunciador.id = 'anunciador-aria';
      anunciador.className = 'sr-only';
      anunciador.setAttribute('aria-live', 'polite');
      document.body.appendChild(anunciador);
    }
    anunciador.textContent = '';
    setTimeout(function() {
      anunciador.textContent = mensaje;
    }, 50);
  },

  /**
   * Formatea una cadena binaria agregando espacios cada 4 bits (nibbles)
   */
  formatearNibbles: function(binario) {
    var str = String(binario).replace(/\s/g, '');
    return str.replace(/(\d{4})(?=\d)/g, '$1 ');
  },

  /**
   * Formatea una cadena binaria agregando espacios cada 3 bits (tríos)
   */
  formatearTrios: function(binario) {
    var str = String(binario).replace(/\s/g, '');
    var residuo = str.length % 3;
    var partes = [];
    if (residuo > 0) partes.push(str.substring(0, residuo));
    for (var i = residuo; i < str.length; i += 3) {
      partes.push(str.substring(i, i + 3));
    }
    return partes.join(' ');
  }
};
