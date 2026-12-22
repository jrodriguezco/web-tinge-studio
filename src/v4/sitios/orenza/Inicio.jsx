import { abrirCookies } from '../../consentimiento.js'
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../lab/scroll.js'
import { registrar } from '../../lab/registro.js'
import Liquido, { ORENZA } from './Liquido.jsx'
import { useAparece, EXPO } from './useAparece.js'
import './orenza.css'
import './mezcla-tinge.css'
import { BotonMezcla, TableroMezcla, FondoMezcla, MenuMezcla } from './Mezcla.jsx'
import { Desenfoque } from '../bungee/Inicio.jsx'
import { Suscripcion } from '../tinge/Contacto.jsx'
import { DESTINOS, MENU, SECCION_MENU, CONTACTO, ir, enlace, anclaPendiente } from './navegar.js'
import PortadaOvalo from './PortadaOvalo.jsx'
import ServiciosApilados from './ServiciosApilados.jsx'

// Tema 'tinge' = la base de orenza mezclada con TINGE: colores de marca, botones de las otras referencias, fondos de TINGE
export const Mezcla = createContext(null)
// Textos: en la mezcla salen con el tono de TINGE (Plan GENERAL TINGE 2027 › Comunicación «Cómo hablamos»);
// en orenza siguen los de la referencia. tx(texto TINGE, texto orenza).
const useTx = () => { const mz = useContext(Mezcla); return (es, en) => (mz ? es : en) }

// orenza.framer.website (plantilla de Framer). Lo que la define:
//  · Oscura y sobria: grises casi negros (#09090A, #111113, #1A1B1E), letra Geist y Geist Mono.
//  · Portada con un shader líquido en blanco y negro (componente Shader de Framer, rehecho en Liquido.jsx).
//  · Títulos que entran palabra por palabra saliendo de un desenfoque; todo con la misma curva expo out.
//  · Cinta de servicios que avanza con el scroll, lista de servicios con panel que cambia al pasar el cursor,
//    pasos del proceso apilados (sticky), tarjetas claras que contrastan, palabra gigante en el pie.
const R = '/ref/orenza'

export const Etiqueta = ({ children, claro }) => <p data-or="etiqueta" className={`or-tag ${claro ? 'or-tag--claro' : ''}`}><span className="or-punto" />{children}</p>

export function Boton({ children, tipo = 'claro', href, ruta, ancla }) {
  const mz = useContext(Mezcla)
  if (mz && ruta) { const l = enlace(ruta, ancla); return <BotonMezcla variante={mz.boton} tipo={tipo} href={l.href} onClick={l.onClick}>{children}</BotonMezcla> }
  if (mz) return <BotonMezcla variante={mz.boton} tipo={tipo} href={href}>{children}</BotonMezcla>
  return <a className={`or-btn or-btn--${tipo}`} href={href || '#/orenza'}><span className="or-btn__punto" />{children}</a>
}

function Logo() {
  if (useContext(Mezcla)) return <a className="or-logo" href="#/tinge-final"><img src="/tinge/logo-blanco.svg" alt="TINGE" style={{ height: 20 }} /></a>
  return <a className="or-logo" href="#/orenza"><svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3.4" /></svg>ORENZA</a>
}

// Qué botón del menú va encendido (14-dic, v2). En Proyectos y en cada caso, «Proyectos». En la página principal,
// la sección que cruza el 45 % de la pantalla: arriba del todo (portada) y desde el contacto, ninguno.
// Al hacer clic se fija el elegido mientras la página baja, para que la píldora no pase por las secciones de en medio.
function useMenuActivo() {
  const ruta = () => location.hash.replace('#/', '')
  const calcular = () => {
    const r = ruta()
    if (/^tinge-caso/.test(r)) return MENU.indexOf('Proyectos')
    if (r !== 'tinge-final' && r !== 'orenza-tinge') return -1
    const y = innerHeight * 0.45
    const fin = document.getElementById('contacto')
    if (fin && fin.getBoundingClientRect().top <= y) return -1
    let act = -1
    MENU.forEach((t, i) => { const el = document.getElementById(SECCION_MENU[t]); if (el && el.getBoundingClientRect().top <= y) act = i })
    return act
  }
  const [activa, setActiva] = useState(-1), fijo = useRef(0)
  useEffect(() => {
    let raf = 0
    const ver = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (Date.now() > fijo.current) setActiva(calcular()) }) }
    ver(); const t = setTimeout(ver, 900)   // tras montar la página (y tras bajar a un ancla pendiente)
    addEventListener('scroll', ver, { passive: true }); addEventListener('hashchange', ver); addEventListener('resize', ver)
    return () => { cancelAnimationFrame(raf); clearTimeout(t); removeEventListener('scroll', ver); removeEventListener('hashchange', ver); removeEventListener('resize', ver) }
  }, [])
  const elegir = (i) => { fijo.current = Date.now() + 1600; setActiva(i); setTimeout(() => setActiva(calcular()), 1700) }
  return [activa, elegir]
}

function Nav() {
  const [activa, setActiva] = useState(0)
  const [menuActivo, elegirMenu] = useMenuActivo()
  return (
    <header className="or-nav">
      <Logo />
      {useContext(Mezcla) ? <MenuMezcla modo={useContext(Mezcla).menu} items={MENU} activa={menuActivo} hrefs={MENU.map((t) => enlace(...DESTINOS[t]).href)} onElegir={(t, i) => { elegirMenu(i); ir(...DESTINOS[t]) }} /> : <nav className="or-nav__tabs">
        {['Home', 'About', 'Services', 'Work', 'Insights', 'Contact'].map((t, i) => <a key={t} href="#/orenza" className={i === activa ? 'is-activa' : ''} onClick={(e) => { e.preventDefault(); setActiva(i) }}>{t}</a>)}
      </nav>}
      <div className="or-nav__der"><Boton ruta="contacto">{useContext(Mezcla) ? 'Hablemos' : 'Start a project'}</Boton></div>
    </header>
  )
}

