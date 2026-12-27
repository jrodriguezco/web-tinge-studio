import { useContext, useEffect, useRef, useState } from 'react'
import { Sube, Boton, Marca, useVisto } from './Base.jsx'
import { abrirContacto } from './contacto.js'
import VideoVisto from './VideoVisto.jsx'
import BworkMaqueta from './BworkMaqueta.jsx'

const vid = (s) => /\.(mp4|webm)$/.test(s || '')

if (typeof document !== 'undefined' && !window.__soEnteras2) {
  window.__soEnteras2 = true
  const limpiar = (el, caja) => {
    el.style.objectFit = ''; el.style.objectPosition = ''; el.style.removeProperty('--p')
    if (caja && !caja.matches('.sv-portada')) for (const k of ['aspectRatio', 'minHeight', 'height', 'width', 'maxWidth', 'justifySelf', 'alignSelf']) caja.style[k] = ''
    const pz = caja && caja.closest('.so-muestra__pieza'); if (pz) pz.style.flex = ''
  }
  const ajustar = (e) => {
    const el = e.target
    if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement) || !el.closest('.so')) return
    const caja = el.classList.contains('sv-portada__fondo') ? el.closest('.sv-portada') : el.closest('.so-caso__media, .so-reto__media, .so-muestra__media')
    if (!caja) return
    limpiar(el, caja)
    const src = el.currentSrc || el.src || ''
    if (!src || src.includes('/tinge/servicios/') || /tinge-bg\./.test(src) || el.closest('.so-capas')) return
    const w = el.videoWidth || el.naturalWidth, h = el.videoHeight || el.naturalHeight
    if (!w || !h) return
    if (caja.matches('.so-caso__media')) {
      const panel = caja.closest('.so-caso__panel'), ancha = w / h >= 1.25
      if (panel) panel.classList.toggle('so-caso__panel--ancho', ancha)
      if (ancha) { caja.style.aspectRatio = `${w} / ${h}`; caja.style.minHeight = '0'; caja.style.alignSelf = 'stretch'; el.style.objectFit = 'cover'; return }
      caja.style.aspectRatio = window.innerWidth <= 900 ? `${w} / ${h}` : 'auto'
      caja.style.minHeight = '0'; caja.style.alignSelf = 'stretch'; caja.style.height = 'auto'
      caja.style.width = ''; caja.style.maxWidth = ''; caja.style.justifySelf = ''
      el.style.objectFit = 'contain'; el.style.objectPosition = '50% 50%'; return
    }
    const r = (caja.matches('.sv-portada') ? el : caja).getBoundingClientRect(), pieza = w / h, rc = r.width / r.height
    if (!r.width || !r.height) return
    const escondido = rc > pieza ? 1 - pieza / rc : 1 - rc / pieza
    if (escondido <= 0.08) return
    if (caja.matches('.sv-portada')) { el.style.objectFit = 'contain'; el.style.objectPosition = '50% 50%'; el.style.setProperty('--p', pieza.toFixed(4)); return }
    if (caja.matches('.so-muestra__media')) {
      caja.style.aspectRatio = `${w} / ${h}`
      const pz = caja.closest('.so-muestra__pieza')
      if (caja.closest('.so-muestra--tira') && pz) {
        const tope = window.innerWidth - 48, ancho = Math.min(Math.round(r.height * pieza), tope)
        caja.style.height = `${Math.round(ancho / pieza)}px`; pz.style.flex = `0 0 ${ancho}px`
      }
      return
    }
    el.style.objectFit = 'contain'
    caja.style.aspectRatio = `${w} / ${h}`
    caja.style.minHeight = '0'
    if (pieza < 1) { caja.style.width = '100%'; caja.style.maxWidth = `calc(min(560px, 72vh) * ${w} / ${h})`; caja.style.height = 'auto'; caja.style.justifySelf = 'center' }
    else caja.style.alignSelf = caja.matches('.so-caso__media') ? 'start' : 'center'
  }
  const todo = () => document.querySelectorAll('.so img, .so video').forEach((el) => ajustar({ target: el }))
  let t
  const luego = () => { clearTimeout(t); t = setTimeout(todo, 250) }
  document.addEventListener('load', ajustar, true)
  document.addEventListener('loadedmetadata', ajustar, true)
  window.addEventListener('hashchange', () => { luego(); setTimeout(todo, 1200) })
  window.addEventListener('resize', luego)
  setTimeout(todo, 800)
}
const COLOR = { strategy: '#80A5FF', brand: '#AD95FF', content: '#AD95FF', studio: '#AD95FF', launch: '#AD95FF', digital: '#AD95FF', experience: '#AD95FF', work: '#FFAD44', flow: '#FFAD44', hub: '#FFAD44', automate: '#BDEB55', build: '#BDEB55' }
const Flecha = () => <svg className="ss-fl" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" /></svg>

