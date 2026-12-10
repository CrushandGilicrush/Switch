/* ============================================================================
   EXAMINAR: descripciones extra de objetos y sinónimos, estancia por estancia.

   Se carga DESPUÉS de data.js y mazmorra.js y ANTES de main.js. Añade objetos a
   Datos.objetos SOLO si todavía no existen (lo que ya tengas en data.js manda),
   salvo el bloque «correcciones», que sí reescribe unas pocas descripciones que
   contradecían la descripción de su estancia (se desactiva con reescribirExistentes = false).

   Cómo añadir algo nuevo:
   - Un objeto: añade   clave: 'descripción'   en la estancia que toque, dentro de «nuevos».
     La clave va en minúsculas y SIN tildes (estanteria, no estantería).
   - Un sinónimo: añade   palabra: 'clave'   en «sinonimos» de esa estancia.
     Los sinónimos de una estancia no afectan a las demás («mesa» puede ser el escritorio
     en el despacho y la mesa redonda en la terraza).
   ============================================================================ */
(() => {
  const reescribirExistentes = true;

  /* ===== Objetos nuevos por estancia ===== */
  const nuevos = {
    salon: {
      ventana: 'La ventana queda justo sobre el radiador, con la persiana a media altura. Entre las lamas solo se ve un trozo de cielo claro.',
      persiana: 'La persiana está a media altura. Las lamas filtran la luz y la dejan caer en líneas rectas sobre la alfombra.',
      alfombra: 'Una alfombra de tono claro, sin una arruga ni una mota. Las líneas de luz de la persiana la cruzan de lado a lado.',
      suelo: 'Una tarima de madera limpia, sin una mota de polvo. La alfombra ocupa buena parte.',
      cojines: 'Los cojines del sofá están mullidos y alineados, sin una sola marca de que alguien se haya sentado.',
      plaid: 'Un plaid doblado con esmero sobre el brazo del sofá. Es suave y huele a limpio.',
      techo: 'Un techo blanco, liso y sin una grieta.',
      paredes: 'Paredes de un tono claro, limpias y sin marcas.',
      puerta: 'La puerta del salón está cerrada y ajustada a su marco, sin un roce.'
    },
    habitacion: {
      puerta: 'La puerta cierra bien, sin un roce ni un crujido. Con ella cerrada, el silencio de la habitación es casi total.',
      moqueta: 'Una moqueta gruesa que se traga los pasos y cualquier ruido. Está limpia y sin marcas.',
      persiana: 'La persiana está casi bajada. Por la rendija entra una raya de luz que cruza la colcha.',
      colcha: 'La colcha cubre la cama. La raya de luz de la persiana la cruza en diagonal.',
      lamparita: 'La lamparita del cabecero está apagada.',
      cabecero: 'El cabecero de la cama, con la lamparita apagada a un lado.',
      flexo: 'El flexo está apagado, con el brazo plegado y la bombilla fría.',
      perchas: 'Las perchas cuelgan quietas dentro del armario, en fila, sin rozarse.',
      ropa: 'La ropa guardada huele a limpio y a tu jabón. Todo está en su sitio.',
      correa: 'Una correa de cuero colgada del tirador del armario. Está quieta y sin una marca.',
      techo: 'Un techo blanco y liso, en penumbra.',
      paredes: 'Paredes lisas, en penumbra y sin una marca.'
    },
    despacho: {
      silla: 'La silla está arrimada al escritorio, recta, sin la huella de nadie.',
      secante: 'El secante está perfectamente cuadrado en el centro de la mesa, sin una sola mancha de tinta.',
      cable: 'El cable del ordenador va recogido con una brida. No hay ni un lazo suelto.',
      estanteria: 'Una estantería baja donde los juegos de mesa se apilan por cajas y tamaños, con las esquinas intactas.',
      torre: 'La torre del ordenador está apagada: el piloto, muerto.',
      pantalla: 'La pantalla está negra e inclinada hacia la silla vacía.',
      puerta: 'La puerta del despacho está cerrada.',
      suelo: 'Un suelo limpio y despejado. Nada fuera de sitio.',
      techo: 'Un techo liso y blanco.',
      paredes: 'Paredes sobrias, sin adornos. Solo el cuadro, frente al escritorio.'
    },
    cocina: {
      mandos: 'Los mandos de los fogones están todos en cero.',
      imanes: 'Unos imanes alineados en el lateral de la nevera, como puestos con regla.',
      suelo: 'Un suelo limpio y sin una sola huella.',
      techo: 'Un techo liso y blanco.',
      paredes: 'Paredes limpias y sin salpicaduras. Al fondo, la caldera.',
      puerta: 'La puerta de la cocina, ajustada a su marco.'
    },
    bano: {
      mampara: 'Una mampara de cristal protege la ducha. Al otro lado, todo permanece en silencio.',
      grifo: 'Un grifo cromado sobre el lavabo. Gotea de vez en cuando.',
      luz: 'Una luz tenue que apenas consigue disipar las sombras de los rincones.',
      rincones: 'Los rincones se pierden entre sombras que la luz tenue no llega a disipar.',
      suelo: 'Un suelo de baldosa, frío al tacto.',
      techo: 'Un techo bajo y blanco, apenas alcanzado por la luz.',
      paredes: 'Paredes alicatadas, frías y algo húmedas.',
      puerta: 'La puerta del baño, ajustada a su marco.'
    },
    terraza: {
      mesa: 'Una mesa redonda de hierro pintado, en el centro de la terraza.',
      sillas: 'Dos sillas enfrentadas, con las patas bien asentadas.',
      barandilla: 'La barandilla corre a lo largo del borde, fría y sin un dedo marcado. Por debajo se oye la calle.',
      peto: 'El peto de la terraza es bajo, y las macetas se alinean contra él.',
      flores: 'Una de las macetas tiene las flores todavía cerradas.',
      tierra: 'La tierra de las macetas está recién rascada y huele a mojado.',
      cielo: 'Un cielo claro y sin nubes. El aire aquí es más fresco que dentro.',
      suelo: 'El suelo de la terraza, limpio y fresco.',
      puerta: 'La puerta que comunica la terraza con el interior de la casa.'
    },
    mazmorra: {
      suelo: 'Losas de piedra frías y desiguales.',
      techo: 'Un techo bajo de piedra, ennegrecido.',
      paredes: 'Muros de piedra, fríos y húmedos.',
      escalera: 'La escalera de caracol por la que has bajado. Sube de nuevo hacia la casa.'
    }
  };

  /* ===== Sinónimos propios de cada estancia (palabra → clave del objeto) ===== */
  const sinonimos = {
    salon: {
      butaca: 'sofa', sillon: 'sofa', madera: 'suelo', lampara: 'luz', libros: 'biblioteca',
      estanteria: 'biblioteca', manta: 'plaid', cojin: 'cojines', lamas: 'persiana'
    },
    habitacion: {
      ventana: 'persiana', suelo: 'moqueta', lampara: 'lamparita', sabanas: 'cama', colchon: 'cama'
    },
    despacho: {
      mesa: 'escritorio', 'mesa de trabajo': 'escritorio', butaca: 'silla', sillon: 'silla',
      estante: 'estanteria', brida: 'cable', monitor: 'pantalla', cajas: 'juegos de mesa'
    },
    cocina: {
      fogones: 'cocina', panel: 'caldera', 'panel digital': 'caldera'
    },
    bano: {
      porcelana: 'lavabo', compartimentos: 'mueble', productos: 'mueble', sombras: 'rincones',
      taza: 'inodoro', wc: 'inodoro'
    },
    terraza: {
      silla: 'sillas', 'mesa redonda': 'mesa', flor: 'flores'
    },
    mazmorra: {}
  };

  /* Sinónimos válidos en cualquier estancia. */
  const sinonimosGlobales = { pared: 'paredes' };

  /* ===== Correcciones: descripciones antiguas que contradecían la de la estancia ===== */
  const correcciones = {
    salon: { sofa: 'Un sofá de tapizado claro, mullido y sin arrugas. Los cojines están alineados y un plaid doblado reposa en el brazo.' },
    despacho: { escritorio: 'La mesa de trabajo está despejada: el secante, perfectamente cuadrado, el ordenador, y un metrónomo de madera, herencia de tu abuela.' },
    terraza: { macetas: 'Las macetas se alinean contra el peto, con la tierra recién rascada y las hojas limpias. En una de ellas, las flores siguen cerradas.' }
  };

  /* ===== Aplicación (no hace falta tocar nada de aquí para abajo) ===== */
  if (typeof Datos === 'undefined') return;
  Datos.aliasEstancia = Datos.aliasEstancia || {};

  for (const [est, objs] of Object.entries(nuevos)) {
    if (!Datos.estancias[est]) continue;                          // por si una estancia aún no existe
    Datos.objetos[est] = Datos.objetos[est] || {};
    for (const [clave, texto] of Object.entries(objs)) {
      if (Datos.objetos[est][clave] === undefined) Datos.objetos[est][clave] = texto;
    }
  }
  if (reescribirExistentes) {
    for (const [est, objs] of Object.entries(correcciones)) {
      if (Datos.objetos[est]) Object.assign(Datos.objetos[est], objs);
    }
  }
  for (const [est, sin] of Object.entries(sinonimos)) {
    Datos.aliasEstancia[est] = Object.assign({}, sin, Datos.aliasEstancia[est]);
  }
  Object.keys(sinonimosGlobales).forEach(k => { if (Datos.alias[k] === undefined) Datos.alias[k] = sinonimosGlobales[k]; });
})();