// «BETTER ___.»: la segunda palabra cambia sola entre los pilares de Better Business.
// Todas las palabras viven apiladas en la misma celda; la que sale sube y se desenfoca, la que entra
// sube desde abajo sin desenfoque (misma curva expo de la página) y el ancho se ajusta para que el punto la siga.
const BETTER = ['BUSINESS', 'CREATIVITY', 'OPERATIONS', 'TECHNOLOGY', 'RELATIONSHIPS', 'RESULTS']
const BETTER_PIE = ['Business', 'Creativity', 'Operations', 'Technology', 'Relationships', 'Results']   // el mismo juego en el lema del pie
export function PalabraRota({ palabras }) {
  const caja = useRef()
  useLayoutEffect(() => {
    const els = [...caja.current.children]
    gsap.set(els.slice(1), { autoAlpha: 0 })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0, vivo = true
    const medir = () => gsap.set(caja.current, { width: els[i].offsetWidth })
    document.fonts.ready.then(() => vivo && medir())
    const pasar = () => {
      const a = els[i]; i = (i + 1) % els.length; const b = els[i]
      const tl = gsap.timeline()
      tl.to(a, { yPercent: -35, autoAlpha: 0, filter: 'blur(12px)', duration: 0.6, ease: 'power2.in' }, 0)
      tl.to(caja.current, { width: b.offsetWidth, duration: 0.9, ease: EXPO }, 0.35)
      tl.fromTo(b, { yPercent: 45, autoAlpha: 0, filter: 'blur(12px)' }, { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1, ease: EXPO }, 0.4)
    }
    const t = setInterval(() => { if (!document.hidden && caja.current.getBoundingClientRect().bottom > 0) pasar() }, 3200)
    addEventListener('resize', medir)
    return () => { vivo = false; clearInterval(t); removeEventListener('resize', medir) }
  }, [])
  return <span ref={caja} className="or-palabra or-linea2 mz-rota">{palabras.map((w) => <span key={w}>{w}</span>)}</span>
}