export function BLiquido({ id }) {
  const [ref, v] = useVisto()
  return (
    <span ref={ref} className={`so-bliq${v ? ' on' : ''}`} style={{ '--ac': COLOR[id] || '#80A5FF' }} role="img" aria-label={`B.${id}`}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><filter id="so-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" /><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" /></filter></svg>
      <span className="so-bliq__agua" aria-hidden="true"><i className="so-bliq__c" /><i className="so-bliq__p"><span>{id}</span></i></span>
      <span className="so-bliq__tx" aria-hidden="true"><b>B.</b><span>{id}</span></span>
    </span>
  )
}

export function SoReto({ b }) {
  return (
    <section className="so-reto">
      <Sube className={`so-reto__card so-revela${b.media || b.capas ? '' : ' so-reto__card--solo'}`}>
        <div className="so-reto__tx">
          <div className="so-reto__a">
            <BLiquido id={b.bId} />
            <p className="so-etq">{b.etq || 'El reto'}</p>
            <h2 className="so-reto__dolor">{b.sinComillas ? b.dolor : <>«{b.dolor}»</>}</h2>
            {b.cadena && <p className="so-reto__cadena">{b.cadena}</p>}
          </div>
          <div className="so-reto__b">
            <p className="so-etq">{b.etqB || 'Lo que hacemos'}</p>
            <p className="so-reto__hace">{b.solucion}</p>
            {b.modelo && <><p className="so-etq">{b.etqC || 'Cómo se contrata'}</p><p className="so-reto__mini">{b.modelo}</p></>}
          </div>
        </div>
        {b.capas ? (
          <div className={'so-reto__media so-capas' + (b.capas.velo ? ' so-capas--velo' : '')} style={{ '--cap-esc': b.capas.escala || 1, '--cap-org': b.capas.origen || '50% 50%', ...(b.capas.tamB ? { '--cap-b': b.capas.tamB } : {}), ...(b.capas.arribaB ? { '--cap-bt': b.capas.arribaB } : {}) }}>
            <img src={b.capas.fondo} alt="" loading="lazy" />
            <span className="so-capas__t so-capas__t--a">{b.capas.arriba}</span>
            <span className="so-capas__t so-capas__t--b">{b.capas.abajo}</span>
            {b.capas.recorte && <img className="so-capas__recorte" src={b.capas.recorte} alt="" loading="lazy" />}
            <img className="so-capas__logo" src="/tinge/logo-blanco.svg" alt="TINGE" />
          </div>
        ) : b.media && <div className="so-reto__media">{vid(b.media) ? <video src={b.media} poster={b.poster} autoPlay muted loop playsInline /> : <img src={b.media} alt="" loading="lazy" />}</div>}
      </Sube>
    </section>
  )
}

