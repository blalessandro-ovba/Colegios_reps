/* ==========================================================================
   js/mision.js — Controlador de Flujo de Retos B01 a B06 y Pólya
   Unidad Educativa Fiscomisional «Bernabé de Larraúl» · Fe y Alegría Ecuador
   ========================================================================== */

window.MM = window.MM || {};

MM.mision = {
  retoActivo: null,
  pistaVisualActiva: false,
  bitsDinamicos: [],

  /**
   * Carga un reto según su territorio e índice
   */
  cargarReto: function(territorioId, indice) {
    var retos = MM.datos.retos.filter(function(r) { return r.territorio === territorioId; });
    if (!retos || retos.length === 0) return;

    var idx = Math.max(0, Math.min(indice || 0, retos.length - 1));
    this.retoActivo = retos[idx];
    this.pistaVisualActiva = false;
    MM.estado.territorioActivo = territorioId;
    MM.estado.indiceRetoActivo = idx;

    // Inicializar bits dinámicos del visualizador SVG
    if (this.retoActivo.visual && this.retoActivo.visual.bits) {
      this.bitsDinamicos = this.retoActivo.visual.bits.slice();
    } else {
      this.bitsDinamicos = [];
    }

    this.renderizarPantallaReto();
  },

  /**
   * Renderiza la pantalla completa del reto con encabezado segmentado y visualizador
   */
  renderizarPantallaReto: function() {
    var contenedor = document.getElementById('vista-mision');
    if (!contenedor || !this.retoActivo) return;

    var r = this.retoActivo;
    var t = MM.datos.territorios.find(function(item) { return item.id === r.territorio; });
    var retosTerritorio = MM.datos.retos.filter(function(item) { return item.territorio === r.territorio; });
    var totalRetos = retosTerritorio.length;
    var numActual = MM.estado.indiceRetoActivo + 1;

    var baseNombres = { 2: "Binaria", 8: "Octal", 10: "Decimal", 16: "Hexadecimal" };
    var nombreBaseOrigen = baseNombres[r.baseOrigen] || ("Base " + r.baseOrigen);

    var html = `
      <div class="tarjeta-reto">
        
        <!-- 1. Encabezado del Reto: Chips, Dirección y Barra Segmentada -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:var(--esp-3);">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="badge-mision ${r.territorio}">
              ${MM.icono(t ? t.icono : 'cpu', { tamano: 16 })} ${r.id} · ${r.dificultad}
            </span>
            <span style="font-family:var(--fuente-codigo); font-size:var(--txt-xs); font-weight:700; color:var(--color-bernabecinta); background:var(--color-bernabecinta-light); padding:3px 10px; border-radius:var(--radio-full);">
              ${r.tipoConversion}
            </span>
          </div>

          <div style="font-family:var(--fuente-titulos); font-size:var(--txt-md); font-weight:700; color:var(--texto-secundario);">
            RETO ${numActual} DE ${totalRetos}
          </div>
        </div>

        <!-- Barra de Avance Segmentada Animada -->
        <div class="barra-segmentada-contenedor" title="Progreso del territorio: Reto ${numActual} de ${totalRetos}">
          ${this.generarSegmentosAvance(totalRetos, numActual)}
        </div>

        <!-- Contexto Técnico y Enunciado -->
        <div style="font-size:var(--txt-xs); font-family:var(--fuente-codigo); color:var(--texto-muted); margin-bottom:var(--esp-2);">
          // CONTEXTO: ${r.contextoTecnico}
        </div>
        <h1 style="font-size:var(--txt-xl); margin-bottom:var(--esp-4); line-height:1.4;">${r.enunciado}</h1>

        <!-- 2. Copiloto NEXO-88 con Dictado Didáctico -->
        <div class="contenedor-nexo88">
          <div class="nexo88-avatar">
            ${MM.icono('brain', { tamano: 28 })}
          </div>
          <div class="nexo88-cuerpo">
            <div class="nexo88-nombre">NEXO-88 // Copiloto Algorítmico (1988)</div>
            <div class="nexo88-mensaje" id="nexo88-texto">
              Transformación: <strong>${r.tipoConversion}</strong>. Valor de entrada: 
              <strong style="font-family:var(--fuente-codigo); font-size:1.15em; color:var(--color-feyalegria);">${r.valorEntrada}</strong>.
              ${r.tipoConversion.includes("Base 10 -> Base 2") 
                ? "Puedes hacer clic sobre los bits del visualizador inferior para construir tu respuesta." 
                : "Puedes activar la Pista 2 para ver los pesos posicionales iluminados en el diagrama."}
            </div>
          </div>
          <div style="display:flex; gap:6px; flex-shrink:0;">
            <button type="button" class="btn-laboratorio" onclick="MM.mision.dictarNumeroReto()" title="Dictar número 2 veces en voz pausada para copiarlo" style="font-size:11px; padding:4px 10px; width:auto; gap:4px;">
              ${MM.icono('volume-2', { tamano: 18 })} <span>Dictar número</span>
            </button>
            <button type="button" class="btn-laboratorio" onclick="MM.utilidades.hablar('${r.enunciado.replace(/'/g, "\\'")}')" title="Escuchar enunciado completo">
              ${MM.icono('ear', { tamano: 18 })}
            </button>
          </div>
        </div>

        <!-- 3. Visualizador SVG Interactivo -->
        <div class="visualizador-reto-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--esp-3); border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:var(--esp-2);">
            <div style="font-family:var(--fuente-titulos); font-size:var(--txt-md); color:var(--base-binario); display:flex; align-items:center; gap:6px;">
              ${MM.icono('cpu', { tamano: 18 })} Registro de ${r.visual.longitud} Bits // Notación Posicional
            </div>
            <div style="font-size:11px; color:#94A3B8; font-family:var(--fuente-codigo);">
              ${r.tipoConversion.includes("Base 10 -> Base 2") ? "MODO INTERACTIVO: Clic o Espacio para conmutar" : "PATRÓN FIJO DE ENTRADA"}
            </div>
          </div>

          <div id="svg-visualizador-contenedor">
            ${this.generarVisualizadorSVG()}
          </div>
        </div>

        <!-- 4. Andamiaje de Pólya Desplegable -->
        <details style="margin:var(--esp-4) 0; background:var(--bg-app); border:1px solid var(--borde-tecnico); border-radius:var(--radio-md); padding:var(--esp-3);">
          <summary style="font-weight:700; cursor:pointer; color:var(--color-bernabecinta); display:flex; align-items:center; gap:8px;">
            ${MM.icono('compass', { tamano: 18 })} Método de Pólya — Preguntas Guía con Retroalimentación
          </summary>
          <div style="margin-top:var(--esp-3); display:grid; gap:var(--esp-3); font-size:var(--txt-sm);">
            ${this.generarPreguntasPolyaHTML(r.preguntasPolya)}
          </div>
        </details>

        <!-- 5. Entrada de Respuesta y Botones de Acción -->
        <div style="display:flex; align-items:center; gap:var(--esp-3); flex-wrap:wrap; margin-top:var(--esp-5);">
          <label for="campo-respuesta" style="font-weight:700; font-family:var(--fuente-titulos); text-transform:uppercase; font-size:var(--txt-md);">
            Tu Respuesta (${r.formatoRespuesta === 'binario' ? 'en binario' : 'en decimal'}):
          </label>
          
          <input type="text" id="campo-respuesta" class="input-respuesta" 
                 placeholder="${r.formatoRespuesta === 'binario' ? 'Ej: 1101' : 'Ej: 45'}" 
                 autocomplete="off" spellcheck="false">
          
          <button type="button" class="btn-accion primario" onclick="MM.mision.verificarRespuesta()">
            ${MM.icono('check', { tamano: 20 })} Comprobar
          </button>
          
          <button type="button" class="btn-accion pista" onclick="MM.mision.solicitarPista1()">
            ${MM.icono('circle-help', { tamano: 18 })} Pista 1 (Conceptual)
          </button>

          <button type="button" class="btn-accion pista" onclick="MM.mision.solicitarPista2()">
            ${MM.icono('eye', { tamano: 18 })} Pista 2 (Visual)
          </button>
        </div>

        <!-- 6. Zona de Retroalimentación Inmediata Accesible -->
        <div id="zona-feedback" aria-live="polite"></div>

      </div>
    `;

    contenedor.innerHTML = html;

    // Enlazar evento Enter e interacción de input
    var input = document.getElementById('campo-respuesta');
    if (input) {
      input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') MM.mision.verificarRespuesta();
      });
      input.focus();
    }
  },

  /**
   * Genera la barra de avance segmentada
   */
  generarSegmentosAvance: function(total, actual) {
    var html = '';
    for (var i = 1; i <= total; i++) {
      var idReto = "B0" + i;
      var completado = MM.estado.retosCompletados.includes(idReto);
      var esActivo = i === actual;
      var clase = completado ? 'completado' : (esActivo ? 'activo' : '');
      html += `<div class="segmento-reto ${clase}"></div>`;
    }
    return html;
  },

  /**
   * Genera el SVG del visualizador de bits adaptado al tipo de reto y longitud
   */
  generarVisualizadorSVG: function() {
    var r = this.retoActivo;
    var longitud = r.visual.longitud;
    var pesos = r.visual.pesos;
    var esInteractivo = r.tipoConversion.includes("Base 10 -> Base 2");
    var mostrarPesos = this.pistaVisualActiva || r.visual.mostrarPesos;

    var anchoTotal = 600;
    var altoTotal = 90;
    var anchoCelda = Math.floor(anchoTotal / longitud);

    var svgContent = `<svg viewBox="0 0 ${anchoTotal} ${altoTotal}" class="visualizador-reto-svg">`;

    for (var i = 0; i < longitud; i++) {
      var x = i * anchoCelda;
      var bitVal = this.bitsDinamicos[i];
      var encendido = bitVal === 1;
      var peso = pesos[i];
      var potencia = "2^" + (longitud - 1 - i);

      // Color de relleno según estado
      var colorFondo = encendido ? "rgba(0, 229, 255, 0.25)" : "rgba(255, 255, 255, 0.05)";
      var colorBorde = encendido ? "#00E5FF" : "rgba(255, 255, 255, 0.2)";
      var colorTextoBit = encendido ? "#00E5FF" : "#64748B";

      svgContent += `
        <g class="${esInteractivo ? 'celda-bit-svg' : ''}" 
           tabindex="${esInteractivo ? '0' : '-1'}"
           role="${esInteractivo ? 'button' : 'group'}"
           aria-label="Bit ${longitud - 1 - i}, peso ${peso}, valor ${bitVal}"
           ${esInteractivo ? `onclick="MM.mision.conmutarBitSVG(${i})" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault(); MM.mision.conmutarBitSVG(${i});}"` : ''}>
          
          <!-- Celda de bit -->
          <rect x="${x + 4}" y="6" width="${anchoCelda - 8}" height="76" rx="8" 
                fill="${colorFondo}" stroke="${colorBorde}" stroke-width="2"/>
          
          <!-- Etiqueta de peso / potencia (visible en Pista 2 o configurada) -->
          <text x="${x + (anchoCelda / 2)}" y="24" fill="${mostrarPesos ? (encendido ? '#FFF' : '#94A3B8') : '#64748B'}" 
                font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">
            ${mostrarPesos ? peso : potencia}
          </text>
          
          <!-- Valor del Bit (0 o 1) -->
          <text x="${x + (anchoCelda / 2)}" y="60" fill="${colorTextoBit}" 
                font-family="'Barlow Condensed', sans-serif" font-size="34" font-weight="700" text-anchor="middle">
            ${bitVal}
          </text>
        </g>
      `;
    }

    svgContent += `</svg>`;
    return svgContent;
  },

  /**
   * Conmuta un bit interactivo en el SVG y sincroniza con el input
   */
  conmutarBitSVG: function(indice) {
    if (indice >= 0 && indice < this.bitsDinamicos.length) {
      this.bitsDinamicos[indice] = this.bitsDinamicos[indice] === 0 ? 1 : 0;
      
      // Actualizar visualizador
      var contenedor = document.getElementById('svg-visualizador-contenedor');
      if (contenedor) contenedor.innerHTML = this.generarVisualizadorSVG();

      // Sincronizar valor en la caja de respuesta
      var input = document.getElementById('campo-respuesta');
      if (input) {
        input.value = this.bitsDinamicos.join('');
      }

      MM.utilidades.anunciar("Bit " + (this.bitsDinamicos.length - 1 - indice) + " cambiado a " + this.bitsDinamicos[indice]);
    }
  },

  /**
   * Genera el HTML de las preguntas de Pólya con feedback interactivo
   */
  generarPreguntasPolyaHTML: function(polya) {
    if (!polya) return '';
    var fases = [
      { clave: 'comprender', titulo: '1. Comprender el problema' },
      { clave: 'planear', titulo: '2. Planear la estrategia' },
      { clave: 'comprobar', titulo: '3. Comprobar la solución' }
    ];

    var html = '';
    fases.forEach(function(f) {
      var item = polya[f.clave];
      if (item) {
        html += `
          <div style="border-left: 3px solid var(--color-bernabecinta); padding-left: 10px;">
            <div style="font-weight:700; color:var(--texto-principal); margin-bottom:4px;">${f.titulo}</div>
            <div style="margin-bottom:6px;">${item.pregunta}</div>
            <div style="display:flex; flex-direction:column; gap:4px;">
              ${item.opciones.map(function(opt, idx) {
                return `
                  <button type="button" class="btn-laboratorio" style="justify-content:flex-start; text-align:left; font-size:12px; padding:6px 10px;"
                          onclick="alert('${opt.correcta ? '¡Correcto! ' + (opt.feedback || 'Excelente deducción.') : 'Revisión: ' + (opt.feedback || 'Intenta con otra opción.')}')">
                    <span>${String.fromCharCode(65 + idx)})</span> ${opt.texto}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }
    });
    return html;
  },

  /**
   * Comprueba la respuesta con normalización limpia y retroalimentación empática
   */
  verificarRespuesta: function() {
    var input = document.getElementById('campo-respuesta');
    var feedback = document.getElementById('zona-feedback');
    var nexo = document.getElementById('nexo88-texto');
    if (!input || !feedback || !this.retoActivo) return;

    var valorIngresado = input.value;
    var valorNormalizado = MM.utilidades.normalizarRespuesta(valorIngresado);

    if (!valorNormalizado) {
      feedback.innerHTML = `
        <div class="caja-feedback revision">
          ${MM.icono('triangle-alert', { tamano: 22 })}
          <div>Por favor ingresa un valor antes de comprobar.</div>
        </div>
      `;
      return;
    }

    var r = this.retoActivo;

    // Registrar intento en memoria RAM
    MM.estado.intentosPorReto[r.id] = (MM.estado.intentosPorReto[r.id] || 0) + 1;

    // Normalizar lista de respuestas aceptadas
    var esCorrecto = r.aceptadas.some(function(resp) {
      return MM.utilidades.normalizarRespuesta(resp) === valorNormalizado;
    });

    if (esCorrecto) {
      MM.estado.registrarAcierto(r.id, r.territorio);
      MM.gamificacion.comprobarInsignias();
      MM.app.actualizarBarraSuperior();

      feedback.innerHTML = `
        <div class="caja-feedback acierto">
          ${MM.icono('circle-check', { tamano: 26 })}
          <div>
            <strong style="font-size:var(--txt-md);">¡Excelente deducción algorítmica!</strong><br>
            <div style="margin:6px 0;">${r.explicacion}</div>
            <div style="margin-top:8px; font-weight:600; color:#1B5E20; font-size:var(--txt-sm);">
              ${MM.icono('zap', { tamano: 16 })} Transferencia técnica: ${r.transferencia}
            </div>
            <div style="margin-top:14px; display:flex; gap:12px; align-items:center;">
              <button type="button" class="btn-accion primario" style="min-height:38px; padding:6px 16px;" onclick="MM.mision.siguienteRetoConRepeticion()">
                ${MM.icono('arrow-right', { tamano: 18 })} Siguiente Reto
              </button>
              <span style="font-size:12px; color:#1B5E20;">(NEXO-88 dictará el número dos veces antes de cambiar)</span>
            </div>
          </div>
        </div>
      `;
      if (nexo) nexo.innerHTML = `<strong>NEXO-88:</strong> ¡Transformación verificada con éxito! Has sumado +50 XP a tu registro de ingeniería.`;
      MM.utilidades.anunciar("¡Respuesta correcta! " + r.explicacion);

    } else {
      // Diagnóstico empático de errores frecuentes
      var msgError = "";
      if (r.errorFrecuente && MM.utilidades.normalizarRespuesta(r.errorFrecuente.valor) === valorNormalizado) {
        msgError = r.errorFrecuente.mensaje;
      } else if (r.errorSecundario && MM.utilidades.normalizarRespuesta(r.errorSecundario.valor) === valorNormalizado) {
        msgError = r.errorSecundario.mensaje;
      } else {
        msgError = "El valor obtenido no coincide con la base esperada. Te invitamos a revisar la suma de pesos posicionales o activar la Pista 2.";
      }

      feedback.innerHTML = `
        <div class="caja-feedback revision">
          ${MM.icono('circle-help', { tamano: 26 })}
          <div>
            <strong style="font-size:var(--txt-md);">Ajuste de procedimiento formativo:</strong><br>
            <div style="margin-top:4px;">${msgError}</div>
          </div>
        </div>
      `;
      if (nexo) nexo.innerHTML = `<strong>NEXO-88:</strong> ${msgError}`;
      MM.utilidades.anunciar("Ajuste requerido: " + msgError);
    }
  },

  /**
   * Pista 1: Conceptual
   */
  solicitarPista1: function() {
    var feedback = document.getElementById('zona-feedback');
    var nexo = document.getElementById('nexo88-texto');
    if (!feedback || !this.retoActivo) return;

    var r = this.retoActivo;
    MM.estado.pistasUsadas[r.id] = (MM.estado.pistasUsadas[r.id] || 0) + 1;

    feedback.innerHTML = `
      <div class="caja-feedback pista">
        ${MM.icono('circle-help', { tamano: 22 })}
        <div>
          <strong>Pista 1 (Conceptual):</strong> ${r.pista1}
        </div>
      </div>
    `;
    if (nexo) nexo.innerHTML = `<strong>NEXO-88:</strong> Pista 1 desplegada. Solicitar pistas nunca resta XP.`;
  },

  /**
   * Pista 2: Visual (activa pesos en el diagrama SVG)
   */
  solicitarPista2: function() {
    var feedback = document.getElementById('zona-feedback');
    var nexo = document.getElementById('nexo88-texto');
    if (!feedback || !this.retoActivo) return;

    var r = this.retoActivo;
    this.pistaVisualActiva = true;
    MM.estado.pistasUsadas[r.id] = (MM.estado.pistasUsadas[r.id] || 0) + 1;

    // Refrescar SVG mostrando pesos
    var contenedor = document.getElementById('svg-visualizador-contenedor');
    if (contenedor) contenedor.innerHTML = this.generarVisualizadorSVG();

    feedback.innerHTML = `
      <div class="caja-feedback pista">
        ${MM.icono('eye', { tamano: 22 })}
        <div>
          <strong>Pista 2 (Visual en el Diagrama):</strong> ${r.pista2}<br>
          <span style="font-size:12px; color:var(--base-binario);">Se han iluminado los pesos de cada bit en el visualizador superior.</span>
        </div>
      </div>
    `;
    if (nexo) nexo.innerHTML = `<strong>NEXO-88:</strong> Diagrama visual iluminado con los pesos posicionales.`;
  },

  /**
   * Dicta pausadamente el número del ejercicio actual dos veces
   */
  dictarNumeroReto: function() {
    if (!this.retoActivo) return;
    var r = this.retoActivo;
    var baseNombres = { 2: "Binaria", 8: "Octal", 10: "Decimal", 16: "Hexadecimal" };
    var nombreBase = baseNombres[r.baseOrigen] || ("Base " + r.baseOrigen);
    MM.utilidades.dictarNumeroDosVeces(r.valorEntrada, nombreBase);
  },

  /**
   * Antes de cambiar de ejercicio, repite dos veces el número para que los
   * estudiantes aseguren la copia en su cuaderno, y luego avanza.
   */
  siguienteRetoConRepeticion: function() {
    if (!this.retoActivo) {
      this.avanzarSiguiente();
      return;
    }

    var r = this.retoActivo;
    var baseNombres = { 2: "Binaria", 8: "Octal", 10: "Decimal", 16: "Hexadecimal" };
    var nombreBase = baseNombres[r.baseOrigen] || ("Base " + r.baseOrigen);

    var nexo = document.getElementById('nexo88-texto');
    if (nexo) {
      nexo.innerHTML = `<strong>NEXO-88:</strong> Repitiendo el número dos veces a ritmo pausado para que aseguren su copia en el cuaderno...`;
    }

    MM.utilidades.dictarNumeroDosVeces(r.valorEntrada, nombreBase, function() {
      MM.mision.avanzarSiguiente();
    });
  },

  /**
   * Avanza al siguiente reto disponible en el territorio
   */
  avanzarSiguiente: function() {
    var retos = MM.datos.retos.filter(function(r) { return r.territorio === MM.estado.territorioActivo; });
    var siguiente = MM.estado.indiceRetoActivo + 1;
    if (siguiente < retos.length) {
      this.cargarReto(MM.estado.territorioActivo, siguiente);
    } else {
      window.location.hash = '#/mapa';
    }
  }
};
