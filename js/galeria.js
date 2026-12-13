/* ============================================================================
   GALERÍA DE FOTOS: la «Galería» del móvil y la «Carpeta de fotos» del ordenador.

   Comandos del jugador:
     abrir galería / abrir fotos / abrir álbum ...  → abre la galería del dispositivo encendido
                                                       (si no hay ninguno encendido, usa el móvil)
     abrir carpeta / abrir carpeta de fotos          → abre la carpeta del ordenador (debe estar encendido)
   Dentro de la galería:
     siguiente / anterior · foto 3 (o solo 3) · lista · examinar foto · cerrar

   Instalación: <script src="js/galeria.js"></script> en index.html, DESPUÉS de extras.js
   y ANTES de hipnosis.js y main.js. No hace falta tocar main.js: se engancha a
   Extras.comando, igual que hipnosis.js y sonido.js.

   Todo lo que se edita está en «CONFIGURACIÓN».
   ============================================================================ */
const Galeria = (() => {

  /* ===== CONFIGURACIÓN ===== */

  /* Las fotos, en el orden en que se ven. Cada una:
       imagen:  ruta del archivo (también vale un .mp4, si tu visor admite vídeo)
       titulo:  nombre corto (sale en la lista)
       desc:    lo que se lee al abrirla
       en:      (opcional) en qué dispositivos está: ['movil'], ['ordenador'] o ambos. Si lo omites, en los dos.
       si:      (opcional) condición para que aparezca; recibe el estado del juego (est).
                Ej.: est => est.mensajeLeido      (solo tras leer el mensaje de Fetlife)
       alVer:   (opcional) algo que ocurre al verla; recibe el estado. Ej.: est => { est.vioFoto1 = true; }
     SUSTITUYE estos ejemplos por tus fotos reales. */
  const fotos = [
           { imagen: 'img/galeria/a.jpg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/h.jpg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/c.jpg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/f.jpg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/d.jpg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/g.jpeg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/e.jpg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/i.jpeg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' },
            { imagen: 'img/galeria/g.jpeg', titulo: 'Foto 1', desc: 'Descripción de la primera foto.' }
     
  //  { imagen: 'img/galeria/foto2.png', titulo: 'Foto 2', desc: 'Descripción de la segunda foto.', en: ['movil'] },
    //{ imagen: 'img/galeria/foto3.png', titulo: 'Foto 3', desc: 'Descripción de la tercera foto.', si: est => est.mensajeLeido }
  ];

  const textos = {
    abre: 'Abres la {app}. Hay {n} {fotos}.',
    ayuda: 'Escribe «siguiente», «anterior», «foto 2» o «lista». «Cerrar» para salir.',
    vacia: 'La {app} está vacía.',
    contador: '({i} de {n})',
    ultima: 'Es la última foto.',
    primera: 'Es la primera foto.',
    noExiste: 'No hay ninguna foto con ese número. Hay {n}.',
    cierra: 'Cierras la {app}.',
    lejos: 'El ordenador está en el despacho.',
    sinOrdenador: 'Primero tienes que encender el ordenador.',
    listaTitulo: 'Fotos:'
  };
  const cerrarVuelveA = 'estancia';   // 'estancia': «cerrar» / «salir» vuelve a la estancia · 'dispositivo': vuelve a la pantalla de inicio del móvil u ordenador
  const nombreApp = { movil: 'galería', ordenador: 'carpeta de fotos' };
  const nombreDispositivo = { movil: 'Móvil', ordenador: 'Ordenador' };

  /* ===== Lógica ===== */
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const rellena = (t, d) => t.replace(/\{(\w+)\}/g, (_, k) => d[k] !== undefined ? d[k] : '');

  let lista = [], indice = 0;

  const encendido = est => est.dispositivo === 'movil' || est.dispositivo === 'ordenador';
  const disponibles = est => fotos.filter(f => (!f.en || f.en.includes(est.dispositivo)) && (!f.si || f.si(est)));

  function mostrar(est) {
    const f = lista[indice];
    UI.vista(`${nombreDispositivo[est.dispositivo]} · ${est.dispositivo === 'ordenador' ? 'Fotos' : 'Galería'} (${indice + 1}/${lista.length})`, f.imagen, false, true);
    UI.log(f.desc + ' ' + rellena(textos.contador, { i: indice + 1, n: lista.length }));
    if (f.alVer) f.alVer(est);
  }
  function listar() {
    UI.log(textos.listaTitulo + ' ' + lista.map((f, i) => `${i + 1}. ${f.titulo}`).join(' · '));
  }

  function abrir(est, palabra) {
    // La «carpeta» es del ordenador; «galería», «fotos» o «álbum» valen para el dispositivo que esté encendido
    if (palabra === 'carpeta') {
      if (est.dispositivo !== 'ordenador') return UI.log(est.estancia !== 'despacho' ? textos.lejos : textos.sinOrdenador);
    } else if (!encendido(est)) {
      if (Datos.exigirCafe && !est.cafeTomado) return UI.log((Datos.textos && Datos.textos.sinCafe) || 'Antes tendrías que tomarte el café.');
      est.dispositivo = 'movil';                                  // el móvil siempre está a mano
    }
    lista = disponibles(est);
    indice = 0;
    const d = est.dispositivo;
    if (!lista.length) return UI.log(rellena(textos.vacia, { app: nombreApp[d] }));
    est.app = 'galeria';
    UI.log(rellena(textos.abre, { app: nombreApp[d], n: lista.length, fotos: lista.length === 1 ? 'foto' : 'fotos' }));
    mostrar(est);
    UI.log(textos.ayuda);
  }

  function cerrar(est) {
    const d = est.dispositivo;
    UI.log(rellena(textos.cierra, { app: nombreApp[d] }));
    if (cerrarVuelveA === 'estancia') {                            // vuelve a la estancia, igual que hace main.js con «cerrar»
      const sala = Datos.estancias[est.estancia];
      est.dispositivo = null; est.app = null;
      UI.vista(sala.nombre, sala.imagen || Datos.imagenSala, false, false, false);
      UI.log(`Te encuentras en <b>${sala.nombre}</b>. ${sala.desc}`);
      return;
    }
    est.app = null;
    UI.vista(nombreDispositivo[d], Datos.imagenes[d]);             // vuelve a la pantalla de inicio del dispositivo
  }

  /* Devuelve true si el comando era de la galería y ya lo ha gestionado. */
  function comando(cmd) {
    const est = Juego.estado;
    if (est.terminado || est.esperandoCodigo) return false;

    // --- Abrir ---
    const m = cmd.match(/^(abrir|entrar|mirar|ver|examinar|acceder|consultar|revisar)\b.*\b(galeria|fotos|album|imagenes|carpeta)\b/);
    if (m && est.app !== 'galeria') { abrir(est, m[2]); return true; }
    if (m && est.app === 'galeria' && m[2] !== 'carpeta') { mostrar(est); return true; }   // ya abierta: vuelve a mostrar la actual

    // --- Dentro de la galería ---
    if (est.app !== 'galeria') return false;
    if (/\b(life|fetlife|telegram)\b|red social/.test(cmd)) { est.app = null; return false; }   // al abrir otra app, se sale de la galería
    if (/^(cerrar|salir|volver|cancelar)\b/.test(cmd)) { cerrar(est); return true; }
    if (/^(siguiente|sig|adelante|proxima|proximo|otra|avanzar)\b/.test(cmd)) {
      if (indice >= lista.length - 1) UI.log(textos.ultima); else { indice++; mostrar(est); }
      return true;
    }
    if (/^(anterior|atras|previa|previo|retroceder)\b/.test(cmd)) {
      if (indice <= 0) UI.log(textos.primera); else { indice--; mostrar(est); }
      return true;
    }
    if (/^(lista|listar|todas|indice)\b/.test(cmd)) { listar(); return true; }
    const n = cmd.match(/^(?:(?:ver|abrir|mirar|examinar|ir a|mostrar)\s+)?(?:la\s+)?(?:foto\s*)?(?:numero\s*|n[o0]\s*|#\s*)?(\d+)$/);
    if (n) {
      const i = parseInt(n[1], 10) - 1;
      if (i < 0 || i >= lista.length) UI.log(rellena(textos.noExiste, { n: lista.length })); else { indice = i; mostrar(est); }
      return true;
    }
    if (/^(ver|mirar|examinar)\s+(la\s+)?foto$/.test(cmd)) { mostrar(est); return true; }
    return false;                                                   // cualquier otro comando sigue su camino normal
  }

  /* ===== Enganche (no hace falta editar main.js) ===== */
  if (typeof Extras !== 'undefined') {
    const comandoExtras = Extras.comando;
    Extras.comando = cmd => comando(cmd) || comandoExtras(cmd);
  } else {
    console.warn('galeria.js: carga este archivo DESPUÉS de extras.js para que reconozca los comandos.');
  }

  return { comando };
})();
