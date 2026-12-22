// Marca, menú, pie y secciones de la portada de la web de TINGE. Las demás páginas están en paginas.json.
import VideoVisto from './VideoVisto.jsx'
import BworkMaqueta from './BworkMaqueta.jsx'
import ServiciosApilados from '../orenza/ServiciosApilados.jsx'
import PortadaOvalo from '../orenza/PortadaOvalo.jsx'
import '../orenza/mezcla-tinge.css'
import { CONTACTO } from '../orenza/navegar.js'
import { TERRITORIOS } from '../orenza/capacidades-datos.js'
import { CASOS as CASOS_TG } from '../orenza/casos-datos.js'
import PAGINAS from './paginas.json'

const MOSAICO = [
  ['Warner Channel TV', '/videos/warner-id-preview.jpg', '/tinge/mosaico/warner.mp4', 'warner-channel'],
  ['Bimbo', '/casos/story-vital.jpg', '/tinge/mosaico/story-vital.mp4', 'bimbo'],
  ['Danet Shake', '/tinge/mosaico/danet.jpg', '/tinge/mosaico/danet.mp4', 'danet-shake'],
  ['ESPN Scrum Mundial 2023', '/tinge/mosaico/espn.jpg', '/tinge/mosaico/espn.mp4', 'espn-scrum-mundial-2023'],
  ['F1 Fox Premium, Toolkit', '/tinge/casos/f1-toolkit/hero-16x9.jpg', '/tinge/mosaico/f1.mp4', 'f1-fox-premium-2'],
  ['Artesano, Eleva tus sentidos', '/tinge/mosaico/artesano.jpg', '/tinge/mosaico/artesano.mp4', 'artesano-eleva-tus-sentidos'],
  ['Charms IKIS', '/tinge/mosaico/ikis-arkadia.jpg', '/tinge/mosaico/ikis-arkadia.mp4', 'charms-ikis'],
  ['Pingüinos Marinela', '/tinge/mosaico/pinguinos.jpg', '/tinge/mosaico/pinguinos.mp4', null],
].map(([n, img, video, slug]) => ({ n, img, video, href: slug ? `#/caso-${slug}` : '#/proyectos' }))
const PORTADA = { titulo: ['Transformamos desafíos de negocio', 'en soluciones creativas, inteligentes y eficientes.'], fija: 'Better', palabras: ['Business', 'Creativity', 'Operations', 'Technology', 'Relationships', 'Results'], botones: [['Hablemos', 'demo'], ['Ver proyectos', '#/proyectos', true]] }

const LOGOS_TG = [['skydance', 'Skydance', 'svg'], ['hbomax', 'HBO Max'], ['warner', 'Warner Bros. TV'], ['bimbo', 'Bimbo'], ['oreo', 'Oreo'], ['kiehls', "Kiehl's", 'svg'], ['marvel', 'Marvel'], ['disney', 'Disney', 'svg']]
const MARCAS = {
  cinta: ['Better thinking.', 'Better business.'],
  rotulo: 'Experiencia construida con grandes marcas',
  logos: LOGOS_TG.map(([f, n]) => [f, n]),
  ruta: (f) => `/tinge/logos/${f}.${(LOGOS_TG.find((l) => l[0] === f)[2]) || 'png'}`,
}

const VERBOS_SO = {
  dec: 'Entender el reto y definir dónde vale la pena actuar.',
  cre: 'Dar forma a ideas que conecten la marca con sus objetivos.',
  opt: 'Conectar equipos y procesos para trabajar con menos fricción.',
  aut: 'Aplicar tecnología e IA para liberar tiempo y ampliar capacidades.',
}
const PARTIDAS = [
  { color: '#C0E2FF', eyebrow: 'Lo que hacemos', titulo: 'Repensamos cómo funcionan los negocios.', lista: TERRITORIOS.map((t) => [t.k, t.n, VERBOS_SO[t.id] || t.d]),
    media: <VideoVisto src="/tinge/home/lo-que-hacemos.mp4" poster="/tinge/home/lo-que-hacemos-poster.jpg" /> },
  { mediaPrimero: true, color: '#E6ECD6', distintivo: { id: 'work', ac: '#b8f035' }, titulo: 'Tu equipo y el nuestro. Un mismo rumbo.',
    texto: 'B-work conecta decisiones, responsables y entregas. Tu equipo y el nuestro pueden revisar, aprobar y avanzar con claridad en cada etapa.',
    boton: 'Hablemos', media: <div className="so-bwork"><BworkMaqueta /></div> },
]

