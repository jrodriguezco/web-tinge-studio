import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { abrirContacto } from './contacto.js'
import { Suscripcion } from './Contacto.jsx'
import VideoVisto from './VideoVisto.jsx'
import { anclaPendiente } from '../orenza/navegar.js'
import { abrirCookies } from '../../consentimiento.js'
import './base.css'
import './legal.css'

export const Marca = createContext(null)
const P = {
  diana: 'M12 21a9 9 0 1 1 9-9M12 17a5 5 0 1 1 5-5M12 13a1 1 0 1 1 1-1M13 11l7-7M17 4h3v3', social: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM13.5 8h-1.2C11 8 10.5 9 10.5 10v11M8.5 12.5h5',
  pres: 'M3 4h18M4 4v11h16V4M12 15v5M8 20h8M8 11v1M11 9v3M14 10v2M17 8v4', ilus: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 17l4-11 4 11M9.5 13h5', marca: 'M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 14v6M14 17h6',
  libro: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12', idea: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z', print: 'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14',
  camisa: 'M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3c0 2-2 3-4 3S8 5 8 3z', play: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5v7l6-3.5z', motion: 'M4 20L20 4M8 20L20 8M12 20l8-8M4 16L16 4M4 12l8-8', arroba: 'M12 21a9 9 0 1 1 9-9v1.5a2.5 2.5 0 0 1-5 0V12a4 4 0 1 1-1.2-2.8',
  movil: 'M7 3h10v18H7zM11 18h2', formas: 'M6 4l4 7H2zM17 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 14h7v7H3zM14 14h7v7h-7z', producto: 'M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4zM15 15h5v5h-5zM9 6.5h6M9 17.5h6M6.5 9v6M17.5 9v6', texto: 'M4 6h16M4 10h16M4 14h10M4 18h7',
  caja: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  chispa: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 3v4M17 5h4', auto: 'M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', megafono: 'M3 10v4h4l7 5V5L7 10zM17 9a4 4 0 0 1 0 6',
  micro: 'M15 3a5 5 0 0 1 3 9l-8 8-4-4 8-8a5 5 0 0 1 1-5zM6 16l-3 3', ficha: 'M4 4h16v16H4zM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 16a3 3 0 0 1 6 0M14 9h4M14 13h4', grafico: 'M12 21a9 9 0 1 1 9-9h-9zM15 3.5A9 9 0 0 1 20.5 9H15z',
}
const Ico = ({ n }) => <svg className="ss-ico" viewBox="0 0 24 24"><path d={P[n] || P.chispa} /></svg>
export const Flecha = () => <svg className="ss-fl" viewBox="0 0 16 16"><path d="M5 11L11 5M6 5h5v5" /></svg>
export const Chevron = () => <svg className="ss-chev" viewBox="0 0 16 16"><path d="M4 6l4 4 4-4" /></svg>
const Si = () => <svg viewBox="0 0 32 32" className="ss-si"><path d="M7 16.5l6 6L25 10" /></svg>
const Medio = () => <svg viewBox="0 0 32 32" className="ss-medio"><path d="M10 16h12" /></svg>
const No = () => <svg viewBox="0 0 32 32" className="ss-no"><path d="M9 9l14 14M23 9L9 23" /></svg>

export function Boton({ children, borde, onClick, chico, lima }) {
  return <button className={`ss-btn${borde ? ' ss-btn--borde' : ''}${chico ? ' ss-btn--chico' : ''}${lima ? ' ss-btn--lima' : ''}`} onClick={onClick}><span>{children}</span></button>
}

export function useVisto(margen = '-10% 0px') {
  const ref = useRef(), [v, setV] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); io.disconnect() } }, { rootMargin: margen })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return [ref, v]
}
export const Sube = ({ as: T = 'div', className = '', children, d = 0, ...r }) => {
  const [ref, v] = useVisto()
  return <T ref={ref} className={`ss-sube${v ? ' on' : ''} ${className}`} style={{ transitionDelay: `${d}ms` }} {...r}>{children}</T>
}