export function SoPasos({ b }) {
  return (
    <section className="so-pasos">
      <p className="so-etq">{b.etq || 'Cómo trabajamos'}</p>
      {b.titulo ? <Sube as="h2" className="so-h2 so-anim" dangerouslySetInnerHTML={{ __html: b.titulo }} /> : <Sube as="h2" className="so-h2 so-anim">De la propuesta a la entrega. <span>Paso a paso.</span></Sube>}
      <div className="ss-tres so-pasos__fila" style={{ '--cols': b.pasos.length <= 5 ? b.pasos.length : 3 }}>
        {b.pasos.map(([t, d], i) => (
          <Sube key={t} d={i * 60}><p className="ss-eyebrow">{String(i + 1).padStart(2, '0')} · {t}</p><h3>{d}</h3></Sube>
        ))}
      </div>
    </section>
  )
}

export function SoIncluye({ b }) {
  return (
    <section className="so-incluye">
      <p className="so-etq">{b.etq || 'Qué incluye'}</p>
      {b.titulo ? <Sube as="h2" className="so-h2 so-anim" dangerouslySetInnerHTML={{ __html: b.titulo }} /> : <Sube as="h2" className="so-h2 so-anim">{b.n}, <span>entregable por entregable.</span></Sube>}
      <ol className="so-incluye__grid" data-n={b.items.length}>
        {b.items.map(([t, d, href], i) => (
          <Sube as="li" key={t} d={i * 60} className={href ? 'so-incluye__con' : undefined}>
            {b.imgs?.[i] && <img src={b.imgs[i]} alt="" loading="lazy" />}
            <span className="so-incluye__n">{String(i + 1).padStart(2, '0')}</span>

            <h3>{href ? <a href={href}>{t}<Flecha /></a> : t}</h3>
            {d && <p>{d}</p>}
          </Sube>
        ))}
      </ol>
      {b.nota && <p className="so-incluye__nota">{b.nota}</p>}
    </section>
  )
}

export function SoCaso({ b }) {
  return (
    <section className="so-caso">
      {b.titulo ? <Sube as="h2" className="so-h2 so-anim so-caso__h" dangerouslySetInnerHTML={{ __html: b.titulo }} /> : <Sube as="h2" className="so-h2 so-anim so-caso__h">Así se ve en un caso. <span>Un proyecto real.</span></Sube>}
      <div className="ss-partida ss-partida--inv so-caso__panel">
        <Sube className="ss-partida__tx">
          <div className="so-caso__cab"><p className="ss-eyebrow">{b.etq || 'Caso destacado'} · {b.categoria}</p>
          <h3 className="so-caso__nombre">{b.cliente}</h3></div>
          <p className="so-etq">El reto</p><p className="so-caso__p">{b.reto}</p>
          <p className="so-etq">Lo que hicimos</p><p className="so-caso__p so-caso__p--b">{b.solucion}</p>
          {b.cita && <blockquote className="so-caso__cita">«{b.cita}»<small>{b.autor}</small></blockquote>}
          {b.servicios.length > 0 && <ul className="so-caso__chips">{b.servicios.map((t) => <li key={t}>{t}</li>)}</ul>}
          <div className="so-caso__btn"><a className="ss-btn ss-btn--chico" href={b.href}><span>Ver el caso completo</span></a></div>
        </Sube>
        <Sube as="a" d={120} className={`ss-partida__media so-caso__media so-revela${b.imgCentro ? " so-caso__media--centro" : ""}`} href={b.href} aria-label={`Ver el caso ${b.cliente}`}>
          {vid(b.video) ? <video src={b.video} poster={b.img} autoPlay muted loop playsInline /> : <img src={b.img} alt="" loading="lazy" />}
        </Sube>
      </div>
      {b.cifras.length > 0 && <div className="ss-res so-caso__res">{b.cifras.map((c, i) => (
        <Sube as="a" d={i * 80} key={c.label} className="ss-res__t" href={b.href}><b>{c.num}</b><span className="ss-res__l">{c.label}</span><span className="ss-res__c">{b.cliente}<Flecha /></span></Sube>
      ))}</div>}
    </section>
  )
}