const MEDIA_CASO = {
  'warner-channel': ['/videos/warner-id-preview.jpg', '/tinge/mosaico/warner.mp4'],
  'bimbo': ['/casos/video-1.jpg', '/casos/video-1.mp4'],
  'charms-ikis': ['/tinge/mosaico/ikis-fontanar.jpg', '/tinge/mosaico/ikis-fontanar.mp4'],
  'soluu': ['/tinge/casos-web/soluu-casco.jpg'],
  'danet-shake': ['/tinge/mosaico/danet.jpg', '/tinge/mosaico/danet.mp4'],
  'espn-scrum-mundial-2023': ['/media/wf-a28046a279cb.png'],
  'invasion-marvel': ['/media/wf-ca70cd7f0a58.png'],
  'warner-tv-brand-hub': ['/tinge/casos-web/wbtv-hub-caso.jpg', '/tinge/casos-web/wbtv-hub-caso.mp4'],
  'performance-lab': ['/tinge/casos-web/performance-lab-backing.jpg'],
  'good-taste': ['/tinge/casos-web/goodtaste-letrero.jpg'],
  'match-agency': ['/tinge/casos-web/match-influencers.jpg'],
  'bnutrition': ['/tinge/casos-web/bnutrition-cover.jpg'],
}
const ETIQUETA_SO = {
  'warner-channel': 'Identidad y sistema de marca', 'bimbo': 'Creatividad con IA', 'charms-ikis': 'Sistema creativo',
  'soluu': 'Estrategia e identidad', 'danet-shake': 'Concepto y campaña', 'espn-scrum-mundial-2023': 'Dirección de arte y animación',
  'invasion-marvel': 'Sistema gráfico en movimiento', 'warner-tv-brand-hub': 'Recursos de marca', 'performance-lab': 'Identidad y herramientas',
  'good-taste': 'Estrategia, identidad y empaque', 'match-agency': 'Identidad de marca', 'bnutrition': 'Experiencia digital',
}
const CASOS_SO = {
  ey: 'Proyectos', titulo: 'Better in practice.', boton: ['Ver todos los proyectos', '#/proyectos'], texto: 'Desafíos reales. Decisiones con criterio. Soluciones en marcha.',
  lista: Object.entries(MEDIA_CASO).map(([slug, [img, video]]) => { const c = CASOS_TG.find((x) => x.slug === slug); return [c.cliente, ETIQUETA_SO[slug] || c.categoria, (c.servicios || []).slice(0, 4), img, video ? video : null, `#/caso-${slug}`] }),
}

const PERFORMANCE = {
  ey: 'Del criterio a la ejecución', titulo: 'Creatividad que trabaja para el negocio.',
  texto: 'Conectamos el objetivo, la idea y la ejecución para que cada campaña tenga una dirección clara y una marca consistente.',
  btn: 'Ver proyectos', href: '#/proyectos',
  videos: [['/tinge/bcontent/pinguinos-hero.mp4', '/tinge/bcontent/pinguinos-hero.jpg'], ['/tinge/mosaico/ikis-mundo.mp4', '/tinge/bcontent/ikis-mundo.jpg'], ['/tinge/mosaico/story-vital.mp4', '/casos/story-vital.jpg'], ['/tinge/mosaico/ikis-fooh.mp4', '/casos/ikis-fooh-arkadia.jpg'], ['/tinge/bcontent/pinguinos-tirilla.mp4', '/tinge/bcontent/pinguinos-tirilla.jpg']],
  tres: [['01 · Decidir', 'Un objetivo claro y un criterio compartido'], ['02 · Construir', 'Ideas, contenido y sistemas que respondan al reto: video, motion, 3D e IA'], ['03 · Activar', 'Una marca consistente en cada punto de contacto']],
}