function Panel({ item }) {
  const mk = useContext(Marca), enlace = mk.enlace
  if (item.tipo === 'columnas') return (
    <div className="ss-mp ss-mp--cols">{item.cols.map((col, i) => (
      <div key={i} className="ss-mp__col">{col.map((g) => (
        <div key={g.tag} className="ss-mp__grupo">
          <a className={`ss-tag ss-tag--${g.c}`} href={enlace(g.tag)}>{g.tag}{(g.flecha) && <Flecha />}</a>
          <ul>{g.items.map(([t, d, ic, nuevo]) => (
            <li key={t}><a href={enlace(t)}><span><b>{t}{nuevo && <em className="ss-nuevo">{mk.nuevo}</em>}</b><small>{d}</small></span>{ic && <Ico n={ic} />}</a></li>
          ))}</ul>
        </div>
      ))}</div>
    ))}</div>
  )
  return (
    <div className="ss-mp ss-mp--cols">{item.items.map(([t, d, img]) => (
      <a key={t} className="ss-mp__foto" href={enlace(t)}><img src={img} alt="" /><b>{t}</b><small>{d}</small></a>
    ))}</div>
  )
}

function MenuMovil({ demo }) {
  const mk = useContext(Marca), enlace = mk.enlace
  const [ab, setAb] = useState(null)
  useEffect(() => { document.documentElement.style.overflow = 'hidden'; return () => { document.documentElement.style.overflow = '' } }, [])
  return (
    <div className="ss-movil">
      {mk.menu.map((m) => (
        <div key={m.n} className={`ss-movil__it${ab === m.n ? ' on' : ''}`}>
          {m.tipo ? <button onClick={() => setAb(ab === m.n ? null : m.n)} aria-expanded={ab === m.n}>{m.n}<Chevron /></button> : <a href={enlace(m.n)}>{m.n}</a>}
          {ab === m.n && <div className="ss-movil__sub">
            {m.tipo === 'columnas' && m.cols.flat().map((g) => <div key={g.tag}><a className={`ss-tag ss-tag--${g.c}`} href={enlace(g.tag)}>{g.tag}</a><ul>{g.items.map(([t, d]) => <li key={t}><a href={enlace(t)}><b>{t}</b><small>{d}</small></a></li>)}</ul></div>)}
            {m.tipo === 'fotos' && <ul>{m.items.map(([t, d]) => <li key={t}><a href={enlace(t)}><b>{t}</b><small>{d}</small></a></li>)}</ul>}
          </div>}
        </div>
      ))}
      <Boton onClick={demo}>{mk.demo}</Boton>
    </div>
  )
}

