/* ============================================================================
   SONIDO: efectos puntuales y sonido ambiente por estancia

   - EFECTOS: suenan una vez cuando el jugador escribe un comando concreto
     (por ejemplo, «encender cafetera»). Se añaden como una línea más en «efectos».
   - AMBIENTES: suenan en bucle mientras el jugador está en una estancia
     (por ejemplo, la terraza) y se apagan solos al salir. Se añaden en «ambientes».

   Instalación: <script src="js/sonido.js"></script> en index.html, DESPUÉS de
   musica.js y ANTES de hipnosis.js y main.js (el orden importa). No hace falta tocar
   main.js: este archivo se engancha a Extras.comando y a Juego.terminar, igual que hipnosis.js.

   Los archivos de audio van en la carpeta audio/ (puedes cambiar las rutas).
   Mejor MP3 u OGG y cortos. Si un archivo no existe, simplemente no suena.
   ============================================================================ */
const Sonido = (() => {

  /* ===== CONFIGURACIÓN ===== */

  /* Efectos puntuales. Cada línea:
       cuando:  qué debe escribir el jugador (expresión regular; el comando llega sin tildes y en minúsculas)
       si:      condición opcional sobre el estado del juego (est); si no se cumple, no suena
       sonido:  ruta del archivo
       volumen: de 0 a 1 (opcional)
     Si un comando encaja con varias líneas, suena solo la primera. */
  const efectos = [
    { cuando: /^(encender|enciende|activar|poner|conectar)\b.*cafetera/,
      si: est => est.estancia === 'cocina',
      sonido: 'audio/cafetera.mp3', volumen: 0.8 },

    { cuando: /^(hacer|preparar|usar|poner)\b.*cafe/,
      si: est => est.estancia === 'cocina' && !est.cafeHecho && !est.cafeTomado,   // solo la primera vez que se prepara
      sonido: 'audio/cafetera.mp3', volumen: 0.8 },

    { cuando: /^(tirar|lanzar|arrojar)\b.*huevo/,
      si: est => est.estancia === 'terraza',
      sonido: 'audio/huevo.mp3', volumen: 0.9 },

      { cuando: /^(tocar)\b.*guitarra/,
      si: est => est.estancia === 'habitacion',
      sonido: 'audio/guitarra.mp3', volumen: 0.9 },

    { cuando: /^(comer|comerse|tomar|tomarse|tragar|tragarse|ingerir)\b.*(pastilla|pildora)/,
      si: est => est.inventario.includes('pastilla') && !est.pastillaTomada,           // solo si de verdad se la toma
      sonido: 'audio/pastilla.mp3', volumen: 0.8 },
        { cuando: /^(tirar)\b.*cisterna/,
      si: est => est.estancia === 'bano',
      sonido: 'audio/cisterna.mp3', volumen: 0.8 }

    /* Para añadir uno nuevo, copia una línea de arriba y cambia los datos. */
  ];

  /* Sonido ambiente por estancia (clave = identificador de la estancia en data.js). */
  const ambientes = {
    terraza: { sonido: 'audio/terraza.mp3', volumen: 0.35 }
    /* Ejemplo: cocina: { sonido: 'audio/nevera.mp3', volumen: 0.2 }, */
  };

  const fundidoMs = 600;      // duración del fundido al entrar/salir de una estancia

  /* ===== Efectos ===== */
  const limite = v => Math.max(0, Math.min(1, v));

  function efecto(src, volumen = 1) {
    if (!src) return;
    try {
      const a = new Audio(src);
      a.volume = limite(volumen);
      const p = a.play();
      if (p && p.catch) p.catch(() => {});       // si el navegador lo bloquea o falta el archivo, no pasa nada
    } catch (e) { /* sin audio disponible */ }
  }

  /* ===== Ambiente ===== */
  let actual = null;           // { estancia, audio, vol, fallo }

  function fundir(a, hasta, ms, alTerminar) {
    clearInterval(a._fundido);
    const pasos = 12, ini = a.volume;
    let i = 0;
    a._fundido = setInterval(() => {
      i++;
      a.volume = limite(ini + (hasta - ini) * i / pasos);
      if (i >= pasos) { clearInterval(a._fundido); if (alTerminar) alTerminar(); }
    }, ms / pasos);
  }
  function apagar(amb) { fundir(amb.audio, 0, fundidoMs, () => amb.audio.pause()); }
  function arrancar(amb) {
    try {
      const p = amb.audio.play();
      if (p && p.then) p.then(() => fundir(amb.audio, amb.vol, fundidoMs)).catch(() => {});   // bloqueado: se reintenta en el siguiente comando
      else fundir(amb.audio, amb.vol, fundidoMs);
    } catch (e) { amb.fallo = true; }
  }

  function actualizarAmbiente() {
    const est = Juego.estado;
    const conf = est.terminado ? null : ambientes[est.estancia];
    if (actual && (!conf || actual.estancia !== est.estancia)) { apagar(actual); actual = null; }
    if (conf && !actual) {
      const a = new Audio(conf.sonido);
      a.loop = true; a.volume = 0;
      actual = { estancia: est.estancia, audio: a, vol: limite(conf.volumen ?? 0.4), fallo: false };
      a.addEventListener('error', () => { if (actual && actual.audio === a) actual.fallo = true; });
      arrancar(actual);
    } else if (actual && actual.audio.paused && !actual.fallo) {
      arrancar(actual);                         // por si el navegador lo había bloqueado al principio
    }
  }

  /* ===== Enganche a cada comando ===== */
  function revisar(cmd) {
    const est = Juego.estado;
    if (!est.terminado && !est.esperandoCodigo) {
      const e = efectos.find(f => f.cuando.test(cmd) && (!f.si || f.si(est)));
      if (e) efecto(e.sonido, e.volumen);        // las condiciones se miran ANTES de ejecutar el comando
    }
    setTimeout(actualizarAmbiente, 0);          // y el ambiente DESPUÉS, cuando ya ha cambiado la estancia
  }

  if (typeof Extras !== 'undefined') {
    const comandoExtras = Extras.comando;
    Extras.comando = cmd => { revisar(cmd); return comandoExtras(cmd); };
  } else {
    console.warn('sonido.js: carga este archivo DESPUÉS de extras.js para que reconozca los comandos.');
  }

  /* Al terminar la partida el juego deja de leer comandos, así que el ambiente se apaga aquí. */
  function instalarTerminar() {            // se ejecuta cuando ya existe Juego (evento load)
    if (typeof Juego === 'undefined') return;
    const terminarOriginal = Juego.terminar;
    Juego.terminar = i => { const r = terminarOriginal(i); actualizarAmbiente(); return r; };
  }
  if (typeof window !== 'undefined') window.addEventListener('load', instalarTerminar);

  return { efecto, revisar, actualizarAmbiente };
})();