const COMPARAR = {
  ey: 'TINGE frente a las alternativas', titulo: '¿Creatividad o negocio? Los dos.',
  texto: 'Lo que cada opción resuelve cuando una marca necesita crecer.',
  criterios: ['Estrategia', 'Creatividad', 'Tecnología e IA', 'Operación', 'Capacidad flexible'],
  filas: [
    ['TINGE', 'Estrategia, creatividad, tecnología y operación en un solo equipo, con cada proyecto en B-work.', [1, 1, 1, 1, 1], true],
    ['Agencia tradicional', 'Buena creatividad, pero el negocio y la operación quedan del lado del cliente.', [0.5, 1, 0, 0, 0], false, 'Agencia'],
    ['Equipo interno', 'Conoce la marca a fondo, pero su capacidad es fija: crecer es contratar.', [0.5, 0.5, 0, 1, 0], false, 'Equipo interno'],
    ['Freelancers', 'Rápidos para piezas sueltas, sin estrategia ni proceso detrás.', [0, 0.5, 0, 0, 1], false, 'Freelance'],
    ['Herramientas de IA', 'Producen rápido, pero sin criterio de marca ni dirección.', [0, 0, 1, 0, 1], false, 'IA'],
  ],
}

const RUTA_SVC = {
  'Grandes empresas': '#/grandes-empresas', 'Empresas en crecimiento': '#/empresas-en-crecimiento', 'Equipos de marketing': '#/equipos-de-marketing',
  'Equipos de marca': '#/equipos-de-marca', 'Consumo masivo': '#/consumo-masivo', 'Entretenimiento y medios': '#/entretenimiento-y-medios',
  'Nosotros': '#/nosotros', 'Cómo usamos la IA': '#/ia', 'B-work': '#/como-trabajamos', 'Cómo trabajamos': '#/como-trabajamos',
  'Proyectos': '#/proyectos',
}
const it = (nombre, desc, id, ic) => { RUTA_SVC[nombre] = `#/${Object.keys(PAGINAS).find((s) => PAGINAS[s].titulo === nombre) || ''}`; return [nombre, <><span className="so-bcode">B.{id}</span> · {desc}</>, ic] }
const GRUPOS_SO = [
  { tag: 'Estrategia y marca', c: 'lima', items: [
    it('Estrategia de marca', 'Qué decir y a quién, antes de producir', 'strategy', 'idea'),
    it('Branding e identidad', 'Logo, colores, tono y manual de marca', 'brand', 'marca'),
    it('Hub de marca', 'Tu sistema de marca, en un solo lugar', 'hub', 'formas'),
    it('Empaques e impresos', 'Empaques, impresos y material POP', 'brand', 'caja'),
    it('Presentaciones comerciales', 'Decks que venden tu marca o tu propuesta', 'brand', 'pres'),
  ] },
  { tag: 'Producción especializada', c: 'verde', items: [
    it('Campañas y lanzamientos', 'La idea, las piezas y el contenido para cada canal', 'launch', 'megafono'),
    it('Video, motion e IA', 'Video, animación, 3D e IA para todo formato', 'content', 'play'),
    it('Activaciones y experiencias en vivo', 'Eventos, punto de venta e instalaciones', 'experience', 'micro'),
    it('Equipo creativo dedicado', 'Diseño y contenido cada mes, sin contratar', 'studio', 'ficha'),
  ] },
  { tag: 'Tecnología y operación', c: 'azul', items: [
    it('Webs, apps y software', 'Sitios, apps y herramientas hechas para tu negocio', 'digital', 'movil'),
    it('Automatización, IA y procesos', 'Ordenamos cómo trabaja tu equipo y automatizamos lo repetitivo', 'automate', 'auto'),
  ] },
]
const MENU_SO = [
  { n: 'Servicios', tipo: 'columnas', cols: GRUPOS_SO.map((g) => [g]) },
  { n: 'Soluciones', tipo: 'columnas', cols: [
    [{ tag: 'Por tamaño', c: 'lima', items: [['Grandes empresas', 'Estructura creativa y operativa para organizaciones complejas'], ['Empresas en crecimiento', 'Capacidad creativa que crece con tu negocio']] }],
    [{ tag: 'Por equipo', c: 'verde', items: [['Equipos de marketing', 'Campañas, contenido y lanzamientos con un solo equipo'], ['Equipos de marca', 'Más capacidad, criterio y sistemas para tu marca']] }],
    [{ tag: 'Por industria', c: 'azul', items: [['Consumo masivo', 'Bimbo, Artesano, Danet, Marinela'], ['Entretenimiento y medios', 'Warner, ESPN, Fox, Marvel']] }],
  ] },
  { n: 'Cómo trabajamos' },
  { n: 'Proyectos' },
  { n: 'Por qué TINGE', tipo: 'fotos', items: [
    ['Nosotros', 'Quiénes somos', '/tinge/casos-web/wbtv-bento-sin.jpg'],
    ['Cómo usamos la IA', 'Producción con IA y curaduría humana', '/casos/bimbo-cover.jpg'],
    ['B-work', 'La plataforma donde vive cada proyecto', '/tinge/casos-web/wbtv-hub-home.jpg'],
  ] },
]