export function Cabecera({ demo, tema }) {
  const mk = useContext(Marca), enlace = mk.enlace
  const [abierto, setAbierto] = useState(null), [movil, setMovil] = useState(false)
  const cerrarTodo = () => { clearTimeout(cerrar.current); setAbierto(null); setMovil(false) }
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && cerrarTodo()
    addEventListener('hashchange', cerrarTodo); addEventListener('keydown', k)
    return () => { removeEventListener('hashchange', cerrarTodo); removeEventListener('keydown', k) }
  }, [])
  const alElegir = (e) => { if (e.target.closest('a')) cerrarTodo() }
  const cerrar = useRef()
  const abrir = (n) => { clearTimeout(cerrar.current); setAbierto(n) }
  const salir = () => { cerrar.current = setTimeout(() => setAbierto(null), 120) }
  const item = mk.menu.find((m) => m.n === abierto && m.tipo)
  return (
    <>
      <div className={`ss-velo${item ? ' on' : ''}`} onMouseEnter={() => setAbierto(null)} onClick={cerrarTodo} />
      <header className={`ss-cab${item ? ' abierto' : ''}${movil ? ' movil' : ''}${tema === 'oscuro' ? ' ss-cab--oscuro' : ''}`} onMouseLeave={salir}>
        <div className="ss-cab__in">
          <a className="ss-logo" href={mk.raiz} aria-label={mk.nombre} onClick={cerrarTodo}><img src={mk.logo} alt={mk.nombre} /></a>
          <nav className="ss-nav">{mk.menu.map((m) => (
            m.tipo
            ? <button key={m.n} className={abierto === m.n ? 'on' : ''} aria-haspopup="true" aria-expanded={abierto === m.n} onMouseEnter={() => abrir(m.n)} onClick={() => abrir(m.n)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setAbierto(abierto === m.n ? null : m.n) } }}>{m.n}<Chevron /></button>
            : <a key={m.n} className="ss-nav__a" href={enlace(m.n)} onMouseEnter={() => setAbierto(null)} onClick={cerrarTodo}>{m.n}</a>
          ))}</nav>
          <div className="ss-cab__der"><Boton lima={tema === 'oscuro'} onClick={demo}>{mk.demo}</Boton></div>
          <button className={`ss-hamb${movil ? ' x' : ''}`} aria-label={movil ? 'Cerrar menú' : 'Menú'} aria-expanded={movil} onClick={() => setMovil(!movil)}><i /><i /></button>
        </div>
        <div className="ss-cab__panel" onMouseEnter={() => clearTimeout(cerrar.current)} onClick={alElegir}>{item && <Panel key={item.n} item={item} />}</div>
        {movil && <div onClick={alElegir}><MenuMovil demo={() => { setMovil(false); demo() }} /></div>}
      </header>
    </>
  )
}

function Portada({ demo }) {
  const mk = useContext(Marca), pt = mk.portada
  return (
    <section className="ss-portada">
      <h1 className="ss-h1 ss-h1--frase">{[].concat(pt.titulo).map((t, i) => <span key={i} className="ss-linea" style={{ '--d': `${i * 120}ms` }}>{t}</span>)}</h1>
      <p className="ss-portada__rota ss-aparece" aria-label={`${pt.fija} ${pt.palabras.join(', ')}`}>{pt.fija} <PalabraRota palabras={pt.palabras} /></p>
      {pt.botones && <div className="ss-portada__cta ss-aparece">{pt.botones.map(([t, h, borde]) => h === 'demo' ? <Boton key={t} chico borde={borde} onClick={demo}>{t}</Boton> : <a key={t} className={`ss-btn ss-btn--chico${borde ? ' ss-btn--borde' : ''}`} href={h}><span>{t}</span></a>)}</div>}
    </section>
  )
}

function PalabraRota({ palabras }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % palabras.length), 2400)
    return () => clearInterval(t)
  }, [palabras])
  return <span className="ss-rota" aria-hidden="true"><span key={i} className="ss-rota__p">{palabras[i]}<span className="ss-rota__punto">.</span></span></span>
}