export function SoCierre({ b }) {
  const c = useContext(Marca).cierre || {}
  return (
    <section className="ss-cierre ss-cierre--tarjeta so-cierre2">
      <Sube className="ss-cta">
        <div className="ss-cta__top"><span className="ss-cta__ey"><i />{b.p || c.ey}</span><span className="ss-cta__aster" aria-hidden="true"><b>{"\u2733\uFE0E"}</b></span></div>
        <h2 className="ss-cta__h"><span>Pensamos contigo.</span><span>Construimos contigo.</span></h2>
        <div className="ss-cta__pie"><p>{b.texto || c.texto || 'Cuéntanos qué necesitas resolver.'}</p><a className="ss-btn ss-btn--chico" href="#/contacto" onClick={abrirContacto}><span>{c.btn || 'Hablemos'}</span></a></div>
      </Sube>
    </section>
  )
}

function dosTonos(t) {
  const m = t.match(/^(.{12,}?)(,\s| para | que | con )(.*)$/)
  return m ? `${m[1]}${m[2].trim() === ',' ? ',' : ''} <span>${m[2].trim() === ',' ? '' : m[2].trim() + ' '}${m[3]}</span>` : t
}

export function SoLogro({ b }) {
  return (
    <section className="so-logro">
      <p className="so-etq">{b.etq || 'Lo que logras'}</p>
      <Sube as="h2" className="so-h2 so-anim so-logro__frase" dangerouslySetInnerHTML={{ __html: dosTonos(b.resultado || '') }} />
      {b.lema && <Sube as="p" d={250} className="so-lema so-lema--grande">Better <em>{b.lema}</em><span>.</span></Sube>}
    </section>
  )
}

export function SoMuestra({ b }) {
  const alto = b.bento ? 0 : b.alto || (b.items.some((x) => x.r) ? 400 : 0), tira = !b.bento && (b.items.length > 3 || !!alto)
  const pista = useRef()
  const [sobra, setSobra] = useState(false)
  useEffect(() => { const e = pista.current, m = () => setSobra(e.scrollWidth > e.clientWidth + 20); m(); const o = new ResizeObserver(m); o.observe(e); return () => o.disconnect() }, [])
  const mover = (d) => pista.current.scrollBy({ left: d * pista.current.clientWidth * 0.7, behavior: 'smooth' })
  return (
    <section className={`so-muestra${tira ? ' so-muestra--tira' : ''}${b.vertical ? ' so-muestra--vertical' : ''}${alto ? ' so-muestra--alto' : ''}${b.bento ? ' so-muestra--bento' : ''}`} style={alto ? { '--alto': `${alto}px` } : undefined}>
      <div className="so-muestra__cab">
        <div><p className="so-etq">{b.etq || 'Trabajo real'}</p><Sube as="h2" className="so-h2 so-anim" dangerouslySetInnerHTML={{ __html: b.titulo }} /></div>
        {tira && sobra && <div className="so-muestra__fl"><button type="button" onClick={() => mover(-1)} aria-label="Anteriores"><svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" /></svg></button><button type="button" onClick={() => mover(1)} aria-label="Siguientes"><svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" /></svg></button></div>}
      </div>
      <div className="so-muestra__pista" ref={pista}>
        {b.items.map((x, i) => (
          <Sube as="a" key={x.src + i} d={Math.min(i, 4) * 70} className="so-muestra__pieza so-revela" href={x.href}>
            <span className="so-muestra__media" style={alto || b.bento ? { aspectRatio: x.r || '16/9' } : undefined}>{vid(x.src) ? <VideoVisto src={x.src} poster={x.poster} /> : <img src={x.src} alt="" loading="lazy" />}</span>
            <span className="so-muestra__pie"><b>{x.cliente}</b><span>{x.t}</span></span>
          </Sube>
        ))}
      </div>
    </section>
  )
}

