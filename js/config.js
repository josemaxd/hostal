// Aquí se cambian los datos del hostal. No hace falta tocar nada más.
const HOSTAL = {
  nombre: "PRINCESS Hostal ⭐⭐⭐",
  whatsapp: "51930499050",              // código de país + número, sin + ni espacios
  whatsappArticulos: "51926456604",     // exclusivo para "Pedir a habitación"
  zonaHoraria: "America/Lima",
  direccion: "PRINCESS Hostal ⭐⭐⭐ - Av. Gregorio Albarracín 205",
  ciudad: "Tacna, Perú",
  mapsUrl: "https://maps.app.goo.gl/T3QEXTpTPEBCmHwr7",

  // Horario de recepción en formato 24 h (ej. 8 = 8:00, 22 = 22:00).
  // Valores TEMPORALES: cámbialos cuando el dueño confirme el horario real.
  recepcion24h: true,                  // true = atención las 24 h (ignora inicio/fin)
  recepcionInicio: 8,
  recepcionFin: 22,

  checkin: "12:00 p. m.",
  checkout: "11:00 p. m.",

  quienesSomos: {
    razonSocial: "INVERSIONES ABI S.A.C.",
    marca: "PRINCESS Hostal ⭐⭐⭐",
    vision: "Alcanzar el reconocimiento y preferencia de los clientes como el mejor establecimiento especializado de Tacna, en brindar un servicio personalizado y lo mejor de la hospitalidad peruana.",
    mision: "Estamos comprometidos en brindar un servicio personalizado, que cumpla plenamente con los requerimientos y expectativas de las personas que viajan a Tacna por salud, negocio o placer, y donde los huéspedes reciban un trato sincero y cálido con sensación de hogar.",
    valores: "HONRADEZ – RESPONSABILIDAD – RESPETO – CALIDEZ",
    objetivos: [
      "Ofrecer una atención personalizada a cada huésped o familia alojada.",
      "Mantener el vínculo familiar como nuestro capital humano responsable y profesional.",
      "Mantener la competitividad del establecimiento a través de constantes capacitaciones del personal y mejoras continuas de las instalaciones.",
      "Conservar la honradez y calidez como principales valores del negocio."
    ]
  },
  membresiaBeneficios: [
    "1.ª visita en el año: 10% de descuento en alojamiento.",
    "2.ª visita en el año: 10% de descuento en alojamiento.",
    "3.ª visita en el año: 10% de descuento en alojamiento.",
    "4.ª visita en el año: 15% de descuento en alojamiento.",
    "5.ª visita en el año: 20% de descuento en alojamiento."
  ],

  // EJEMPLO para el boceto: cambiar por los datos reales.
  wifiRed: "Hostal_Princess",
  wifiClave: "princess2026",

  telefono: "+51 930 499 050",         // botón "Llamar" (vacío = se oculta)

  instagram: "https://www.instagram.com/hotel_princess_tacna?hvrq=eTZyZW1sOWE0eTV4",
  email: "",                            // ej: "hostal@correo.com" (vacío = se oculta)

  // Redes sociales y enlaces rápidos flotantes
  redes: [
    {
      nombre: "Instagram",
      usuario: "@hotel_princess_tacna",
      url: "https://www.instagram.com/hotel_princess_tacna?hvrq=eTZyZW1sOWE0eTV4",
      icono: "bi-instagram",
      clase: "social-ig"
    },
    {
      nombre: "Facebook",
      usuario: "PRINCESS Hostal ⭐⭐⭐",
      url: "https://www.facebook.com/share/p/1EKdGzdCew/",
      icono: "bi-facebook",
      clase: "social-fb"
    },
    {
      nombre: "TikTok",
      usuario: "@princesshostal",
      url: "https://www.tiktok.com/@princesshostal?_t=8ldxixbxvy9&_r=1&fbclid=IwVERTSAWZapVleHRuA2FlbQIxMABwZG9mAXNydGMGYXBwX2lkDDM1MDY4NTUzMTcyOAABH4JakOicKY-2Cin7-ETNDAiQ785CULfVgbJzBeB7jg2xVevRNT38et7fvj0q_aem_kBwwJbiuR2LYJ-uld8GGMg&sfnsn=wa",
      icono: "bi-tiktok",
      clase: "social-tt"
    },
    {
      nombre: "IPerú",
      usuario: "Información turística",
      url: "https://www.peru.travel/es/iperu",
      icono: "bi-info-circle",
      clase: "social-iperu"
    }
  ],

  // (el reglamento ahora está en la lista "reglamento" de más abajo)

  // Reseñas de huéspedes: EJEMPLO para el boceto. Reemplazar por las reales de Google Maps antes de publicar.
  resenasUrl: "https://maps.app.goo.gl/T3QEXTpTPEBCmHwr7",
  calificacion: "4.4",
  totalResenas: 42,
  resenas: [
    {
      autor: "Carolina Andrea LLano Perez",
      estrellas: 5,
      fecha: "Hace 1 mes",
      comentario: "Excelente ubicación, buena atención, buen y contundente desayuno y las camas excelentes, muy limpio y lo más importante barato."
    },
    {
      autor: "Jacqueline Fuenzalida",
      estrellas: 5,
      fecha: "Hace 1 año",
      comentario: "Además de estar bien ubicado y buenos precios, tiene estacionamiento en el mismo hotel, a pasos del mall Solari y del mercado Bolognesi... Excelente."
    },
    {
      autor: "Carlos Duglas Estañaro",
      estrellas: 4,
      fecha: "Hace 1 año",
      comentario: "Muy buen hotel, tranquilo, muy amable el personal y cerca del centro, lo recomiendo."
    }
  ],


  // ---- Temas festivos (cambian solos según la fecha) ----
  // festivos: false = desactiva todo. temaForzado: "navidad" | "halloween" | "patrias" | "sanvalentin" (null = automático por fecha).
  // Para ver todos los temas en el boceto, abre la página con  ?demo=1
  festivos: true,
  temaForzado: null,
  temasFestivos: {
    sanvalentin: {
      desde: [2, 7], hasta: [2, 15],
      mensaje: "💘 Feliz San Valentín",
      items: ["💖", "💗", "💕", "❤️", "💘"],
      modo: "subir",
      colores: { granate: "#C2185B", oscuro: "#8E1146", acento: "#FFD3E1" }
    },
    patrias: {
      desde: [7, 20], hasta: [7, 31],
      mensaje: "¡Felices Fiestas Patrias! 28 y 29 de julio",
      items: ["flag", "flag", "🎉"],
      confeti: true,
      modo: "caer",
      colores: { granate: "#D91023", oscuro: "#A50D1C", acento: "#FFFFFF" }
    },
    halloween: {
      desde: [10, 20], hasta: [11, 1],
      mensaje: "🎃 Feliz Halloween",
      items: ["🎃", "🦇", "👻", "🕸️", "🦇"],
      modo: "caer",
      colores: { granate: "#5E2B97", oscuro: "#3E1A68", acento: "#FF9A3C" }
    },
    navidad: {
      desde: [12, 1], hasta: [1, 1],
      mensaje: "🎄 ¡Feliz Navidad!",
      items: ["🎄", "🎅", "❄️", "❄️", "⛄", "🎁", "⭐"],
      modo: "caer",
      colores: { granate: "#B3202A", oscuro: "#7F141C", acento: "#F2D27A" }
    }
  },

  // ---- EJEMPLOS para el boceto: reemplazar por los datos reales del hostal ----

  // Servicios generales del hostal (iconos de Bootstrap Icons)
  servicios: [
    { icono: "bi-clock-history", nombre: "Recepción 24 horas" },
    { icono: "bi-wifi",          nombre: "WiFi gratis" },
    { icono: "bi-cup-hot",       nombre: "Desayuno incluido" },
    { icono: "bi-p-square",      nombre: "Estacionamiento" },
    { icono: "bi-airplane",      nombre: "Traslado al aeropuerto (con costo)" },
    { icono: "bi-luggage",       nombre: "Guardado de equipaje" },
    { icono: "bi-droplet-half",  nombre: "Agua caliente" },
    { icono: "bi-tv",            nombre: "TV por cable" },
    { icono: "bi-shield-check",  nombre: "Cámaras de seguridad" },
    { icono: "bi-basket",        nombre: "Lavandería (con costo)" }
  ],

  // Reglamento interno (se muestra en una ventana, ya no hace falta el PDF)
  reglamento: [
    "Check-in: 12:00 p. m. · Check-out: 11:00 p. m., según disponibilidad.",
    "Presentar documento de identidad de todos los huéspedes al ingresar, según la Ley N.° 30802. Se guarda una copia de documento de identidad para tener soporte ante una fiscalización.",
    "Respetar el silencio entre las 10:00 p. m. y las 7:00 a. m.",
    "No se permite fumar (Ley N.° 29517) ni consumir sustancias ilegales dentro del hostal.",
    "No se permiten visitas en las habitaciones sin autorización de recepción.",
    "El hostal no se responsabiliza por objetos de valor no entregados en recepción.",
    "Cualquier daño en la habitación será asumido por el huésped."
  ],

  // Lugares recomendados cerca del hostal (Tacna)
  lugaresRecomendados: [
    {
      nombre: "Paseo Cívico y Arco Parabólico",
      categoria: "Turismo · 5 min a pie",
      descripcion: "Centro histórico de Tacna, Catedral y pileta ornamental.",
      mapa: "https://www.google.com/maps/search/?api=1&query=Paseo+Civico+Tacna"
    },
    {
      nombre: "Mercado Central de Tacna",
      categoria: "Comida y compras · 6 min a pie",
      descripcion: "Ideal para desayunos típicos, jugos y compras locales.",
      mapa: "https://www.google.com/maps/search/?api=1&query=Mercado+Central+Tacna"
    },
    {
      nombre: "Alameda Bolognesi",
      categoria: "Paseo y cafés · 8 min a pie",
      descripcion: "Zona tranquila para caminar, tomar café o cenar.",
      mapa: "https://www.google.com/maps/search/?api=1&query=Alameda+Bolognesi+Tacna"
    },
    {
      nombre: "Terminal Terrestre Manuel A. Odría",
      categoria: "Transporte · 10 min en taxi",
      descripcion: "Salidas interprovinciales y hacia Arica.",
      mapa: "https://www.google.com/maps/search/?api=1&query=Terminal+Terrestre+Tacna"
    }
  ],

  // Artículos que el huésped puede pedir a su habitación por WhatsApp
  articulosHabitacion: [
    "Toalla adicional",
    "Almohada extra",
    "Frazada adicional",
    "Papel higiénico",
    "Jabón / Shampoo",
    "Secadora de pelo",
    "Plancha de ropa",
    "Revisión de TV / WiFi"
  ],

  // Servicios adicionales (Cafetería, Artículos Varios, Otros servicios)
  serviciosAdicionales: [
    { categoria: "Jugos", nombre: "Papaya", precio: 6.00 },
    { categoria: "Jugos", nombre: "Maracuyá", precio: 6.00 },
    { categoria: "Jugos", nombre: "Piña", precio: 6.00 },
    { categoria: "Jugos", nombre: "Mixtos", precio: 7.00 },
    { categoria: "Jugos", nombre: "Fresas", precio: 7.00 },
    { categoria: "Jugos", nombre: "Mango", precio: 8.00 },
    { categoria: "Jugos", nombre: "Fresas con leche", precio: 8.00 },
    { categoria: "Jugos", nombre: "Mango con leche", precio: 9.00 },
    { categoria: "Jugos", nombre: "Limonada 1 Lt.", precio: 10.00 },
    { categoria: "Bebidas", nombre: "Té o infusiones", precio: 4.00 },
    { categoria: "Bebidas", nombre: "Leche", precio: 4.00 },
    { categoria: "Bebidas", nombre: "Café instantáneo", precio: 4.00 },
    { categoria: "Bebidas", nombre: "Té / Café con leche", precio: 5.00 },
    { categoria: "Bebidas", nombre: "Chocolate", precio: 7.00 },
    { categoria: "Bebidas", nombre: "Agua hervida 1 Lt.", precio: 3.00 },
    { categoria: "Bebidas", nombre: "Néctar 200 ml.", precio: 2.00 },
    { categoria: "Bebidas", nombre: "Néctar 315 ml.", precio: 3.00 },
    { categoria: "Bebidas", nombre: "Agua 500ml", precio: 2.50 },
    { categoria: "Bebidas", nombre: "Agua sin gas 1 Lt.", precio: 3.00 },
    { categoria: "Bebidas", nombre: "Gaseosa 600ml.", precio: 4.00 },
    { categoria: "Bebidas", nombre: "Cerveza Dorada bot.", precio: 6.00 },
    { categoria: "Bebidas", nombre: "Cerveza Malta bot.", precio: 7.00 },
    { categoria: "Bebidas", nombre: "Cerveza Dorada lata", precio: 8.00 },
    { categoria: "Bebidas", nombre: "Monster Energy", precio: 8.00 },
    { categoria: "Bar", nombre: "Cuba Libre", precio: 7.00 },
    { categoria: "Bar", nombre: "Mojito", precio: 8.00 },
    { categoria: "Bar", nombre: "Pisco Sour", precio: 10.00 },
    { categoria: "Bar", nombre: "Tacna Sour", precio: 10.00 },
    { categoria: "Sandwiches", nombre: "02 panes con Hamburguesa, queso y/o palta", precio: 10.00 },
    { categoria: "Sandwiches", nombre: "02 panes con Huevos revueltos/fritos, jamón y/o queso", precio: 8.00 },
    { categoria: "Sandwiches", nombre: "02 panes con Atún en filete, cebolla y tomate", precio: 8.00 },
    { categoria: "Sandwiches", nombre: "02 panes con Jamón y/o queso amarillo caliente", precio: 7.00 },
    { categoria: "Sandwiches", nombre: "02 panes con Palta y/o queso fresco", precio: 7.00 },
    { categoria: "Sandwiches", nombre: "02 panes con mantequilla y/o mermelada", precio: 5.00 },
    { categoria: "Artículos Varios", nombre: "Peine de viaje", precio: 1.00 },
    { categoria: "Artículos Varios", nombre: "Toalla higiénica", precio: 1.00 },
    { categoria: "Artículos Varios", nombre: "Reacondicionador", precio: 1.00 },
    { categoria: "Artículos Varios", nombre: "Shampoo 10ml", precio: 1.50 },
    { categoria: "Artículos Varios", nombre: "Shampoo 40ml", precio: 2.50 },
    { categoria: "Artículos Varios", nombre: "Desodorante", precio: 1.50 },
    { categoria: "Artículos Varios", nombre: "Toallas húmedas", precio: 3.00 },
    { categoria: "Artículos Varios", nombre: "Cepillo c/ espejo", precio: 3.00 },
    { categoria: "Artículos Varios", nombre: "Cepillo dental", precio: 3.50 },
    { categoria: "Artículos Varios", nombre: "Crema dental 45g.", precio: 3.00 },
    { categoria: "Artículos Varios", nombre: "Crema dental 90g.", precio: 4.00 },
    { categoria: "Artículos Varios", nombre: "Bloqueador", precio: 4.00 },
    { categoria: "Artículos Varios", nombre: "Rasurador", precio: 4.00 },
    { categoria: "Artículos Varios", nombre: "Pilas Paqx2 AAA", precio: 2.50 },
    { categoria: "Artículos Varios", nombre: "Pilas Paqx4 AA", precio: 4.00 },
    { categoria: "Artículos Varios", nombre: "Cortauñas", precio: 3.00 },
    { categoria: "Artículos Varios", nombre: "Candado pequeño", precio: 5.00 },
    { categoria: "Artículos Varios", nombre: "Adaptador - triple", precio: 5.00 },
    { categoria: "Otros servicios", nombre: "Planchado x prenda", precio: 4.00 },
    { categoria: "Otros servicios", nombre: "Lavado de ropa x kg", precio: 12.00 },
    { categoria: "Otros servicios", nombre: "Secador de cabello", precio: 5.00 },
    { categoria: "Otros servicios", nombre: "PS3 / PS4 x hora", precio: 10.00 },
    { categoria: "Otros servicios", nombre: "Coche para bebé", precio: 10.00 },
    { categoria: "Otros servicios", nombre: "Ventilador/calefactor", precio: 10.00 },
    { categoria: "Otros servicios", nombre: "Impresión a b/n x pág.", precio: 0.50 },
    { categoria: "Otros servicios", nombre: "Impresión a color pág.", precio: 1.00 },
    { categoria: "Otros servicios", nombre: "Fotocopia escaneo pág.", precio: 0.50 },
    { categoria: "Otros servicios", nombre: "Fotocopia color x pág.", precio: 1.00 },
    { categoria: "Otros servicios", nombre: "Relación de Pasajeros", precio: 1.50 },
    { categoria: "Otros servicios", nombre: "Tarjeta de Embarque", precio: 1.50 }
  ],

  // Catálogo de habitaciones. precio en soles por noche; null = "Consultar precio".
  // OJO: los precios actuales son DE EJEMPLO para el boceto. Cambiarlos por los reales del hostal.
  // fotos: lista de rutas, ej. ["assets/img/ind-1.jpg", "assets/img/ind-2.jpg"] (vacío = muestra ícono).
  habitaciones: [
    {
      nombre: "Individual (Simple)",
      capacidad: 1,
      cama: "1 cama de 2 plazas",
      descripcion: "Confort y tranquilidad para 01 viajero, cuenta con cómoda cama de 2 plazas.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 70,
      precioHora: null,
      fotos: [
        "hostal/individual-1.jpg",
        "hostal/individual-2.jpg",
        "hostal/individual-3.jpg"
      ],
      icono: "bi-person"
    },
    {
      nombre: "Doble",
      capacidad: 2,
      cama: "2 camas de 1.5 plazas",
      descripcion: "Dos camas separadas, perfecta para amigos, familiares o compañeros de viaje.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 100,
      precioHora: null,
      fotos: [
        "hostal/doble-2.jpg",
        "hostal/doble-3.jpg",
        "hostal/doble-1.jpg"
      ],
      icono: "bi-people"
    },
    {
      nombre: "Matrimonial",
      capacidad: 2,
      cama: "1 cama de 2 plazas",
      descripcion: "Cama matrimonial amplia, diseñada para parejas que buscan descanso y comodidad.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 100,
      precioHora: null,
      fotos: [
        "hostal/546028886.jpg",
        "hostal/images (1).jpg",
        "hostal/images (4).jpg",
        "hostal/images (5).jpg"
      ],
      icono: "bi-heart"
    },
    {
      nombre: "Matrimonial Suite",
      capacidad: 2,
      cama: "1 cama de 2.5 plazas",
      descripcion: "Amplia suite matrimonial con cama de 2.5 plazas, diseñada para una estadía superior.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 120,
      precioHora: null,
      fotos: [
        "hostal/matrimonial-suite-1.jpg",
        "hostal/matrimonial-suite-2.jpg"
      ],
      icono: "bi-gem"
    },
    {
      nombre: "Doble Familiar",
      capacidad: 3,
      cama: "1 cama de 2 plazas y 1 cama de 1.5 plazas",
      descripcion: "Ideal para 3 personas o familias pequeñas, con una cama de 2 plazas y una de 1.5 plazas.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 135,
      precioHora: null,
      fotos: [
        "hostal/doble-familiar-1.jpg"
      ],
      icono: "bi-people-fill"
    },
    {
      nombre: "Triple",
      capacidad: 3,
      cama: "3 camas de 1.5 plazas",
      descripcion: "Tres camas de 1.5 plazas en un ambiente cómodo y funcional para compañeros o amigos.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 135,
      precioHora: null,
      fotos: [
        "hostal/images (9).jpg",
        "hostal/3d8931e9-d749-4bc5-8429-8f169d989e7e.avif"
      ],
      icono: "bi-house"
    },
    {
      nombre: "Triple Familiar",
      capacidad: 4,
      cama: "1 cama de 2 plazas y 2 camas de 1.5 plazas",
      descripcion: "Habitación espaciosa para 4 personas con una cama de 2 plazas y dos de 1.5 plazas.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 180,
      precioHora: null,
      fotos: [
        "hostal/triple-familiar-1.jpg"
      ],
      icono: "bi-house-heart"
    },
    {
      nombre: "Cuádruple",
      capacidad: 4,
      cama: "4 camas de 1.5 plazas",
      descripcion: "Cuatro camas de 1.5 plazas, ideal para grupos de amigos o delegaciones.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 180,
      precioHora: null,
      fotos: [
        "hostal/images (10).jpg",
        "hostal/images (11).jpg"
      ],
      icono: "bi-building"
    },
    {
      nombre: "Cuádruple Familiar",
      capacidad: 5,
      cama: "1 cama de 2 plazas y 3 camas de 1.5 plazas",
      descripcion: "Nuestra habitación más amplia para 5 personas, con una cama de 2 plazas y tres de 1.5 plazas.",
      amenidades: ["Cafetería 7:30–9:00 AM", "TV Smart (Netflix / Disney+)", "Estacionamiento", "Internet WiFi", "Agua caliente 24h", "Caja de seguridad", "Frigobar"],
      precio: 225,
      precioHora: null,
      fotos: [
        "hostal/cuadruple-familiar-1.jpg"
      ],
      icono: "bi-houses"
    }
  ]
};
