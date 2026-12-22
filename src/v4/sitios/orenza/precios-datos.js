// Precios públicos de B.brand y B.content, por país.
//
// Fuente: artefacto «Plan GENERAL TINGE 2027», pestaña Precios
// (precios.html, versión 1796924450-f481, leída el 10-dic-2026):
// - B.brand: cotizador de la pestaña (niveles Restyling / Marca nueva y
//   Toolkit corporativo), extras «Dónde va a vivir tu marca», incluye y no incluye.
// - B.content: packs por cantidad de videos, add-ons de adaptaciones, licencia
//   de uso y lo que no incluye.
//
// Monedas (pedido de Jonathan, 10-dic-2026):
// - Colombia: pesos (COP), tal cual el plan.
// - México y EE. UU.: dólares (USD) = pesos ÷ 3.500, redondeado a decenas
//   (la misma conversión que usa el plan).
// - EE. UU.: dólares de México × 1,6, redondeado a decenas (fórmula del plan:
//   pais==='us' ? 1.6 : 1). Decisión de Jonathan, 10-dic-2026. Lo que el plan
//   ya da en dólares (Toolkit, desde USD 40.000) no cambia fuera de Colombia.
// - Colombia siempre en pesos, también lo que el plan da en dólares (Jonathan,
//   10-dic-2026): dólares × 3.500, así que el Toolkit es desde $140 M.
// Todos los precios son antes de impuestos.
// Si cambian los precios del plan, se cambian aquí (solo los valores en pesos).
//
// Ajustes de Jonathan (10-dic-2026, sobre el análisis de /precios):
// - Precios de marca no redondos: 8,7 · 15,8 · 25,8 · 30,8 · 55,8 M.
// - Extras de marca en porcentaje del plan, como en Campañas, igualados para que en
//   Rebranding ($25 M) den lo mismo que los valores fijos de antes: web 5/25 = 20 %,
//   calle 4/25 = 16 %, animación 6/25 = 24 %, empaque 4,5/25 = 18 % por línea y
//   referencia extra 1/25 = 4 %.
// - Campañas: todos los medios suman un porcentaje del pack, como en Marca (Jonathan,
//   10-dic: «debe ser lo mismo»). TV y OOH con los % que el plan 2027 le muestra al
//   cliente; el de TV cubre hasta 2 comerciales en Escala y 4 en Campaña, como el plan.
// - Países: Marca usa los mismos que Campañas (Jonathan, 10-dic: «el porcentaje mismo que
//   los de campaña»): 1 país incluido, 2 a 3 +40 %, 4 o más +80 % y se recomienda Enterprise.
// - Locución (Jonathan, 10-dic): costo estimado del locutor más un margen, con una parte fija y
//   una por video, así que cada video cuesta menos en los packs grandes. El cálculo vive en la
//   pestaña de costos del plan 2027; aquí solo van los precios que resultan.

// Países de uso, para Marca y Campañas (los % del plan 2027 para Campañas).
export const PAISES_USO = [{ id: '1', nombre: '1 país', pct: 0 }, { id: '3', nombre: '2 a 3 países', pct: 0.4 }, { id: '4', nombre: '4 o más países', pct: 0.8 }]
export const ENTERPRISE = 'Con este alcance te recomendamos Enterprise: lo cotizamos a presupuesto con condiciones corporativas.'

export const TRM_PLAN = 3500
export const FACTOR_US = 1.6

export const PAISES = {
  co: { nombre: 'Colombia', moneda: 'COP' },
  mx: { nombre: 'México', moneda: 'USD' },
  us: { nombre: 'Estados Unidos', moneda: 'USD' },
}

// Códigos para el enlace del correo (?r=...). No dicen el país a simple vista
// para que nadie lo cambie a mano y compare. Se leen una vez y se guardan en
// la sesión; la URL queda limpia.
export { CODIGOS_ENLACE } from './codigos-enlace.js'

// cop: valor en pesos del plan. usd: valor que el plan ya da en dólares
// (se muestra igual en todos los países).
export function precioEn(pais, { cop, usd }) {
  if (usd) return pais === 'co' ? { moneda: 'COP', valor: usd * TRM_PLAN } : { moneda: 'USD', valor: usd }
  if (pais === 'co') return { moneda: 'COP', valor: cop }
  const f = pais === 'us' ? FACTOR_US : 1
  return { moneda: 'USD', valor: Math.round((cop / TRM_PLAN) * f / 10) * 10 }
}

