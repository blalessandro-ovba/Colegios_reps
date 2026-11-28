/* ==========================================================================
   js/conversor.js — Motor Algorítmico Puro de Conversión Numérica
   Unidad Educativa Fiscomisional «Bernabé de Larraúl» · Fe y Alegría Ecuador
   1.º de Bachillerato Técnico en Desarrollo de Software
   ========================================================================== */

window.MM = window.MM || {};

MM.conversor = {
  /**
   * Conversión Decimal a Binario mediante divisiones sucesivas por 2
   * Retorna el resultado y el desglose paso a paso de cocientes y residuos (LIFO)
   */
  decimalABinario: function(decimal) {
    var n = parseInt(decimal, 10);
    if (isNaN(n) || n < 0) return { binario: "0", pasos: [] };
    if (n === 0) return { binario: "0", pasos: [{ dividendo: 0, cociente: 0, residuo: 0 }] };

    var pasos = [];
    var temp = n;
    var residuos = [];

    while (temp > 0) {
      var cociente = Math.floor(temp / 2);
      var residuo = temp % 2;
      pasos.push({
        dividendo: temp,
        divisor: 2,
        cociente: cociente,
        residuo: residuo
      });
      residuos.push(residuo);
      temp = cociente;
    }

    var binario = residuos.slice().reverse().join("");
    return {
      binario: binario,
      binario8Bits: binario.padStart(8, "0"),
      pasos: pasos
    };
  },

  /**
   * Conversión Binario a Decimal mediante notación posicional ponderada
   * Retorna el número decimal y el desglose de cada bit multiplicado por 2^i
   */
  binarioADecimal: function(binarioStr) {
    var str = String(binarioStr).trim().replace(/^0b/i, "");
    var limpio = str.replace(/[^01]/g, "");
    if (!limpio) return { decimal: 0, pasos: [] };

    var total = 0;
    var pasos = [];
    var longitud = limpio.length;

    for (var i = 0; i < longitud; i++) {
      var bit = parseInt(limpio.charAt(i), 10);
      var exponente = longitud - 1 - i;
      var peso = Math.pow(2, exponente);
      var subtotal = bit * peso;
      total += subtotal;

      pasos.push({
        posicion: exponente,
        bit: bit,
        peso: peso,
        subtotal: subtotal
      });
    }

    return {
      decimal: total,
      pasos: pasos
    };
  },

  /**
   * Conversión directa Binario a Octal mediante agrupación de 3 bits (tríos)
   * Algoritmo de potencia de 2: 2^3 = 8
   */
  binarioAOctal: function(binarioStr) {
    var str = String(binarioStr).trim().replace(/^0b/i, "").replace(/[^01]/g, "");
    if (!str) return { octal: "0", grupos: [] };

    // Añadir ceros a la izquierda para completar múltiplos de 3
    var residuoMod = str.length % 3;
    var relleno = residuoMod === 0 ? 0 : 3 - residuoMod;
    var binConRelleno = "0".repeat(relleno) + str;

    var grupos = [];
    var octal = "";

    for (var i = 0; i < binConRelleno.length; i += 3) {
      var trio = binConRelleno.substring(i, i + 3);
      var digito = parseInt(trio, 2).toString(8);
      octal += digito;
      grupos.push({
        trio: trio,
        digitoOctal: digito,
        desglose: trio + " = " + digito
      });
    }

    return {
      octal: octal,
      grupos: grupos,
      cadenaRellena: binConRelleno
    };
  },

  /**
   * Conversión directa Octal a Binario expandiendo cada dígito en 3 bits
   */
  octalABinario: function(octalStr) {
    var str = String(octalStr).trim().replace(/^0o/i, "").replace(/[^0-7]/g, "");
    if (!str) return { binario: "000", grupos: [] };

    var grupos = [];
    var binario = "";

    for (var i = 0; i < str.length; i++) {
      var digito = str.charAt(i);
      var val = parseInt(digito, 8);
      var trio = val.toString(2).padStart(3, "0");
      binario += trio;
      grupos.push({
        digitoOctal: digito,
        trioBinario: trio
      });
    }

    return {
      binario: binario,
      grupos: grupos
    };
  },

  /**
   * Conversión directa Binario a Hexadecimal mediante agrupación de 4 bits (nibbles)
   * Algoritmo de potencia de 2: 2^4 = 16
   */
  binarioAHexadecimal: function(binarioStr) {
    var str = String(binarioStr).trim().replace(/^0b/i, "").replace(/[^01]/g, "");
    if (!str) return { hexadecimal: "0", grupos: [] };

    // Añadir ceros a la izquierda para completar múltiplos de 4
    var residuoMod = str.length % 4;
    var relleno = residuoMod === 0 ? 0 : 4 - residuoMod;
    var binConRelleno = "0".repeat(relleno) + str;

    var grupos = [];
    var hex = "";

    for (var i = 0; i < binConRelleno.length; i += 4) {
      var nibble = binConRelleno.substring(i, i + 4);
      var simbolo = parseInt(nibble, 2).toString(16).toUpperCase();
      hex += simbolo;
      grupos.push({
        nibble: nibble,
        simboloHex: simbolo,
        desglose: nibble + " = " + simbolo
      });
    }

    return {
      hexadecimal: hex,
      grupos: grupos,
      cadenaRellena: binConRelleno
    };
  },

  /**
   * Conversión directa Hexadecimal a Binario expandiendo cada símbolo en 4 bits
   */
  hexadecimalABinario: function(hexStr) {
    var str = String(hexStr).trim().replace(/^0x/i, "").replace(/[^0-9A-Fa-f]/g, "").toUpperCase();
    if (!str) return { binario: "0000", grupos: [] };

    var grupos = [];
    var binario = "";

    for (var i = 0; i < str.length; i++) {
      var simbolo = str.charAt(i);
      var val = parseInt(simbolo, 16);
      var nibble = val.toString(2).padStart(4, "0");
      binario += nibble;
      grupos.push({
        simboloHex: simbolo,
        nibbleBinario: nibble
      });
    }

    return {
      binario: binario,
      grupos: grupos
    };
  },

  /**
   * Hiper-Puente Octal a Hexadecimal directo sin pasar por decimal
   * Octal -> Tríos (Base 2) -> Reagrupación en Cuartetos -> Hexadecimal
   */
  octalAHexadecimalDirecto: function(octalStr) {
    var paso1 = this.octalABinario(octalStr);
    var paso2 = this.binarioAHexadecimal(paso1.binario);
    return {
      octalOriginal: octalStr,
      puenteBinario: paso1.binario,
      hexadecimalResultado: paso2.hexadecimal,
      gruposOctalABin: paso1.grupos,
      gruposBinAHex: paso2.grupos
    };
  },

  /**
   * Hiper-Puente Hexadecimal a Octal directo sin pasar por decimal
   * Hexadecimal -> Cuartetos (Base 2) -> Reagrupación en Tríos -> Octal
   */
  hexadecimalAOctalDirecto: function(hexStr) {
    var paso1 = this.hexadecimalABinario(hexStr);
    var paso2 = this.binarioAOctal(paso1.binario);
    return {
      hexOriginal: hexStr,
      puenteBinario: paso1.binario,
      octalResultado: paso2.octal,
      gruposHexABin: paso1.grupos,
      gruposBinAOct: paso2.grupos
    };
  }
};