function Mosaico() {
  const mk = useContext(Marca)
  return (
    <section className="ss-mosaico">
      <div className="ss-mosaico__marco">
        <div className="ss-mosaico__grid">
          {mk.mosaico.map((c, k) => (
            <a key={k} className={`ss-mosaico__t ss-mosaico__t--${k}`} href={c.href} aria-label={c.n}>
              {c.video ? <VideoVisto src={c.video} poster={c.img} /> : <img src={c.img} alt="" loading="lazy" />}
              <span className="ss-mosaico__n">{c.n}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function MarcasTinge({ m }) {
  const [ref, v] = useVisto()
  const palabras = m.frase ? m.frase.split(' ') : []
  return (
    <section className="tg-marcas">
      <p className="ss-sr">{m.cinta.join(' ')}</p>
      <div className="tg-cinta" aria-hidden="true">
        <ul>{Array.from({ length: 6 }, (_, i) => (
          <li key={i} aria-hidden="true"><span className="tg-cinta__a">{m.cinta[0]}</span><span className="tg-cinta__b">{m.cinta[1]}</span><i className="tg-cinta__punto" /></li>
        ))}</ul>
      </div>
      {m.rotulo && <p className="tg-rotulo">{m.rotulo}</p>}
      <h2 ref={ref} className={`tg-frase${v ? ' on' : ''}`} style={m.frase ? undefined : { display: 'none' }} aria-hidden={!m.frase}>{palabras.map((w, i) => <span key={i} className="tg-frase__p" style={{ '--d': `${i * 45}ms` }}>{w}{i < palabras.length - 1 ? ' ' : ''}</span>)}</h2>
      <div className="tg-logos"><ul>{[...m.logos, ...m.logos, ...m.logos, ...m.logos].map(([f, n], i) => <li key={i}><img className={`tg-logo--${f}`} src={m.ruta(f)} alt={i < m.logos.length ? n : ''} /></li>)}</ul></div>
    </section>
  )
}

const Distintivo = ({ id, ac = '#4141FF' }) => <span className="bt-tag bt-dark" style={{ '--ac': ac }} role="img" aria-label={`B.${id}`}><span className="bt-c"><b>B.</b></span><span className="bt-n" /><span className="bt-p"><span>{id}</span></span></span>

function Partida({ color, eyebrow, distintivo, titulo, texto, grande, lista, media, mediaPrimero, boton, demo }) {
  return (
    <section className={`ss-partida${mediaPrimero ? ' ss-partida--inv' : ''}`}>
      <div className="ss-partida__tx" style={{ background: color }}>
        {distintivo ? <Sube className="ss-partida__dist"><Distintivo {...distintivo} /></Sube> : <Sube className="ss-eyebrow">{eyebrow}</Sube>}
        <Sube as="h2" className="ss-h2" d={80}>{titulo}</Sube>
        {grande && <Sube as="p" className="ss-grande" d={140}>{grande}</Sube>}
        {texto && <Sube as="p" className="ss-p" d={180}>{texto}</Sube>}
        {lista && <Sube as="ul" className="ss-partida__lista" d={200}>{lista.map(([k, n, d]) => <li key={n}><span>{k}</span><b>{n}</b><p>{d}</p></li>)}</Sube>}
        {boton && <Sube d={220}><Boton chico onClick={demo}>{boton}</Boton></Sube>}
      </div>
      <div className="ss-partida__media">{media}</div>
    </section>
  )
}

export function Casos({ sinCabeza, fondo, lista, cabeza }) {
  const pista = useRef(), [cursor, setCursor] = useState(null), arr = useRef(null), movido = useRef(false)
  const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY })
  const down = (e) => { arr.current = { x: e.clientX, s: pista.current.scrollLeft, movio: false } }
  const move = (e) => { onMove(e); if (!arr.current) return; const dx = e.clientX - arr.current.x; if (Math.abs(dx) > 4) arr.current.movio = true; pista.current.scrollLeft = arr.current.s - dx }
  return (
    <section className={`ss-casos${sinCabeza ? ' ss-casos--solo' : ''}`} style={fondo ? { background: fondo } : undefined}>
      {!sinCabeza && <><Sube className="ss-eyebrow ss-centro">{cabeza?.ey}</Sube>
      <Sube as="h2" className="ss-h2 ss-centro" d={80}>{cabeza?.titulo}</Sube>
      {cabeza?.texto && <Sube as="p" className="ss-p ss-centro ss-casos__txt" d={140}>{cabeza.texto}</Sube>}</>}
      <div className="ss-casos__pista" ref={pista} onPointerDown={down} onPointerMove={move} onPointerUp={() => { movido.current = !!arr.current?.movio; arr.current = null }} onPointerLeave={() => { arr.current = null; setCursor(null) }}>
        {lista.map(([n, cat, tags, img, video, href], i) => (
          <article key={n} className="ss-caso" {...(href ? { role: 'link', tabIndex: 0, 'aria-label': `${n}: ${cat}`, onKeyDown: (e) => { if (e.key === 'Enter') location.hash = href.replace(/^#/, '') } } : {})} onClick={() => { if (href && !movido.current) location.hash = href.replace(/^#/, '') }}>
            <div className="ss-caso__media">{video ? <VideoVisto src={video} poster={img} /> : <img src={img} alt="" loading="lazy" draggable="false" />}</div>
            <div className="ss-caso__pie"><small>{cat}</small><h3>{n}</h3><ul>{tags.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </article>
        ))}
      </div>
      {cabeza?.boton && <div className="ss-casos__cta"><a className="ss-btn ss-btn--chico ss-btn--borde" href={cabeza.boton[1]}><span>{cabeza.boton[0]}</span></a></div>}
      {cursor && <div className="ss-cursor" style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}>Ver caso</div>}
    </section>
  )
}

function Performance() {
  const mk = useContext(Marca), pf = mk.performance
  return (
    <>
      <section className="ss-perf">
        {pf.distintivo ? <Sube className="ss-partida__dist"><Distintivo {...pf.distintivo} /></Sube> : <Sube className="ss-eyebrow">{pf.ey}</Sube>}
        <Sube as="h2" className="ss-h2" d={80}>{pf.titulo}</Sube>
        <Sube as="p" className="ss-p ss-gris" d={140}>{pf.texto}</Sube>
        {pf.btn && <Sube className="ss-perf__cta" d={200}><a className="ss-btn ss-btn--chico" href={pf.href}><span>{pf.btn}</span></a></Sube>}
      </section>
      <section className="ss-piezas"><div>{pf.videos.map(([v, p], i) => <Sube key={v} className="ss-pieza" d={i * 70}><VideoVisto src={v} poster={p} /></Sube>)}</div></section>
      {pf.tres && <section className="ss-tres">{pf.tres.map(([e, t], i) => <Sube key={t} d={i * 90}><p className="ss-eyebrow">{e}</p><h3>{t}</h3></Sube>)}</section>}
    </>
  )
}

function Rueda({ valor }) {
  const [ref, v] = useVisto('-20% 0px')
  return <span ref={ref} className="ss-rueda" aria-hidden="true">{valor.split('').map((d, i) => (
    <span key={i} className="ss-rueda__col"><span style={{ transform: `translateY(-${v ? +d * 10 : 0}%)`, transitionDelay: `${i * 90}ms` }}>{'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}</span></span>
  ))}</span>
}

function Cifras() {
  const c = useContext(Marca).cifras
  return (
    <section className={`ss-cifras ss-cifras--marca`}>
      <Sube as="h2" className="ss-cifras__h">{c.titulo}</Sube>
      {c.texto && <Sube as="p" className="ss-p" d={80}>{c.texto}</Sube>}
      <div className="ss-res">{c.resultados.map(({ pre, n, suf, label, cliente, href }, i) => (
        <Sube as="a" key={cliente} className="ss-res__t" href={href} d={i * 80}>
          <b><span className="ss-sr">{`${pre}${n}${suf}`}</span>{pre}<Rueda valor={n} />{suf}</b>
          <span className="ss-res__l">{label}</span><span className="ss-res__c">{cliente}<Flecha /></span>
        </Sube>
      ))}</div>
    </section>
  )
}

function Comparar() {
  const mk = useContext(Marca), c = mk.comparar
  const crit = c.criterios, filas = c.filas
  return (
    <section className={`ss-comp ss-comp--marca`}>
      <Sube className="ss-eyebrow ss-centro">{c.ey}</Sube>
      <Sube as="h2" className="ss-h2 ss-centro" d={80}>{c.titulo}</Sube>
      {c.texto && <Sube as="p" className="ss-p ss-gris ss-centro ss-comp__intro" d={140}>{c.texto}</Sube>}
        <Sube className="ss-cv" d={160} style={{ '--n': filas.length }}>
          <span className="ss-cv__esq" />
          {filas.map(([n, d, , top, corto]) => <div key={n} className={`ss-cv__cab${top ? ' top' : ''}`}>{top ? <img src={mk.logo} alt={mk.nombre} /> : <h3><span className="ss-cv__largo">{n}</span>{corto && <span className="ss-cv__corto" aria-hidden="true">{corto}</span>}</h3>}<p>{d}</p></div>)}
          {crit.map((cr, k) => [
            <span key={cr} className="ss-cv__crit">{cr}</span>,
            ...filas.map(([n, , v, top]) => { const x = v[k]; return <span key={n + cr} className={`ss-cv__celda ss-comp__celda--${x === 1 ? 'si' : x ? 'medio' : 'no'}${top ? ' top' : ''}${k === crit.length - 1 ? ' fin' : ''}`}>{x === 1 ? <Si /> : x ? <Medio /> : <No />}</span> }),
          ])}
        </Sube>
    </section>
  )
}

const Cierre = () => {
  const c = useContext(Marca).cierre
  return (
    <section className="ss-cierre ss-cierre--tarjeta">
      <Sube className="ss-cta">
        <div className="ss-cta__top"><span className="ss-cta__ey"><i />{c.ey}</span><span className="ss-cta__aster" aria-hidden="true"><b>{"\u2733\uFE0E"}</b></span></div>
        <h2 className="ss-cta__h">{c.titulo.map((t) => <span key={t}>{t}</span>)}</h2>
        <div className="ss-cta__pie"><p>{c.texto}</p><a className="ss-btn ss-btn--chico" href="#/contacto" onClick={abrirContacto}><span>{c.btn}</span></a></div>
      </Sube>
    </section>
  )
}

export function Pie() {
  const mk = useContext(Marca), enlace = mk.enlace, pm = mk.pieMarca
  return (
    <footer className={`ss-pie${pm ? ' ss-pie--marca' : ''}`}>
      {pm && <div className="ss-pie__top">
        <div><img className="ss-pie__logo" src={mk.logo} alt={mk.nombre} /><p className="ss-pie__lema">Better <PalabraRota palabras={pm.palabras} /></p><p className="ss-pie__chico">{pm.chico}</p></div>
        <div className="ss-pie__contacto">
          <div className="ss-pie__fila"><div><p className="ss-pie__etq">Contacto</p><a className="ss-pie__mail" href={`mailto:${pm.correo}`}>{pm.correo}</a></div>
            <div><p className="ss-pie__etq">Redes</p><div className="ss-pie__redes">{pm.redes.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noreferrer">{t}</a>)}</div></div></div>
          <p className="ss-pie__etq">Ideas</p><p className="ss-pie__chico">Ideas para hacer mejor las cosas, de vez en cuando.</p>
          <Suscripcion />
        </div>
      </div>}
      <div className="ss-pie__cols">{mk.pie.map((col, i) => (
        <ul key={i}>{col.map((x) => Array.isArray(x)
          ? <li key={'h-' + x[0]} className="ss-pie__h">{x[0]}{x[1] && <Flecha />}</li>
          : <li key={x}><a href={enlace(x)}>{x}</a></li>)}</ul>
      ))}</div>
      <div className="ss-pie__base">
        <div><img src={mk.logo} alt={mk.nombre} /><p>{mk.derechos}</p></div>
        <nav aria-label="Legal"><a href="#/privacidad">Tratamiento de datos</a><a href="#/terminos">Términos</a><a href="#/cookies">Cookies</a><button type="button" onClick={abrirCookies}>Configurar cookies</button></nav>
      </div>
    </footer>
  )
}

export default function Inicio({ clase = '' }) {
  const mk = useContext(Marca)
  useEffect(() => { anclaPendiente() }, [])
  useEffect(() => { document.documentElement.classList.add('ss-html'); return () => document.documentElement.classList.remove('ss-html') }, [])
  return (
    <div className={`ss ${clase}`}>
      <Cabecera demo={abrirContacto} />
      <main>
        <Portada demo={abrirContacto} />
        <Mosaico />
        <MarcasTinge m={mk.marcas} />
        {mk.partidas.map((pt, i) => <Partida key={i} {...pt} demo={abrirContacto} />)}
        <Casos lista={mk.casos.lista} cabeza={mk.casos} />
        {mk.servicios}
        <Performance />
        {mk.trasPerformance}
        <Cifras />
        <Comparar />
        <Cierre />
      </main>
      <Pie />
    </div>
  )
}