export function SoFormatos({ b }) {
  return (
    <section className="so-formatos">
      <div><p className="so-etq">{b.etq || 'Dónde vive'}</p><Sube as="h2" className="so-h2 so-anim" dangerouslySetInnerHTML={{ __html: b.titulo }} /></div>
      <ul>{b.items.map(([t, d], i) => <Sube as="li" key={t} d={i * 50}><h3>{t}</h3><p>{d}</p></Sube>)}</ul>
    </section>
  )
}

export function SoIA({ b }) {
  return (
    <section className="so-ia">
      <Sube className="so-ia__card">
        <div className="so-ia__cab"><p className="so-etq">{b.etq || 'Cómo usamos la IA'}</p><h2 className="so-h2" dangerouslySetInnerHTML={{ __html: b.titulo }} />{b.p && <p className="so-ia__p">{b.p}</p>}</div>
        <ul>{b.items.map(([t, d]) => <li key={t}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z" /></svg><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </Sube>
    </section>
  )
}

export function SoProducto({ b }) {
  return (
    <section className="so-prod">
      <div className="so-prod__panel">
        <Sube className="so-prod__tx">
          {!b.sinB && <BLiquido id="work" />}
          <h2 className="so-h2" dangerouslySetInnerHTML={{ __html: b.titulo }} />
          <p className="so-prod__p">{b.p}</p>
          {b.puntos?.length > 0 && <ul>{b.puntos.map((t) => <li key={t}>{t}</li>)}</ul>}
        </Sube>
        <Sube d={120} className="so-prod__media"><div className="so-bwork"><BworkMaqueta /></div></Sube>
      </div>
    </section>
  )
}

export function SoProyectos({ b }) {
  const [f, setF] = useState(0)
  const lista = f ? b.casos.filter((c) => b.filtros[f - 1][1].includes(c.slug)) : b.casos
  return (
    <section className="so-proy">
      {b.tFiltros && <p className="so-etq">{b.tFiltros}</p>}
      <div className="so-proy__filtros" role="tablist">{[['Todos'], ...b.filtros].map(([n], i) => (
        <button key={n} type="button" role="tab" aria-selected={f === i} className={f === i ? 'on' : ''} onClick={() => setF(i)}>{n}<small>{i ? b.filtros[i - 1][1].length : b.casos.length}</small></button>
      ))}</div>
      <ul className="so-proy__grid">{lista.map((c, i) => (
        <Sube as="li" key={c.slug} d={(i % 3) * 60}>
          <a className="so-proy__card so-revela" href={c.href}>
            <span className="so-proy__media">{vid(c.video) ? <VideoVisto src={c.video} poster={c.img} /> : <img src={c.img} alt="" loading="lazy" />}</span>
            <span className="so-proy__tx"><b>{c.cliente}</b><span>{c.etiqueta}</span></span>
          </a>
        </Sube>
      ))}</ul>
    </section>
  )
}

export function SoTestimonio({ b }) {
  return (
    <section className="so-testi">
      <p className="so-etq">{b.etq || 'Lo que dice el cliente'}</p>
      <div className="so-testi__fila">{b.citas.map((c, i) => (
        <Sube as="blockquote" key={i} d={i * 80} className="so-testi__card">«{c.text}»<small>{[c.role, c.company].filter(Boolean).join(' · ')}</small></Sube>
      ))}</div>
    </section>
  )
}

export function SoTexto({ b }) {
  return (
    <section className="so-texto">
      <p className="so-etq">{b.etq}</p>
      {b.titulo && <Sube as="h2" className="so-h2 so-anim" dangerouslySetInnerHTML={{ __html: b.titulo }} />}
      <Sube as="p" d={120} className="so-texto__p">{b.p}</Sube>
    </section>
  )
}