function Portada() {
  const ref = useRef(), mz = useContext(Mezcla), tx = useTx()
  useAparece(ref, 'orenza-portada', 'orenza · Portada', 'Fondo: shader líquido (turbulencia de senos, paleta de 5 grises, grano). El texto entra con la curva expo y se va al bajar.')
  return (
    <section ref={ref} className="or-hero">
      <div className="or-hero__card">
        <div className="or-hero__fondo">{mz ? <FondoMezcla fondo={mz.fondo} /> : <Liquido ajustes={ORENZA} />}</div>
        <div className="or-hero__top"><Etiqueta>{tx('Transformación empresarial', 'Independent lorem studio')}</Etiqueta><p data-or="etiqueta" className="or-mono or-gris2">{tx('Estrategia · Creatividad · Tecnología', 'EST. 2018 — LOREM Q1 2027')}</p></div>
        <div className="or-hero__main">
          {mz
            ? <h1 key="tinge" data-or="palabras" data-lab="Titular" className="or-hero__h1 or-hero__h1--klein">BETTER<br /><PalabraRota palabras={BETTER} /><span className="mz-punto-azul">.</span></h1>
            : <h1 data-or="palabras" data-lab="Titular" className="or-hero__h1">LOREM IPSUM.<br /><span className="or-linea2">DOLOR SIT.</span></h1>}
          <div className="or-hero__bottom">
            <p data-or="sube" className="or-hero__txt">{tx('Una mejor manera de hacer negocios.', 'We partner with lorem brands to create distinctive identities, meaningful digital experiences, and work built to make an impact.')}</p>
            <div data-or="sube" className="or-hero__ctas"><Boton ruta="tinge-casos">{tx('Ver proyectos', 'View our work')}</Boton><Boton tipo="linea" ruta="tinge-final" ancla="contacto">{tx('Cuéntanos qué resolver', 'Start a project')}</Boton></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Cinta() {
  const ref = useRef(), ul = useRef()
  useLayoutEffect(() => {
    // orenza: la cinta no corre sola; avanza con el scroll (≈ 0,08 px por cada px bajado) y se repite sin corte.
    // TINGE (14-dic): corre sola, despacio (45 px/s) para que se lea, y el scroll la empuja un poco más.
    const ancho = ul.current.scrollWidth / 3
    if (!mz) {
      const st = ScrollTrigger.create({ trigger: ref.current, start: 'top bottom', end: 'max', onUpdate: (s) => gsap.set(ul.current, { x: -((s.scroll() * 0.08) % (ancho * 1.5)) - 270 }) })
      const quitar = registrar('orenza-cinta', { titulo: 'orenza · Cinta', el: ref.current, animaciones: [] })
      return () => { st.kill(); quitar() }
    }
    let x = 0, yAntes = scrollY
    const mover = (t, dt) => {
      const empuje = Math.min(40, Math.abs(scrollY - yAntes) * 0.25); yAntes = scrollY
      x = (x + 45 * dt / 1000 + empuje) % ancho
      gsap.set(ul.current, { x: -x })
    }
    gsap.ticker.add(mover)
    return () => gsap.ticker.remove(mover)
  }, [])
  const mz = useContext(Mezcla)
  const items = mz ? ['BETTER THINKING. BETTER BUSINESS.', 'BETTER THINKING. BETTER BUSINESS.', 'BETTER THINKING. BETTER BUSINESS.'] : ['LOREM STRATEGY', 'VISUAL IPSUM', 'DIGITAL DOLOR', 'CREATIVE AMET', 'CAMPAIGNS & SIT']
  return (
    <section ref={ref} className="or-cinta">
      <ul ref={ul}>{[...items, ...items, ...items].map((t, i) => mz
        // TINGE: Klein; la primera frase llena en crema y «BETTER BUSINESS.» en contorno; el separador es el punto azul de TINGE
        ? <li key={i} className="mz-cinta__item"><span className="mz-cinta__a">{t.split(/(?<=\.) /)[0]}</span>{t.split(/(?<=\.) /)[1] && <span className="mz-cinta__b">{t.split(/(?<=\.) /)[1]}</span>}<i className="mz-cinta__punto" /></li>
        : <li key={i}><span className="or-estrella">✳</span>{t}</li>)}</ul>
    </section>
  )
}

// Intro «centrada con logos» (de bungee): frase centrada que entra palabra por palabra (aquí con el desenfoque
// de orenza) y una cinta de logos que corre sola a 20 px/s con los bordes desvanecidos.
function IntroCentrada() {
  const ref = useRef(), ul = useRef()
  useAparece(ref, 'orenza-intro', 'orenza · Intro centrada', 'Frase palabra por palabra con desenfoque; la cinta de logos corre sola a 20 px/s, como en bungee.')
  useLayoutEffect(() => {
    const total = ul.current.scrollWidth / 2
    const t = gsap.to(ul.current, { x: -total, duration: total / 20, ease: 'none', repeat: -1 })
    return () => t.kill()
  }, [])
  // Logos de clientes: Warner sale del último cuadro de la animación que hicimos; HBO Max y Bimbo de los archivos
  // de TINGE; Skydance, Oreo (solo las letras), Kiehl's, Marvel y Disney de Wikimedia Commons (14-dic).
  const logos = [['skydance', 'Skydance', 'svg'], ['hbomax', 'HBO Max'], ['warner', 'Warner Bros. TV'], ['bimbo', 'Bimbo'], ['oreo', 'Oreo'], ['kiehls', "Kiehl's", 'svg'], ['marvel', 'Marvel'], ['disney', 'Disney', 'svg']]
  return (
    <section ref={ref} id="nosotros" className="or-intro2">
      <h2 data-or="palabras" data-lab="Frase" className="or-intro2__txt">Transformamos desafíos de negocio en soluciones creativas, inteligentes y eficientes.</h2>
      <div data-or="sube" data-lab="Logos" className="or-intro2__cinta"><ul ref={ul}>{Array.from({ length: 6 }, () => logos).flat().map(([f, n, ext = 'png'], i) => <li key={i}><img className={`or-logo--${f}`} src={`/tinge/logos/${f}.${ext}`} alt={n} /></li>)}</ul></div>
    </section>
  )
}

function Intro() {
  const mz = useContext(Mezcla)
  return mz?.intro === 'centrada' ? <IntroCentrada /> : <IntroOrenza />
}

function IntroOrenza() {
  const ref = useRef(), tx = useTx()
  useAparece(ref, 'orenza-intro', 'orenza · Intro')
  return (
    <section ref={ref} className="or-sec or-intro">
      <Etiqueta>{tx('Quiénes somos', 'The lorem')}</Etiqueta>
      <div className="or-intro__main">
        {tx(<h2 data-or="palabras" data-lab="Frase" className="or-h84">Repensamos cómo<br />funcionan los negocios.</h2>, <h2 data-or="palabras" data-lab="Frase" className="or-h84">We turn ambitious lorem into<br />memorable ipsum.</h2>)}
        <div className="or-intro__bottom">
          <p data-or="sube" className="or-p22">{tx('Ayudamos a las empresas a comunicar mejor, optimizar sus operaciones e incorporar tecnología que realmente resuelva sus necesidades. No solo asesoramos: diseñamos, desarrollamos e implementamos las soluciones.', 'ORENZA is an independent lorem studio focused on branding, digital experiences, and creative development. We combine strategy, design, and technology to help brands move forward with clarity and confidence.')}</p>
          <a data-or="sube" className="or-enlace" href="#/orenza">{tx('Conoce TINGE', 'More about lorem')} <span className="or-punto" /></a>
        </div>
      </div>
    </section>
  )
}

function Cabecera({ tag, titulo, texto, claro }) {
  return (
    <div className="or-cab">
      <div><Etiqueta claro={claro}>{tag}</Etiqueta><h2 data-or="palabras" data-lab="Título" className="or-h68" dangerouslySetInnerHTML={{ __html: titulo }} /></div>
      {texto && <p data-or="sube" className="or-cab__txt">{texto}</p>}
    </div>
  )
}

// Casos reales de la web de TINGE (web-tinge-studio/src/data/projectCases.js): cliente, categoría, año y portada.
const W = ''
const CASOS = {
  warner: { img: `${W}/videos/wbtv-rebrand-bento.jpg`, video: `${W}/videos/wbtv-rebrand-bento.mp4`, n: 'Warner Channel TV', t: 'REBRANDING + BRAND HUB · 2025', d: 'Rebranding + hub digital para toda Latinoamérica.' },
  ikis: { img: `${W}/casos/ikis-cover.jpg`, n: 'Charms IKIS', t: 'SISTEMA DE PRODUCCIÓN · 2026', d: 'Sistema de producción + FOOH.' },
  bimbo: { img: `${W}/casos/bimbo-cover.jpg`, n: 'Bimbo', t: 'PRODUCCIÓN IA + CURADURÍA · 2025', d: 'Consumo masivo: contenido para decenas de submarcas.' },
  artesano: { img: `${W}/media/wf-f79d789f5793.png`, n: 'Artesano', t: 'ADVERTISING · 2024', d: 'Campaña + sistema de producción.' },
  marvel: { img: `${W}/media/wf-ca70cd7f0a58.png`, n: 'Invasión Marvel', t: 'ANIMATION · 2020', d: 'Sistema gráfico + animación.' },
  espn: { img: `${W}/media/wf-d05f98e28af4.png`, n: 'ESPN Scrum Mundial', t: 'ANIMATION · 2023', d: 'Dirección de arte + animación.' },
}
const LISTA_TRABAJOS = { dos: ['warner', 'ikis', 'bimbo', 'artesano', 'marvel', 'espn'], tres: ['warner', 'ikis', 'bimbo', 'artesano', 'marvel', 'espn'], mixta: ['warner', 'ikis', 'bimbo', 'artesano', 'marvel'] }

// Mosaico con video (referencia COSKA), pensado para que ningún video se corte:
// filas de la misma altura donde el ancho de cada tarjeta sale de la forma de su video (flex-grow = ancho/alto),
// así cada video se ve completo en su formato original. Cada fila: un horizontal y dos verticales, alternando.
// Videos elegidos tras revisarlos cuadro a cuadro (se descartaron los de 1-2 s y el Fontanar, que repite Arkadia).
const MOSAICO = [
  [
    { v: `${W}/videos/warner-id-preview`, r: 16 / 9, n: 'Warner Channel TV', t: 'ID de marca · 2025', s: 'warner-channel' },
    { v: `${W}/casos/story-vital`, r: 9 / 16, n: 'Bimbo · Vital', t: 'Producción IA · 2025', s: 'bimbo' },
    { v: `${W}/casos/ikis-fooh-arkadia`, r: 9 / 16, n: 'Charms IKIS', t: 'FOOH · 2026', s: 'charms-ikis' },
  ],
  [
    { v: `${W}/casos/ikis-punto-venta`, r: 9 / 16, n: 'Charms IKIS', t: 'Punto de venta · 2026', s: 'charms-ikis' },
    { v: `${W}/casos/ikis-hero`, r: 9 / 16, n: 'Charms IKIS', t: 'Video hero · 2026', s: 'charms-ikis' },
    { v: `${W}/videos/wbtv-rebrand-bento`, r: 1280 / 756, n: 'Warner Channel TV', t: 'Rebranding + Brand Hub · 2025', s: 'warner-channel' },
  ],
]
function Mosaico() {
  const ref = useRef()
  useLayoutEffect(() => {
    const vids = [...ref.current.querySelectorAll('video')]
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: 0.15 })
    vids.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [])
  let n = 0
  return (
    <div ref={ref} className="or-mosaico">
      {MOSAICO.map((fila, f) => (
        <div key={f} className="or-mosaico__fila">
          {fila.map((c) => { n++; return (
            <a key={c.v} data-or="tarjeta" data-lab={c.n} className="or-mosaico__item" style={{ flex: `${c.r} 1 0`, aspectRatio: c.r }} href={`#/tinge-caso/${c.s}`}>
              <video src={`${c.v}.mp4`} poster={`${c.v}.jpg`} muted loop playsInline preload="metadata" />
              <span className="or-obra__num or-mono">{String(n).padStart(2, '0')}</span>
              <span className="or-mosaico__pill"><b>{c.n}</b><em>{c.t}</em></span>
            </a>
          ) })}
        </div>
      ))}
    </div>
  )
}

function Trabajo() {
  const mz = useContext(Mezcla)
  return <TrabajoBase key={mz?.trabajos || 'orenza'} mz={mz} />
}

function TrabajoBase({ mz }) {
  const ref = useRef(), cursor = useRef()
  useAparece(ref, 'orenza-trabajo', 'orenza · Trabajo', 'Tarjetas: suben 60 px. Al pasar el cursor por una imagen aparece un círculo «View» que la sigue.')
  const T = [['o00.jpg', 'NOVA', 'BRAND IDENTITY · DIGITAL EXPERIENCE', 'Building a bold lorem for a new generation of ipsum.'], ['o01.jpg', 'VELA', 'ART DIRECTION · E-COMMERCE', 'A refined digital experience designed around modern lorem.'], ['o02.jpg', 'ARCEN', 'BRAND STRATEGY · WEB DESIGN', 'Turning a complex lorem platform into a clear ipsum experience.'], ['o03.jpg', 'LUMA', 'CREATIVE DIRECTION · DIGITAL', 'A new visual language for a culture-driven lifestyle lorem.']]
  // Círculo «View» que sigue al cursor con retardo (quickTo = un tween que se reapunta en cada movimiento)
  const seguir = useRef()
  useLayoutEffect(() => {
    const x = gsap.quickTo(cursor.current, 'x', { duration: 0.5, ease: 'power3.out' }), y = gsap.quickTo(cursor.current, 'y', { duration: 0.5, ease: 'power3.out' })
    seguir.current = (e) => { x(e.clientX); y(e.clientY) }
  }, [])
  const entrar = (e) => { gsap.set(cursor.current, { x: e.clientX, y: e.clientY }); gsap.to(cursor.current, { scale: 1, opacity: 1, duration: 0.4, ease: EXPO }) }
  const salir = () => gsap.to(cursor.current, { scale: 0, opacity: 0, duration: 0.3, ease: EXPO })
  return (
    <section ref={ref} id="proyectos" className="or-sec or-trabajo">
      {mz ? <Cabecera tag="Proyectos" titulo="Better in practice." texto="Casos reales: el problema, el criterio y la solución, no solo la pieza terminada." /> : <Cabecera tag="Selected lorem" titulo="Selected lorem" texto="A selection of projects where strategy, creativity, and technology come together." />}
      {mz?.trabajos === 'mosaico' ? <Mosaico /> : mz ? (
        <div className={`or-trabajos or-trabajos--${mz.trabajos}`}>
          {LISTA_TRABAJOS[mz.trabajos].map((k, i) => { const c = CASOS[k]; return (
            <a key={k} data-or="tarjeta" data-lab={c.n} className={`or-obra ${mz.trabajos === 'mixta' && i < 2 ? 'or-obra--grande' : ''}`} href="#/orenza-tinge">
              <div className="or-obra__media" onMouseEnter={(e) => { entrar(e); e.currentTarget.querySelector('video')?.play() }} onMouseLeave={(e) => { salir(); e.currentTarget.querySelector('video')?.pause() }} onMouseMove={(e) => seguir.current(e)}>
                <img src={c.img} alt="" />{c.video && <video src={c.video} muted loop playsInline preload="none" />}<span className="or-obra__num or-mono">0{i + 1}</span>
              </div>
              <div className="or-obra__top"><h3>{c.n}</h3><span className="or-mono or-gris1">{c.t}</span></div>
              <p className="or-gris2">{c.d}</p>
              <span className="or-enlace or-enlace--chico">Ver caso <span className="or-punto" /></span>
            </a>
          ) })}
        </div>
      ) : <div className="or-trabajos">
        {T.map(([f, n, tags, d], i) => (
          <a key={n} data-or="tarjeta" data-lab={n} className="or-obra" href="#/orenza">
            <div className="or-obra__media" onMouseEnter={entrar} onMouseLeave={salir} onMouseMove={(e) => seguir.current(e)}><img src={`${R}/${f}`} alt="" /><span className="or-obra__num or-mono">0{i + 1}</span></div>
            <div className="or-obra__top"><h3>{n}</h3><span className="or-mono or-gris1">{tags}</span></div>
            <p className="or-gris2">{d}</p>
            <span className="or-enlace or-enlace--chico">View case study <span className="or-punto" /></span>
          </a>
        ))}
      </div>}
      <div data-or="sube" className="or-centro"><Boton ruta={mz ? 'tinge-casos' : undefined}>{mz ? 'Ver todos los proyectos' : 'View all lorem'}</Boton></div>
      <span ref={cursor} className="or-ver">View</span>
    </section>
  )
}

function Servicios() {
  const ref = useRef()
  const [activo, setActivo] = useState(0)
  useAparece(ref, 'orenza-servicios', 'orenza · Servicios', 'Al pasar el cursor por un servicio: la fila se pone blanca y se corre a la derecha, y el panel cambia de imagen y texto.')
  const S = [['LOREM STRATEGY', 'o04.jpg', 'Positioning, research, messaging, creative direction, and brand strategy that give your business a clear point of view.', 'POSITIONING · RESEARCH · MESSAGING'], ['VISUAL IPSUM', 'o05.jpg', 'Identity systems, logos, typography and art direction built to be recognised.', 'LOGO · TYPE · SYSTEMS'], ['DIGITAL DOLOR', 'o06.jpg', 'Websites and digital experiences that balance strong visual design with intuitive user experiences.', 'WEB · PRODUCT · UX'], ['CREATIVE AMET', 'o07.jpg', 'Front-end development, motion and interactions crafted with care.', 'DEVELOPMENT · MOTION'], ['CAMPAIGNS & SIT', 'o01.jpg', 'Campaigns and content that keep the brand alive across every channel.', 'CAMPAIGNS · SOCIAL · CONTENT']]
  return (
    <section ref={ref} className="or-sec or-servicios">
      <Cabecera tag="What we do" titulo="From first lorem to<br>final ipsum." texto="We bring strategy, design, and technology together to create brands that feel relevant, distinctive, and built for what comes next." />
      <div data-or="tarjeta" data-lab="Lista y panel" className="or-serv">
        <ul className="or-serv__nombres">
          {S.map(([n], i) => <li key={n} className={i === activo ? 'is-activo' : ''} onMouseEnter={() => setActivo(i)}><span className="or-mono">0{i + 1}</span>{n}</li>)}
        </ul>
        <div className="or-serv__paneles">
          {S.map(([n, f, d, t], i) => (
            <div key={n} className={`or-serv__panel ${i === activo ? 'is-activo' : ''}`}>
              <div className="or-serv__img"><img src={`${R}/${f}`} alt="" /></div>
              <h4>{n.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}</h4>
              <p className="or-gris2">{d}</p>
              <p className="or-mono or-gris1">{t}</p>
            </div>
          ))}
        </div>
      </div>
      <div data-or="sube" className="or-centro"><Boton tipo="linea">Explore lorem</Boton></div>
    </section>
  )
}

function Sobre() {
  const ref = useRef()
  useAparece(ref, 'orenza-sobre', 'orenza · Sobre')
  useLayoutEffect(() => {
    // Imagen en gris con parallax suave dentro de su marco (sobra 50 px arriba y abajo)
    const t = gsap.fromTo(ref.current.querySelector('.or-sobre__img img'), { y: -50 }, { y: 50, ease: 'none', scrollTrigger: { trigger: ref.current.querySelector('.or-sobre__img'), start: 'top bottom', end: 'bottom top', scrub: true } })
    return () => { t.scrollTrigger?.kill(); t.kill() }
  }, [])
  const N = [['42+', 'PROJECTS DELIVERED'], ['18', 'COUNTRIES REACHED'], ['27', 'BRANDS LAUNCHED'], ['08', 'YEARS OF EXPERIENCE']]
  return (
    <section ref={ref} id="contacto" className="or-caja">
      <div className="or-caja__card or-sobre">
        <div className="or-sobre__fila">
          <div data-or="escala" data-lab="Imagen" className="or-sobre__img"><img src={`${R}/o08.jpg`} alt="" /></div>
          <div className="or-sobre__txt">
            <Etiqueta claro>About lorem</Etiqueta>
            <h2 data-or="palabras" data-lab="Título" className="or-h68 or-oscuro">We believe good lorem should do more than look good.</h2>
            <p data-or="sube" className="or-p22 or-oscuro2">It should communicate clearly, create emotion, and give people a reason to remember your brand.</p>
            <p data-or="sube" className="or-gris3">ORENZA works at the intersection of strategy, design, culture, and technology to create meaningful digital experiences for ambitious businesses.</p>
            <a data-or="sube" className="or-enlace or-enlace--oscuro" href="#/orenza">More about lorem <span className="or-punto" /></a>
          </div>
        </div>
        <div className="or-cifras">{N.map(([v, l], i) => <div key={l} data-or="sube" data-retraso={i * 0.08} className="or-cifra"><p>{v}</p><span className="or-mono">{l}</span></div>)}</div>
      </div>
    </section>
  )
}

function Proceso() {
  const ref = useRef()
  useAparece(ref, 'orenza-proceso', 'orenza · Proceso', 'Cinco tarjetas sticky: cada una se pega 18 px más abajo que la anterior (96, 114, 132…), así quedan apiladas como fichas.')
  const P = [['Discover', 'We learn about your business, audience, challenges, and ambitions.'], ['Define', 'We turn insights into a clear strategy, direction, and creative foundation.'], ['Design', 'We explore ideas, shape the visual language, and build the experience.'], ['Develop', 'We bring the approved direction to life with clean, purposeful technology.'], ['Launch', 'We refine every detail, prepare the final experience, and launch with confidence.']]
  return (
    <section ref={ref} className="or-sec or-proceso">
      <Cabecera tag="Process" titulo="A better way to lorem." texto="We keep the process collaborative, focused, and intentional—from the first conversation to the final launch." />
      <div className="or-pasos">
        {P.map(([t, d], i) => (
          <div key={t} className="or-paso" style={{ top: 96 + i * 18 }}>
            <div data-or="tarjeta" data-lab={`Paso 0${i + 1}`} className="or-paso__card">
              <p className="or-paso__num">0{i + 1}</p>
              <div><p className="or-mono or-blanco"><span className="or-punto" /> STEP</p><h3>{t}</h3></div>
              <p className="or-gris2">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Testimonios() {
  const ref = useRef(), pista = useRef()
  const [i, setI] = useState(0)
  useAparece(ref, 'orenza-testimonios', 'orenza · Testimonios')
  const T = [['o09.jpg', '“ORENZA helped us turn a complicated lorem into a brand that feels incredibly clear and confident.”', 'Maya Carter', 'FOUNDER, NOVA'], ['o10.jpg', '“The team understood what we wanted before we even said it. Lorem, ipsum and dolor, all at once.”', 'Daniel Brooks', 'CEO, VELA'], ['o11.jpg', '“Strategic, thoughtful, and beautifully executed. Our new lorem finally matches our ambition.”', 'Lena Novak', 'CMO, ARCEN']]
  const ir = (n) => { const k = (n + T.length) % T.length; setI(k); gsap.to(pista.current, { xPercent: -100 * k, duration: 0.9, ease: EXPO }) }
  return (
    <section ref={ref} className="or-sec or-testimonios">
      <Cabecera tag="Testimonials" titulo="What our lorem say" />
      <div data-or="tarjeta" data-lab="Slider" className="or-slider">
        <div className="or-slider__top"><span className="or-comillas">99</span><span className="or-mono or-gris1">0{i + 1} / 0{T.length}</span></div>
        <div className="or-slider__vista"><div ref={pista} className="or-slider__pista">
          {T.map(([f, q, n, c]) => (
            <div key={n} className="or-slide">
              <p className="or-cita">{q}</p>
              <div className="or-autor"><img src={`${R}/${f}`} alt="" /><div><p>{n}</p><span className="or-mono or-gris1">{c}</span></div></div>
            </div>
          ))}
        </div></div>
        <div className="or-slider__ctrl">
          <div className="or-barra"><span style={{ width: `${((i + 1) / T.length) * 100}%` }} /></div>
          <div className="or-flechas"><button onClick={() => ir(i - 1)} aria-label="Anterior">←</button><button onClick={() => ir(i + 1)} aria-label="Siguiente">→</button></div>
        </div>
      </div>
    </section>
  )
}

function Clientes() {
  const ref = useRef()
  useAparece(ref, 'orenza-clientes', 'orenza · Clientes', 'Celdas que suben 30 px en cascada de izquierda a derecha; al pasar el cursor, el fondo se aclara.')
  const C = [['⬡', 'NOVA'], ['∿', 'VELA'], ['△', 'ARCEN'], ['✧', 'LUMA'], ['▢', 'MONO'], ['◌', 'AETHER'], ['❋', 'KORA'], ['◈', 'NEXA']]
  return (
    <section ref={ref} className="or-sec or-clientes">
      <Cabecera tag="Clients" titulo="Trusted by<br>ambitious lorem." />
      <div className="or-grilla">{C.map(([ic, n], i) => <div key={n} data-or="celda" data-retraso={(i % 4) * 0.08} data-lab={n} className="or-cliente"><span>{ic}</span>{n}</div>)}</div>
    </section>
  )
}

function Llamado() {
  const ref = useRef(), aster = useRef(), tx = useTx()
  useAparece(ref, 'orenza-cta', 'orenza · Llamado', 'Tarjeta clara que sube 60 px; el asterisco gira sin parar (una vuelta cada 12 s, lineal).')
  useLayoutEffect(() => { const t = gsap.to(aster.current, { rotate: 360, duration: 12, ease: 'none', repeat: -1 }); return () => t.kill() }, [])
  return (
    <section ref={ref} id="contacto" className="or-caja">
      <div data-or="tarjeta" data-lab="Tarjeta" className="or-caja__card or-cta">
        <div className="or-cta__top"><Etiqueta claro>{tx('¿Algo podría funcionar mejor?', 'Have a bold lorem?')}</Etiqueta><span ref={aster} className="or-aster">✳</span></div>
        <h2 className="or-cta__h">{tx(<>PENSAMOS CONTIGO.<br />CONSTRUIMOS CONTIGO.</>, <>LET’S MAKE IT<br />REMARKABLE.</>)}</h2>
        <div className="or-cta__bottom"><p className="or-oscuro2">{tx('Cuéntanos qué necesitas resolver. Te decimos qué podría funcionar mejor y cómo lo construiríamos.', 'Tell us what you’re building, where you’re going, and what you want to change. We’ll help turn the lorem into something people remember.')}</p>{useContext(Mezcla) ? <BotonMezcla variante="neon" tipo="oscuro" href={`mailto:${CONTACTO.correo}?subject=${encodeURIComponent('Quiero conversar con TINGE')}`}>Escríbenos</BotonMezcla> : <Boton tipo="oscuro">Start a project</Boton>}</div>
      </div>
    </section>
  )
}

function Pie() {
  const ref = useRef(), marca = useRef(), legal = useRef(), tx = useTx(), mz = useContext(Mezcla)
  useAparece(ref, 'orenza-pie', 'orenza · Pie')
  useLayoutEffect(() => {
    // La palabra gigante sube 120 px y aparece mientras el pie entra (amarrado al scroll)
    if (mz) {
      // TINGE (14-dic): la página termina en la línea legal; al llegar, la franja de desenfoque baja y sale
      // de la pantalla (con transform: la opacidad rompería el backdrop-filter)
      if (!document.querySelector('.bg-desenfoque')) return
      const fuera = gsap.to('.bg-desenfoque', { yPercent: 100, ease: 'none', scrollTrigger: { trigger: legal.current, start: 'top bottom', end: 'bottom bottom', scrub: true } })
      return () => { fuera.scrollTrigger?.kill(); fuera.revert() }
    }
    const t = gsap.fromTo(marca.current, { y: 120, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', id: 'Palabra gigante: y 120 → 0', scrollTrigger: { trigger: marca.current, start: 'top bottom', end: 'top 60%', scrub: true } })
    const quitar = registrar('orenza-pie-scrub', { titulo: 'orenza · Palabra del pie', el: marca.current, animaciones: [{ nombre: 'Sube con el scroll', tipo: 'scrub', tl: t, nota: 'Desde que asoma abajo hasta que su borde de arriba llega al 60 % de la pantalla.' }] })
    return () => { quitar(); t.scrollTrigger?.kill(); t.kill() }
  }, [])
  return (
    <footer ref={ref} className="or-pie">
      <div className="or-pie__card">
        <div className="or-pie__paneles">
          {(mz ? [['PROYECTOS', 'Casos reales: el problema, el criterio y la solución.'], ['CONTACTO', '¿Algo podría funcionar mejor? Cuéntanos qué necesitas resolver.']] : [['WORK', 'A selection of identities, digital experiences, and creative projects.'], ['CONTACT', 'Have a project in mind? Tell us what you’re building.']]).map(([t, d]) => (
            <a key={t} {...(mz ? (t === 'PROYECTOS' ? enlace('proyectos') : enlace('contacto')) : { href: '#/orenza' })} className="or-pie__panel"><h3>{t}</h3><div><p>{d}</p><span className="or-chip"><span /></span></div></a>
          ))}
        </div>
        <div className="or-pie__main">
          <div>{mz ? <a className="or-pie__logo" href="#/tinge-final"><img src="/tinge/logo-blanco.svg" alt="TINGE" /></a> : <Logo />}<p className="or-pie__lema">{mz ? <>Better <PalabraRota palabras={BETTER_PIE} />.</> : <>Lorem Thinking.<br />Digital Ipsum.</>}</p><p className="or-gris1 or-pie__chico">{tx('Estrategia. Creatividad. Tecnología.', 'An independent lorem studio for branding, digital experiences, and creative development.')}</p></div>
          <div className="or-pie__cols">
            <div><p className="or-mono or-gris1">{tx('EXPLORA', 'EXPLORE')}</p>{(mz ? ['Nosotros', 'Proyectos', 'Servicios', 'Precios', 'Contacto'] : ['Work', 'Services', 'About', 'Insights', 'Contact']).map((l) => <a key={l} {...(mz ? enlace(...DESTINOS[l]) : { href: '#/orenza' })}>{l}</a>)}</div>
            <div><p className="or-mono or-gris1">{tx('REDES', 'SOCIAL')}</p>{(mz ? [['Instagram', CONTACTO.instagram], ['LinkedIn', CONTACTO.linkedin], ['WhatsApp', CONTACTO.whatsapp]] : [['Instagram'], ['Behance'], ['Dribbble'], ['LinkedIn']]).map(([l, u]) => <a key={l} href={u || '#/orenza'} target={u ? '_blank' : undefined} rel={u ? 'noreferrer' : undefined}>{l}</a>)}</div>
            <div id="ideas" className="or-pie__contacto"><p className="or-mono or-gris1">{tx('CONTACTO', 'CONTACT')}</p><a className="or-pie__mail" href={mz ? `mailto:${CONTACTO.correo}` : '#/orenza'}>{tx(CONTACTO.correo, 'hello@lorem.studio')}</a><p className="or-mono or-gris1">{tx('IDEAS', 'NEWSLETTER')}</p><p className="or-gris1 or-pie__chico">{tx('Ideas para hacer mejor las cosas, de vez en cuando.', 'Get occasional thoughts, projects, and creative inspiration.')}</p><Suscripcion /></div>
          </div>
        </div>
        <div ref={legal} className="or-pie__legal or-gris1"><span>{tx('© 2026 TINGE. Better Business.', '© 2026 Lorem Studio. All rights reserved.')}</span><nav className="or-pie__leg" aria-label="Legal"><a href="#/privacidad">Tratamiento de datos</a><a href="#/terminos">Términos</a><a href="#/cookies">Cookies</a><button type="button" onClick={abrirCookies}>Configurar cookies</button></nav></div>
        {!mz && <div className="or-pie__marca"><p ref={marca}>ORENZA</p></div>}
      </div>
    </footer>
  )
}

// Marco de las páginas internas de TINGE (Proyectos, cada caso): el mismo menú, pie y desenfoque de la versión
// final, con las opciones ya fijadas.
const MZ_FINAL = { boton: 'neon', fondo: 'liquido', menu: 'gota', intro: 'centrada', portada: 'combo', trabajos: 'mosaico', servicios: 'apilados' }
export function MarcoTinge({ children }) {
  useLayoutEffect(() => {
    const h = document.documentElement, b = document.body, antes = [h.style.background, b.style.background]
    h.style.background = '#212126'; b.style.background = '#212126'
    return () => { h.style.background = antes[0]; b.style.background = antes[1] }
  }, [])
  return (
    <Mezcla.Provider value={MZ_FINAL}>
      <div className="or or--tinge"><Nav />{children}<Pie /></div>
      <Desenfoque />
    </Mezcla.Provider>
  )
}

export default function InicioOrenza({ tema, final }) {
  useLayoutEffect(() => { anclaPendiente() }, [])
  const [boton, setBoton] = useState('neon'), [fondo, setFondo] = useState('liquido'), [menu, setMenu] = useState('gota'), [intro, setIntro] = useState('centrada'), [desen, setDesen] = useState('si'), [portada, setPortada] = useState('combo'), [trabajos, setTrabajos] = useState('mosaico'), [servicios, setServicios] = useState('apilados')
  const mz = tema === 'tinge' ? { boton, fondo, menu, intro, portada, trabajos, servicios } : null
  // El fondo de toda la ventana toma el color de la página: así, al rebotar el scroll al final (o al inicio)
  // en el Mac, no asoma el fondo casi negro del laboratorio.
  useLayoutEffect(() => {
    const color = tema === 'tinge' ? '#212126' : '#09090A', h = document.documentElement, b = document.body
    const antes = [h.style.background, b.style.background]
    h.style.background = color; b.style.background = color
    return () => { h.style.background = antes[0]; b.style.background = antes[1] }
  }, [tema])
  return (
    <Mezcla.Provider value={mz}>
      <div className={`or ${mz ? 'or--tinge' : ''}`}>
        <Nav />
        {mz?.portada === 'ovalo' ? <PortadaOvalo key="ovalo" /> : <Portada key="tarjeta" />}{mz?.portada === 'combo' && <PortadaOvalo key="ovalo-despues" corta />}<Cinta /><Intro key={mz?.intro || 'orenza'} /><Trabajo />{mz?.servicios === 'apilados' ? <ServiciosApilados key="apilados" /> : <Servicios key="lista" />}{!mz && <><Sobre /><Proceso /><Testimonios /><Clientes /></>}<Llamado /><Pie />
      </div>
      {mz && desen === 'si' && <Desenfoque />}
      {mz && !final && <TableroMezcla boton={boton} setBoton={setBoton} fondo={fondo} setFondo={setFondo} menu={menu} setMenu={setMenu} intro={intro} setIntro={setIntro} desen={desen} setDesen={setDesen} portada={portada} setPortada={setPortada} trabajos={trabajos} setTrabajos={setTrabajos} servicios={servicios} setServicios={setServicios} />}
    </Mezcla.Provider>
  )
}