// Formato corto, como en el plan: $8 M en pesos, USD 2.290 en dólares.
export function formatoPrecio({ moneda, valor }) {
  if (moneda === 'COP') return `$${(valor / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 2 })} M`
  return `USD ${valor.toLocaleString('es-CO')}`
}

// El precio más bajo de un servicio en pesos (para «desde» en el selector).
export function desdeCop(prod) {
  return Math.min(...prod.grupos.flatMap((g) => g.planes).filter((p) => p.cop).map((p) => p.cop))
}

// Líneas del cotizador de B.content, en pesos: [[texto, valor], ...]. El total es su suma.
// sel: { medios: Set, pais, tiempo, voz }.
// Medios, países y tiempo suman un % del pack (como en el plan); la locución es un valor por pack.
export function lineasCotizador(cot, plan, sel) {
  const base = plan.cop
  const l = [[`Pack ${plan.nombre}`, base]]
  for (const m of cot.medios) {
    if (m.incluido || !sel.medios.has(m.id)) continue
    if (m.pct && m.pct[plan.nombre] != null) l.push([`${m.nombre} (+${Math.round(m.pct[plan.nombre] * 100)} %)`, base * m.pct[plan.nombre]])
  }
  const pPais = cot.paises.find((x) => x.id === sel.pais)
  if (pPais.pct) l.push([`${pPais.nombre} (+${Math.round(pPais.pct * 100)} %)`, base * pPais.pct])
  const pTiempo = cot.tiempo.find((x) => x.id === sel.tiempo)
  if (pTiempo.pct) l.push([`${pTiempo.nombre} de uso (+${Math.round(pTiempo.pct * 100)} %)`, base * pTiempo.pct])
  if (sel.voz) l.push(['Locución profesional', cot.locucion[plan.nombre]])
  return l
}