const CIFRAS_SO = {
  titulo: 'Mejoras concretas. Caso por caso.', texto: 'Tiempo, capacidad y desempeño: qué cambió en cada proyecto.',
  resultados: [
    { pre: '–', n: '50', suf: '%', label: 'Menos tiempo de producción, con IA y curaduría humana', cliente: 'Bimbo', href: '#/caso-bimbo' },
    { pre: '+', n: '22', suf: ' pp', label: 'Puntos más de participación en valor, con una campaña en 3 mercados', cliente: 'Artesano', href: '#/caso-artesano-eleva-tus-sentidos' },
    { pre: '–', n: '80', suf: '%', label: 'Menos tiempo buscando recursos de marca, con su hub digital', cliente: 'Warner Channel', href: '#/caso-warner-channel' },
    { pre: '', n: '3', suf: '×', label: 'La capacidad de producción, con un sistema visual', cliente: 'Charms IKIS', href: '#/caso-charms-ikis' },
  ],
}

const PIE_SO = [
  ...GRUPOS_SO.map((g) => [[g.tag], ...g.items.map((x) => x[0])]),
  [['Soluciones'], 'Grandes empresas', 'Empresas en crecimiento', 'Equipos de marketing', 'Equipos de marca', 'Consumo masivo', 'Entretenimiento y medios'],
  [['Explora'], 'Nosotros', 'Proyectos', 'Cómo trabajamos'],
]

export const MARCA = {
  nombre: 'TINGE', logo: '/tinge/logo-blanco.svg', icono: '/tinge/isotipo.svg', raiz: '#/', demo: 'Hablemos', derechos: '© 2026 TINGE. Better Business.',
  enlace: (t) => RUTA_SVC[t] || '#/',
  menu: MENU_SO, pie: PIE_SO, portada: PORTADA, mosaico: MOSAICO, marcas: MARCAS, partidas: PARTIDAS, casos: CASOS_SO,
  performance: PERFORMANCE, cifras: CIFRAS_SO, comparar: COMPARAR,
  servicios: <ServiciosApilados />, trasPerformance: <div className="so-ovalo"><PortadaOvalo corta /></div>,
  cierre: { ey: '¿Qué podemos construir mejor?', titulo: ['Pensamos contigo.', 'Construimos contigo.'], texto: 'Cuéntanos qué necesitas resolver. Te decimos qué podría funcionar mejor y cómo lo construiríamos.', btn: 'Hablemos' },
  pieMarca: { palabras: ['Technology', 'Business', 'Creativity', 'Operations'], chico: 'Estrategia. Creatividad. Tecnología. Operación.', correo: CONTACTO.correo,
    redes: [['Instagram', CONTACTO.instagram], ['LinkedIn', CONTACTO.linkedin], ['WhatsApp', CONTACTO.whatsapp]] },
}
