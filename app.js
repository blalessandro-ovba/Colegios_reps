/* ==========================================================================
   js/app.js — Orquestador Principal, Enrutador Hash y Control de Vistas
   Unidad Educativa Fiscomisional «Bernabé de Larraúl» · Fe y Alegría Ecuador
   ========================================================================== */

window.MM = window.MM || {};

MM.app = {
  /**
   * Inicialización general de la aplicación
   */
  iniciar: function() {
    // 1. Reiniciar memoria RAM limpia de sesión
    MM.estado.reiniciarTodo();

    // 2. Enlazar eventos de cambio de ruta en la URL (#)
    window.addEventListener('hashchange', function() {
      MM.app.enrutar();
    });

    // 3. Forzar ruta de inicio al arrancar
    if (window.location.hash !== '#/inicio') {
      window.location.hash = '#/inicio';
    } else {
      MM.app.enrutar();
    }

    // 4. Actualizar barra superior
    MM.app.actualizarBarraSuperior();
  },

  /**
   * Enrutador por anclas (Hash Router)
   */
  enrutar: function() {
    var hash = window.location.hash || '#/inicio';
    MM.estado.rutaActual = hash;

    // Ocultar todas las vistas
    var vistas = ['vista-inicio', 'vista-mapa', 'vista-mision', 'vista-avance', 'vista-ayuda'];
    vistas.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });

    // Actualizar enlaces activos de navegación
    document.querySelectorAll('.nav-link').forEach(function(a) {
      a.classList.remove('activo');
      if (a.getAttribute('href') === hash) a.classList.add('activo');
    });

    // Despachar vista según ruta
    if (hash === '#/inicio') {
      this.mostrarInicio();
    } else if (hash === '#/mapa') {
      this.mostrarMapa();
    } else if (hash.startsWith('#/mision/')) {
      var territorio = hash.replace('#/mision/', '');
      this.mostrarMision(territorio);
    } else if (hash === '#/avance') {
      this.mostrarAvance();
    } else if (hash === '#/ayuda') {
      this.mostrarAyuda();
    } else {
      this.mostrarInicio();
    }

    window.scrollTo(0, 0);
  },

  /**
   * Alterna el Modo Laboratorio Oscuro
   */
  alternarModoLaboratorio: function() {
    document.body.classList.toggle('modo-laboratorio');
    var activo = document.body.classList.contains('modo-laboratorio');
    MM.estado.modoLaboratorio = activo;
    MM.utilidades.anunciar(activo ? "Modo Laboratorio Oscuro activado" : "Modo Estándar activado");
  },

  /**
   * Actualiza el contador de XP e indicadores de la barra superior
   */
  actualizarBarraSuperior: function() {
    var elXP = document.getElementById('contador-xp');
    if (elXP) elXP.textContent = MM.estado.xp + " XP";
  },

  mostrarInicio: function() {
    var el = document.getElementById('vista-inicio');
    if (!el) return;
    el.style.display = 'block';

    el.innerHTML = `
      <div style="text-align:center; padding:var(--esp-8) 0;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:var(--color-feyalegria-light); color:var(--color-feyalegria); padding:6px 16px; border-radius:var(--radio-full); font-weight:700; font-size:var(--txt-sm); margin-bottom:var(--esp-4);">
          ${MM.icono('award', { tamano: 18 })} PENSAMIENTO COMPUTACIONAL · 1.º BACHILLERATO TÉCNICO
        </div>
        
        <h1 style="font-size:var(--txt-3xl); color:var(--texto-principal); max-width:850px; margin:0 auto var(--esp-3) auto;">
          Código en Misión: Transformación de Sistemas Numéricos
        </h1>
        
        <p style="font-size:var(--txt-md); color:var(--texto-secundario); max-width:700px; margin:0 auto var(--esp-6) auto;">
          Domina los algoritmos de transformación entre <strong>Binario, Decimal, Octal y Hexadecimal</strong>. 
          Aprende a manipular registros, optimizar memoria y realizar conversiones directas entre bases potencia de 2.
        </p>

        <div style="display:flex; justify-content:center; gap:var(--esp-4); flex-wrap:wrap;">
          <a href="#/mapa" class="btn-accion primario" style="text-decoration:none;">
            ${MM.icono('map', { tamano: 20 })} Abrir Mapa de Misiones
          </a>
          <a href="#/ayuda" class="btn-accion secundario" style="text-decoration:none;">
            ${MM.icono('book-open', { tamano: 20 })} Guía Rápida de Bases
          </a>
        </div>
      </div>
    `;
  },

  /**
   * Renderiza el Mapa de Misiones Interactivo con Circuito SVG y Tarjetas Conectadas
   */
  mostrarMapa: function() {
    var el = document.getElementById('vista-mapa');
    if (!el) return;
    el.style.display = 'block';

    var stats = MM.gamificacion.obtenerEstadisticas();
    var dom = MM.estado.dominioTerritorios;

    var html = `
      <!-- Encabezado del Mapa con Emblemas y Progreso Global -->
      <div class="mapa-header-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
          <div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
              <span style="font-family:var(--fuente-titulos); font-size:var(--txt-2xl); font-weight:700; color:var(--texto-principal);">
                ${MM.icono('map', { tamano: 28 })} Mapa de Misiones Curriculares
              </span>
              <span style="background:var(--color-feyalegria); color:#FFF; font-size:11px; padding:2px 8px; border-radius:4px; font-weight:700;">
                1.º BT SOFTWARE
              </span>
            </div>
            <p style="color:var(--texto-secundario); font-size:var(--txt-sm); margin:0;">
              Expedición interactiva de pensamiento computacional · U.E.F. «Bernabé de Larraúl» (1988)
            </p>
          </div>

          <!-- Acceso al Minijuego 'Une el equivalente' -->
          <div>
            <button type="button" class="btn-accion secundario" style="min-height:42px; padding:8px 16px; font-size:var(--txt-sm);" onclick="alert('¡El minijuego pedagógico «Une el equivalente» se activará en la Etapa 3!')">
              ${MM.icono('zap', { tamano: 18 })} Minijuego: Une el equivalente
              <span style="font-size:10px; background:rgba(255,255,255,0.2); padding:2px 6px; border-radius:4px; margin-left:6px;">ETAPA 3</span>
            </button>
          </div>
        </div>

        <!-- Barra de Progreso Global -->
        <div style="margin-top:var(--esp-5);">
          <div style="display:flex; justify-content:space-between; font-size:var(--txt-xs); font-weight:700; color:var(--texto-secundario); text-transform:uppercase;">
            <span>Progreso Global de la Expedición</span>
            <span>${stats.promedioDominio}% Completado (${stats.retosCompletados} retos)</span>
          </div>
          <div class="barra-progreso-track" role="progressbar" aria-valuenow="${stats.promedioDominio}" aria-valuemin="0" aria-valuemax="100">
            <div class="barra-progreso-fill" style="width: ${stats.promedioDominio}%;"></div>
          </div>
        </div>
      </div>

      <!-- Contenedor con Circuito SVG de Fondo y Tarjetas -->
      <div class="contenedor-mapa-circuito">
        <!-- Circuito SVG animado de conexión -->
        <svg class="circuito-fondo-svg" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <!-- Líneas de bus de datos entre nodos -->
          <path d="M 250 150 L 750 150" class="circuito-pista" />
          <path d="M 750 150 L 750 450" class="circuito-pista" />
          <path d="M 750 450 L 250 450" class="circuito-pista" />
          <path d="M 250 450 L 250 150" class="circuito-pista" />

          <!-- Nodos circulares de conexión de circuito -->
          <circle cx="250" cy="150" r="10" fill="var(--bg-app)" stroke="#00E5FF" stroke-width="3"/>
          <circle cx="750" cy="150" r="10" fill="var(--bg-app)" stroke="#00E676" stroke-width="3"/>
          <circle cx="750" cy="450" r="10" fill="var(--bg-app)" stroke="#D500F9" stroke-width="3"/>
          <circle cx="250" cy="450" r="10" fill="var(--bg-app)" stroke="#003399" stroke-width="3"/>
        </svg>

        <!-- Cuadrícula 2x2 de Territorios -->
        <div class="grid-territorios-mapa">
          ${this.generarTarjetasTerritorios()}
        </div>
      </div>
    `;

    el.innerHTML = html;
  },

  /**
   * Genera el HTML de las 4 tarjetas con diagramas SVG y anillos de porcentaje
   */
  generarTarjetasTerritorios: function() {
    var territorios = MM.datos.territorios;
    var html = '';

    territorios.forEach(function(t) {
      var dom = MM.estado.dominioTerritorios[t.id] || 0;
      var esDisponible = t.estado === 'disponible';
      
      // Cálculo del anillo SVG (radio 22, circunferencia ~ 138.2)
      var radio = 22;
      var circ = 2 * Math.PI * radio;
      var offset = circ - (dom / 100) * circ;

      html += `
        <div class="tarjeta-territorio-mapa ${esDisponible ? 'disponible' : 'bloqueado'}" tabindex="0">
          <div>
            <!-- Encabezado con Estado y Anillo SVG -->
            <div class="territorio-header-top">
              <span class="badge-estado-territorio ${esDisponible ? 'disponible' : 'proximamente'}">
                ${esDisponible ? MM.icono('check', { tamano: 14 }) : MM.icono('shield-check', { tamano: 14 })}
                ${t.etiquetaEstado}
              </span>

              <!-- Anillo SVG Circular de Dominio -->
              <div class="anillo-progreso-contenedor" title="${dom}% de dominio conceptual">
                <svg class="anillo-svg" viewBox="0 0 56 56">
                  <circle class="anillo-fondo" cx="28" cy="28" r="${radio}"/>
                  <circle class="anillo-progreso" cx="28" cy="28" r="${radio}" 
                          stroke="${t.color}" 
                          stroke-dasharray="${circ}" 
                          stroke-dashoffset="${offset}"/>
                </svg>
                <span class="anillo-texto">${dom}%</span>
              </div>
            </div>

            <!-- Título y Subtítulo -->
            <div style="font-family:var(--fuente-codigo); font-size:12px; color:${t.color}; font-weight:700; margin-bottom:2px;">
              TERRITORIO // ${t.numero}
            </div>
            <h2 style="font-size:var(--txt-xl); margin-bottom:var(--esp-2);">${t.nombre}</h2>
            <div style="font-size:var(--txt-xs); font-weight:600; color:var(--texto-muted); margin-bottom:var(--esp-3);">${t.subtitulo}</div>

            <!-- Diagrama SVG Limpio -->
            <div class="diagrama-contenedor">
              ${t.diagramaSVG}
            </div>

            <p style="font-size:var(--txt-sm); color:var(--texto-secundario); margin:var(--esp-3) 0;">${t.descripcion}</p>

            <!-- Etiquetas de Niveles Internos -->
            <div class="niveles-tags">
              ${t.niveles.map(function(n) { return `<span class="tag-nivel">${n}</span>`; }).join('')}
            </div>
          </div>

          <!-- Botón de Acción -->
          <div style="margin-top:var(--esp-4);">
            ${esDisponible ? `
              <a href="#/mision/${t.id}" class="btn-accion primario" style="width:100%; text-decoration:none;">
                ${MM.icono('cpu', { tamano: 18 })} Ingresar al Territorio
              </a>
            ` : `
              <button type="button" class="btn-accion secundario" style="width:100%; opacity:0.6; cursor:not-allowed;" disabled>
                ${MM.icono('compass', { tamano: 18 })} ${t.etiquetaEstado}
              </button>
            `}
          </div>
        </div>
      `;
    });

    return html;
  },

  mostrarMision: function(territorioId) {
    var el = document.getElementById('vista-mision');
    if (!el) return;
    el.style.display = 'block';
    MM.mision.cargarReto(territorioId, 0);
  },

  mostrarAvance: function() {
    var el = document.getElementById('vista-avance');
    if (!el) return;
    el.style.display = 'block';

    var stats = MM.gamificacion.obtenerEstadisticas();
    var insigniasCatalogo = MM.gamificacion.insignias;

    var html = `
      <div style="margin-bottom:var(--esp-6);">
        <h1 style="font-size:var(--txt-2xl); margin-bottom:var(--esp-2);">
          ${MM.icono('trophy', { tamano: 28 })} Consola de Avance y Telemetría de Aprendizaje
        </h1>
        <p style="color:var(--texto-secundario);">Registro formativo de tu sesión actual en memoria volátil (RAM):</p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:var(--esp-4); margin-bottom:var(--esp-6);">
        <div class="tarjeta-reto" style="text-align:center; padding:var(--esp-4);">
          <div style="color:var(--color-feyalegria);">${MM.icono('award', { tamano: 32 })}</div>
          <div style="font-size:var(--txt-2xl); font-weight:700; font-family:var(--fuente-titulos);">${stats.xp}</div>
          <div style="font-size:var(--txt-xs); color:var(--texto-muted); text-transform:uppercase;">Puntos de Experiencia (XP)</div>
        </div>
        <div class="tarjeta-reto" style="text-align:center; padding:var(--esp-4);">
          <div style="color:var(--color-bernabecinta);">${MM.icono('check', { tamano: 32 })}</div>
          <div style="font-size:var(--txt-2xl); font-weight:700; font-family:var(--fuente-titulos);">${stats.retosCompletados}</div>
          <div style="font-size:var(--txt-xs); color:var(--texto-muted); text-transform:uppercase;">Retos Resueltos</div>
        </div>
        <div class="tarjeta-reto" style="text-align:center; padding:var(--esp-4);">
          <div style="color:var(--base-octal);">${MM.icono('target', { tamano: 32 })}</div>
          <div style="font-size:var(--txt-2xl); font-weight:700; font-family:var(--fuente-titulos);">${stats.promedioDominio}%</div>
          <div style="font-size:var(--txt-xs); color:var(--texto-muted); text-transform:uppercase;">Dominio Algorítmico Promedio</div>
        </div>
      </div>

      <h2 style="font-size:var(--txt-xl); margin-bottom:var(--esp-4);">Insignias de Reconocimiento Formativo</h2>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:var(--esp-4);">
    `;

    insigniasCatalogo.forEach(function(ins) {
      var ganada = stats.insignias.includes(ins.id);
      html += `
        <div class="tarjeta-reto" style="opacity:${ganada ? '1' : '0.45'}; display:flex; align-items:center; gap:16px;">
          <div style="width:50px; height:50px; border-radius:var(--radio-full); background:${ganada ? ins.color : '#CBD5E1'}; display:flex; align-items:center; justify-content:center; color:#FFF; flex-shrink:0;">
            ${MM.icono(ins.icono, { tamano: 26 })}
          </div>
          <div>
            <div style="font-weight:700; font-family:var(--fuente-titulos); font-size:var(--txt-md);">${ins.nombre}</div>
            <div style="font-size:var(--txt-xs); color:var(--texto-secundario);">${ins.criterio}</div>
            <div style="font-size:var(--txt-xs); font-weight:700; color:${ganada ? 'var(--estado-acierto)' : 'var(--texto-muted)'}; margin-top:4px;">
              ${ganada ? '✓ OBTENIDA' : 'BLOQUEADA'}
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    el.innerHTML = html;
  },

  mostrarAyuda: function() {
    var el = document.getElementById('vista-ayuda');
    if (!el) return;
    el.style.display = 'block';

    el.innerHTML = `
      <div class="tarjeta-reto">
        <h1 style="font-size:var(--txt-2xl); margin-bottom:var(--esp-3);">
          ${MM.icono('book-open', { tamano: 28 })} Guía Rápida de Sistemas Numéricos Posicionales
        </h1>
        
        <div style="display:grid; gap:var(--esp-4); font-size:var(--txt-sm); line-height:1.7;">
          <section>
            <h2 style="color:var(--base-binario); font-size:var(--txt-lg);">1. Sistema Binario (Base 2)</h2>
            <p>Utiliza únicamente los dígitos 0 y 1. Cada bit tiene un peso de $2^i$: 128, 64, 32, 16, 8, 4, 2, 1. Para convertir de decimal a binario se realizan divisiones sucesivas por 2 recolectando los residuos de abajo hacia arriba (LIFO).</p>
          </section>

          <section>
            <h2 style="color:var(--base-octal); font-size:var(--txt-lg);">2. Sistema Octal (Base 8)</h2>
            <p>Emplea los dígitos del 0 al 7. Dado que $2^3 = 8$, cada dígito octal equivale exactamente a un trío de 3 bits. La conversión desde binario se realiza agrupando de 3 en 3 bits de derecha a izquierda.</p>
          </section>

          <section>
            <h2 style="color:var(--base-hexadecimal); font-size:var(--txt-lg);">3. Sistema Hexadecimal (Base 16)</h2>
            <p>Emplea dígitos del 0 al 9 y símbolos de la A a la F ($A=10, B=11, C=12, D=13, E=14, F=15$). Dado que $2^4 = 16$, cada símbolo equivale exactamente a un nibble o cuarteto de 4 bits.</p>
          </section>

          <section>
            <h2 style="color:var(--color-bernabecinta); font-size:var(--txt-lg);">4. El Hiper-Puente de Potencias de 2 (Octal ↔ Hexadecimal)</h2>
            <p>Para convertir entre Octal y Hexadecimal no hace falta pasar por base 10: se expande a binario y se reagrupa directamente en tríos o nibbles.</p>
          </section>
        </div>
      </div>
    `;
  }
};