export const PRODUCTOS = [
  {
    id: 'brand',
    nombre: 'B.brand',
    // Selector de servicios de /precios (pedido de Jonathan, 10-dic-2026: la página se
    // lee por servicio, como en el plan: «Impulsa tu marca»).
    servicio: 'Marca',
    resumen: 'Restyling, rebranding o marca nueva, con su manual.',
    titulo: 'Crea o renueva tu marca.',
    texto: 'Primero vemos qué necesita tu marca. Cada cotización es para una sola marca. Si tienes varias marcas, cotizamos cada una por separado.',
    unidad: 'Por proyecto',
    // Paso guiado de /precios (pedido de Jonathan, 10-dic-2026): primero se elige el grupo.
    pregunta: '¿Tu marca ya existe?',
    grupos: [
      {
        titulo: 'Restyling · tu marca ya existe y conserva su nombre',
        opcion: 'Restyling', opcionTexto: 'Tu marca ya existe y conserva su nombre',
        planes: [
          {
            nivel: 'XS', nombre: 'Restyling base', para: 'Tu marca ya existe y conserva su nombre', cop: 8.7e6,
            incluye: ['Ajustamos tu logo', 'Afinamos colores y tipografías', 'Lo aplicamos en 3 piezas', 'Te entregamos una guía rápida de uso'],
            tiempo: '10 días hábiles · 1 propuesta creativa',
            aviso: 'No incluye estrategia ni nombre nuevo.',
          },
          {
            nivel: 'S', nombre: 'Restyling completo', para: 'Tu marca ya existe y conserva su nombre', cop: 15.8e6,
            incluye: ['Revisamos tu marca actual', 'Armamos el sistema de logos', 'Afinamos colores y tipografías', 'Lo aplicamos en 5 piezas', 'Te entregamos el manual de identidad'],
            tiempo: '20 días hábiles · 1 propuesta creativa',
            aviso: 'No incluye nombre nuevo.',
          },
          {
            nivel: 'M', nombre: 'Rebranding', para: 'Tu marca conserva su nombre y cambia lo demás', cop: 25.8e6,
            incluye: ['Replanteamos cómo se posiciona tu marca y a quién le habla', 'Rehacemos toda la identidad visual y la forma de hablar de la marca', 'Lo aplicamos en 10 piezas', 'Te entregamos el manual de marca'],
            tiempo: '30 días hábiles · 2 propuestas creativas',
          },
        ],
      },
      {
        titulo: 'Marca nueva · la creamos desde cero',
        opcion: 'Marca nueva', opcionTexto: 'La creamos desde cero',
        planes: [
          {
            nivel: 'L', nombre: 'Marca nueva', para: 'La creamos desde cero', cop: 30.8e6,
            incluye: ['Definimos la estrategia y a quién le habla tu marca', 'Le creamos el nombre', 'Diseñamos su identidad visual y su forma de hablar', 'La aplicamos en 10 piezas', 'Te entregamos el manual de marca'],
            tiempo: '30 días hábiles · 2 propuestas creativas',
          },
          {
            nivel: 'XL', nombre: 'Marca nueva integral', para: 'La creamos desde cero, con movimiento', cop: 55.8e6,
            incluye: ['Hacemos una estrategia más profunda y estudiamos a tu audiencia', 'Le creamos el nombre', 'Diseñamos su identidad visual y su forma de hablar', 'Le damos movimiento con un sistema de animación y 5 animaciones', 'La aplicamos en 20 piezas', 'Te entregamos el manual de marca en digital'],
            tiempo: '45 días hábiles · 2 propuestas creativas',
          },
          {
            nivel: 'E', nombre: 'Toolkit corporativo', para: 'Para marcas grandes de televisión o de consumo masivo', usd: 40000, desde: true,
            // Toolkit general, sin cantidad de piezas (Jonathan, 10-dic-2026).
            incluye: ['Definimos el estilo visual de la marca o del canal', 'Diseñamos y animamos las piezas que necesitan tus equipos y agencias', 'Te entregamos una guía de uso para tus equipos y agencias', 'Trabajamos con acuerdo de servicio y confidencialidad'],
            tiempo: 'Lo cotizamos según tu proyecto',
          },
        ],
      },
    ],
    extrasTitulo: 'Dónde va a vivir tu marca',
    extrasNota: 'Cada lugar suma un porcentaje del plan que elegiste.',
    paises: PAISES_USO,
    extras: [
      { id: 'redes', nombre: 'Redes sociales', texto: 'Plantillas, foto de perfil y piezas base', incluido: true },
      { id: 'web', nombre: 'Tienda en línea y web', texto: 'Banners, fichas de producto e iconos', pct: 0.2 },
      { id: 'calle', nombre: 'Calle y señalética', texto: 'Vallas, pantallas y la tienda física', pct: 0.16 },
      { id: 'anim', nombre: 'Animación', texto: 'Logo animado y un sistema de movimiento', pct: 0.24, incluidoEn: ['Marca nueva integral'] },
      { id: 'emp', nombre: 'Empaques', texto: 'Diseño de la línea de producto y sus referencias', pct: 0.18, noEn: ['Restyling base'], desdeTxt: 'Desde Restyling completo', sufijo: 'por línea', extra: { pct: 0.04, texto: 'por cada referencia extra' },
        // Armado de originales para imprenta: más trabajo y por referencia (Jonathan, 10-dic).
        // Falta su valor «desde»: mientras tanto se pide en la cotización y no suma al total.
        originales: { nombre: 'Armado de originales para imprenta', texto: 'Troquel, textos legales, tabla nutricional y código de barras según el producto, y revisión con la imprenta. Por referencia', valor: null } },
    ],
    incluyeTodos: ['Cesión de derechos de la identidad al terminar el pago', 'Archivos finales editables', 'Uso de la marca sin límite de canales ni de tiempo. El diseño para cada lugar donde vive la marca se suma aparte'],
    noIncluye: ['Tasas de registro de marca (se pagan a la entidad de cada país)', 'Tipografías comerciales con licencia de pago', 'Fotografía o ilustración de terceros', 'Impresión y producción física'],
  },
  {
    id: 'content',
    nombre: 'B.content',
    servicio: 'Campañas y contenido',
    resumen: 'Packs de 3 a 15 videos para tu pauta, con precio cerrado.',
    titulo: 'Campañas y contenido para tu pauta.',
    texto: 'Packs de 3 a 15 videos con precio cerrado por pack. Incluyen redes en 1 país por 12 meses; otros medios, más países o más tiempo se suman.',
    unidad: 'Por pack',
    grupos: [
      {
        planes: [
          {
            nivel: '3 videos', nombre: 'Esencial', para: 'Una idea creativa para activar tu marca y salir a pautar.', cop: 11.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '3 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + adaptación a 4:5', '2 rondas de ajustes por pieza'],
            tiempo: '10 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
          {
            nivel: '6 videos', nombre: 'Crecimiento', para: 'Una campaña para mover un producto o una temporada.', cop: 18.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '6 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + adaptaciones a 4:5 y 16:9', '2 rondas de ajustes por pieza'],
            tiempo: '15 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
          {
            nivel: '10 videos', nombre: 'Escala', para: 'Una campaña sostenida en varios medios.', cop: 28.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '10 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + adaptaciones a 4:5, 16:9 y 1:1', '2 rondas de ajustes por pieza'],
            tiempo: '20 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
          {
            nivel: '15 videos', nombre: 'Campaña', para: 'Una campaña integral para un lanzamiento o una marca grande.', cop: 42.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '15 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + 4:5, 16:9, 1:1 y cortes de 6 s', '2 rondas de ajustes por pieza'],
            tiempo: '25 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
        ],
      },
    ],
    // Cotizador «Así lo vería el cliente» del plan 2027 (pestaña Precios), con recargos en
    // porcentaje del pack (decisión de Jonathan, 10-dic-2026). Los % por medio son los que el
    // plan le muestra al cliente en cada pack, leídos el 10-dic-2026 y redondeados a entero,
    // así que el total puede diferir del plan en unos ±100 mil pesos por medio.
    cotizador: {
      medios: [
        { id: 'redes', nombre: 'Redes sociales', texto: 'Instagram, Facebook y TikTok, orgánico y pauta', incluido: true },
        { id: 'yt', nombre: 'YouTube y video digital', texto: 'Pauta en YouTube y video programático',
          pct: { Esencial: 0.26, Crecimiento: 0.28, Escala: 0.29, Campaña: 0.29 } },
        { id: 'ooh', nombre: 'OOH digital y punto de venta', texto: 'Pantallas, vallas digitales y puntos de venta, en alta resolución por pantalla y pieza',
          pct: { Crecimiento: 0.47, Escala: 0.46, Campaña: 0.46 }, desde: 'Crecimiento' },
        { id: 'tv', nombre: 'Comercial de TV y cine', texto: 'Master de 20 s con las especificaciones del canal, color y audio broadcast. Escala incluye hasta 2 comerciales y Campaña hasta 4',
          pct: { Escala: 0.86, Campaña: 0.92 }, desde: 'Escala' },
      ],
      mediosNota: 'Cada medio suma un porcentaje del pack: su licencia de uso y las versiones que pide ese medio.',
      paises: PAISES_USO,
      tiempo: [{ id: '12', nombre: '12 meses', pct: 0 }, { id: '24', nombre: '24 meses', pct: 0.3 }],
      // Valor por pack, redondeado a 10 mil (sale del plan 2027; no crece con la licencia).
      locucion: { Esencial: 4.75e6, Crecimiento: 7.09e6, Escala: 10.21e6, Campaña: 14.11e6 },
      enterprise: ENTERPRISE,
    },
    extrasTitulo: 'Adaptaciones extra',
    extrasNota: 'Ronda adicional, entrega urgente y condiciones corporativas (derechos ampliados, SLA y aprobaciones) se cotizan según el alcance.',
    extras: [
      { nombre: '30 adaptaciones', texto: 'A más formatos', cop: 5e6 },
      { nombre: '60 adaptaciones', texto: '2 mercados', cop: 9e6 },
      { nombre: '120 adaptaciones', texto: '4 mercados', cop: 16e6 },
    ],
    licencia: 'Cada pieza se licencia por medio, país y tiempo. Redes sociales en un país por 12 meses va incluido en el pack. Si la pieza va a YouTube, pantallas, TV o más países, su alcance crece, y la licencia y las adaptaciones también. Lo hecho con IA incluye los derechos de producción.',
    noIncluye: ['La inversión en medios: se paga directo a las plataformas', 'Música licenciada, rodaje y talento: se cotizan aparte', 'Locución: los packs no la incluyen', 'Uso fuera de los medios, países o tiempo contratados'],
    nota: '¿Tu marca ya tiene key visual? Partimos de él y te damos un video más.',
  },
]
