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
   /* salon: {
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
    }*/

     salon: {
  ventana: 'La ventana queda justo sobre el radiador, con la persiana a media altura. Entre las lamas solo se ve un trozo de cielo claro. El marco es de madera pintada de blanco y en las esquinas la pintura ha saltado un poco, dejando ver la veta. El cristal tiene una burbuja antigua en el ángulo inferior derecho, y por ahí el cielo se deforma.',
  persiana: 'La persiana está a media altura. Las lamas filtran la luz y la dejan caer en líneas rectas sobre la alfombra. El cordón cuelga a un lado, con el nudo gastado por los dedos. Si sopla algo de aire, la persiana se mueve unos milímetros y las líneas de luz se desplazan por la alfombra.',
  alfombra: 'Una alfombra de tono claro, sin una arruga ni una mota. Las líneas de luz de la persiana la cruzan de lado a lado. El pelo es corto y se aplasta en la dirección en que alguien ha pasado el pie, dejando una huella tenue que el resto de la superficie no tiene.',
  suelo: 'Una tarima de madera limpia, sin una mota de polvo. La alfombra ocupa buena parte. Las lamas están bien encajadas, aunque una, junto a la ventana, cruje al pisarla. La cera del barniz devuelve un brillo apagado.',
  cojines: 'Los cojines del sofá están mullidos y alineados, sin una sola marca de que alguien se haya sentado. Son de un tejido grueso, de tono neutro, y conservan la forma del último golpe con que se les sacudió. El sofá, debajo, es bajo y firme.',
  plaid: 'Un plaid doblado con esmero sobre el brazo del sofá. Es suave y huele a limpio. Los flecos asoman por un lado, todos hacia el mismo sitio, y en el doblez se ve la línea marcada del planchado.',
  techo: 'Un techo blanco, liso y sin una grieta. En el centro cuelga una lámpara de pantalla opaca, apagada. La pintura está uniforme y no tiene desconchones.',
  paredes: 'Paredes de un tono claro, limpias y sin marcas. La pintura es mate y en los bordes, junto a la moldura, se ve una línea más fina y más oscura de un brochazo antiguo.',
  puerta: 'La puerta del salón está cerrada y ajustada a su marco, sin un roce. Tiene el picaporte de metal, algo deslucido por el uso, y una placa de latón alrededor de la cerradura.'
},
habitacion: {
  puerta: 'La puerta cierra bien, sin un roce ni un crujido. Con ella cerrada, el silencio de la habitación es casi total. Es una puerta gruesa, de madera maciza, y el canto tapa por completo la línea de luz del pasillo.',
  moqueta: 'Una moqueta gruesa que se traga los pasos y cualquier ruido. Está limpia y sin marcas. Las fibras son largas y al andar se abren y se cierran detrás del pie; en la puerta hay una franja algo más aplastada.',
  persiana: 'La persiana está casi bajada. Por la rendija entra una raya de luz que cruza la colcha. La raya es fina y muy blanca, y con el paso de la mañana se va desplazando por la tela.',
  colcha: 'La colcha cubre la cama. La raya de luz de la persiana la cruza en diagonal. Es de algodón grueso, de un tono apagado, y está estirada hasta los bordes de la cama, sin dobleces.',
  lamparita: 'La lamparita del cabecero está apagada. Tiene la pantalla de tela y el pie de cerámica, y el interruptor está en el cable, al alcance de la mano desde la cama.',
  cabecero: 'El cabecero de la cama, con la lamparita apagada a un lado. Es de madera oscura, de barrotes verticales, y en la parte alta el barniz está más claro donde apoyan las manos.',
  flexo: 'El flexo está apagado, con el brazo plegado y la bombilla fría. El brazo es articulado y la pantalla metálica tiene una abolladura pequeña en el borde.',
  perchas: 'Las perchas cuelgan quietas dentro del armario, en fila, sin rozarse. Son todas iguales, de madera, y el armario tiene el fondo de un tono más claro que el resto, por el poco sol que le llega.',
  ropa: 'La ropa guardada huele a limpio y a tu jabón. Todo está en su sitio. Las perchas van de un extremo a otro según la prenda, y en el estante de arriba hay dobladas las cosas que no se cuelgan.',
  correa: 'Una correa de cuero colgada del tirador del armario. Está quieta y sin una marca. El cuero es oscuro y rígido, y el tirador, por el peso, ha quedado algo ladeado.',
  techo: 'Un techo blanco y liso, en penumbra. La lámpara central es pequeña y está apagada. El techo se pierde en la falta de luz.',
  paredes: 'Paredes lisas, en penumbra y sin una marca. La pintura es mate, de un tono que la penumbra vuelve indefinido. Junto al rodapié hay una sombra más densa.'
},
despacho: {
  silla: 'La silla está arrimada al escritorio, recta, sin la huella de nadie. Es de respaldo alto, tapizada en un tejido basto, y las patas dejan cuatro marcas hundidas en la moqueta.',
  secante: 'El secante está perfectamente cuadrado en el centro de la mesa, sin una sola mancha de tinta. El papel es grueso y poroso, y los bordes están recortados con cuidado.',
  cable: 'El cable del ordenador va recogido con una brida. No hay ni un lazo suelto. Baja por detrás de la mesa y desaparece en una regleta atornillada al zócalo.',
  estanteria: 'Una estantería baja donde los juegos de mesa se apilan por cajas y tamaños, con las esquinas intactas. La madera está sin barnizar y las cajas, en el canto, tienen el cartón algo rozado por el uso.',
  torre: 'La torre del ordenador está apagada: el piloto, muerto. Está bajo la mesa, a un lado, y la rejilla frontal acumula una pelusa fina.',
  pantalla: 'La pantalla está negra e inclinada hacia la silla vacía. El pie es ancho y pesado, y en el cristal, apagado, se refleja el cuadro de la pared opuesta.',
  puerta: 'La puerta del despacho está cerrada. Es de contrachapado pintado, con una mirilla de latón y el pomo de bola.',
  suelo: 'Un suelo limpio y despejado. Nada fuera de sitio. La madera está pulida y en el centro, bajo la mesa, tiene una zona más mate por el desgaste del paso.',
  techo: 'Un techo liso y blanco. La lámpara central es de tubo y da una luz fría que deja el resto de la habitación en sombra.',
  paredes: 'Paredes sobrias, sin adornos. Solo el cuadro, frente al escritorio. El cuadro es pequeño, con marco negro, y cuelga algo bajo, a la altura de la vista de quien se sienta.'
},
cocina: {
  mandos: 'Los mandos de los fogones están todos en cero. Son de plástico duro, con los números borrados por el uso, y los fogones, apagados, tienen las parrillas todavía tibias de la última vez.',
  imanes: 'Unos imanes alineados en el lateral de la nevera, como puestos con regla. Son de distintos colores y formas, y uno de ellos sujeta un papel doblado por la mitad.',
  suelo: 'Un suelo limpio y sin una sola huella. Las baldosas son de un tono claro y las juntas, algo más oscuras, se ven rectas y parejas.',
  techo: 'Un techo liso y blanco. La luz es blanca y directa, y sobre la encimera deja un reflejo alargado.',
  paredes: 'Paredes limpias y sin salpicaduras. Al fondo, la caldera. La caldera es blanca y cuadrada, con el tubo de desagüe bajando recto hasta el suelo.',
  puerta: 'La puerta de la cocina, ajustada a su marco. Tiene un cristal esmerilado en la mitad superior y la manilla de metal.'
},
bano: {
  mampara: 'Una mampara de cristal protege la ducha. Al otro lado, todo permanece en silencio. El cristal está limpio y en los perfiles de aluminio hay algunas gotas secas.',
  grifo: 'Un grifo cromado sobre el lavabo. Gotea de vez en cuando. El cromo está picado en la base y el desagüe, alrededor, tiene una mancha de cal.',
  luz: 'Una luz tenue que apenas consigue disipar las sombras de los rincones. Viene de una tulipa de cristal esmerilado sobre el espejo, y tiembla un poco al encenderse.',
  rincones: 'Los rincones se pierden entre sombras que la luz tenue no llega a disipar. Son esquinas estrechas, con el zócalo más oscuro por la humedad.',
  suelo: 'Un suelo de baldosa, frío al tacto. Las baldosas son pequeñas, con juntas anchas, y en la del desagüe hay un cerco de cal.',
  techo: 'Un techo bajo y blanco, apenas alcanzado por la luz. Tiene una mancha de humedad antigua en un ángulo, con el borde marcado.',
  paredes: 'Paredes alicatadas, frías y algo húmedas. Los azulejos son blancos y en la junta de la ducha el rejuntado está más oscuro.',
  puerta: 'La puerta del baño, ajustada a su marco. Es estrecha y el canto inferior está algo hinchado por la humedad.'
},
terraza: {
  mesa: 'Una mesa redonda de hierro pintado, en el centro de la terraza. La pintura verde está saltada en varios puntos y por las grietas asoma el óxido.',
  sillas: 'Dos sillas enfrentadas, con las patas bien asentadas. Son del mismo hierro pintado que la mesa, con el asiento de listones, y una tiene la pintura del reposabrazos gastada.',
  barandilla: 'La barandilla corre a lo largo del borde, fría y sin un dedo marcado. Por debajo se oye la calle. Es de barrotes finos, y la pintura está descascarillada en la parte baja.',
  peto: 'El peto de la terraza es bajo, y las macetas se alinean contra él. Es de ladrillo revocado y la albardilla de arriba tiene alguna lasca.',
  flores: 'Una de las macetas tiene las flores todavía cerradas. Son pequeñas y están en el tallo más alto, y las hojas de alrededor están algo mustias.',
  tierra: 'La tierra de las macetas está recién rascada y huele a mojado. Está suelta y oscura, y en el borde de la maceta se han pegado algunos granos.',
  cielo: 'Un cielo claro y sin nubes. El aire aquí es más fresco que dentro. El sol da de lleno en la mitad de la terraza y deja la otra mitad en sombra.',
  suelo: 'El suelo de la terraza, limpio y fresco. Es de baldosa rojiza y en las juntas, entre baldosa y baldosa, crece un poco de hierba rala.',
  puerta: 'La puerta que comunica la terraza con el interior de la casa. Tiene un cristal y una cortina recogida a un lado, con el armazón de la cortina algo torcido.'
},
mazmorra: {
  suelo: 'Losas de piedra frías y desiguales. Las juntas están llenas de polvo fino y en un rincón hay una humedad oscura que no se seca.',
  techo: 'Un techo bajo de piedra, ennegrecido. Las vigas de madera que lo cruzan están oscuras y alguna tiene telarañas en el ángulo.',
  paredes: 'Muros de piedra, fríos y húmedos. Los sillares están irregulares y en las juntas más bajas hay un verdín tenue.',
  escalera: 'La escalera de caracol por la que has bajado. Sube de nuevo hacia la casa. El caracol es estrecho, con la piedra desgastada en el centro de cada peldaño y un pasamanos de hierro flojo en la pared.'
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
