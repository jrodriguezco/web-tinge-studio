import { useEffect, useRef, useState } from 'react'
import { Sube, Boton } from './Base.jsx'
import './soluciones.css'

const vid = (s) => /\.(mp4|webm)$/.test(s || '')
const H = ({ as = 'h2', className = '', html }) => <Sube as={as} className={`sol-h ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
const Fl = () => <svg className="sol-fl" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" /></svg>

const ICO = [
  'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
  'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  'M4 6h16M4 12h10M4 18h6',
  'M3 17l5-5 4 4 8-8M15 8h5v5',
  'M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3zM9 18h6m-5 3h4',
  'M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3',
  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
]
const Ico = ({ i }) => <span className="sol-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICO[i % ICO.length]} /></svg></span>

const DIB = [
  <><rect x="10" y="16" width="28" height="24" rx="2" /><path d="M16 16v-6h16v6M10 26h28" /></>,
  <><path d="M8 40V20l16-10 16 10v20" /><path d="M18 40V28h12v12" /></>,
  <><circle cx="24" cy="18" r="7" /><path d="M10 40c2-8 8-12 14-12s12 4 14 12" /></>,
  <><rect x="8" y="10" width="32" height="22" rx="2" /><path d="M18 38h12M24 32v6" /></>,
  <><path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" /></>,
  <><circle cx="16" cy="20" r="6" /><circle cx="32" cy="20" r="6" /><path d="M6 40c1-6 5-9 10-9s9 3 10 9M22 40c1-6 5-9 10-9s9 3 10 9" /></>,
]

export function SolPortada({ b, demo }) {
  const pista = useRef()
  useEffect(() => { const p = pista.current; if (p) p.scrollLeft = (p.scrollWidth - p.clientWidth) / 2 }, [])
  return (
    <section className="sol-portada">
      <div className="sol-portada__tx">
        <Sube as="p" className="sol-ey">{b.ey}</Sube>
        <H as="h1" className="sol-portada__h" html={b.titulo} />
        <Sube as="p" className="sol-portada__p" d={80}>{b.p}</Sube>
        <Sube d={140}><Boton onClick={demo}>Hablemos</Boton></Sube>
      </div>
      <div className="sol-tarjetas" ref={pista}>
        {b.tarjetas.map((t, i) => (
          <a key={t.href + i} className={`sol-tarjeta sol-tarjeta--${i % 5}`} href={t.href}>
            <span className="sol-tarjeta__media" style={t.r ? { aspectRatio: t.r } : undefined}>{t.video ? <video src={t.video} poster={t.img} autoPlay muted loop playsInline /> : <img src={t.img} alt="" loading="lazy" />}</span>
            <span className="sol-tarjeta__pie"><small>{t.cat}</small><b>{t.cliente}</b><span className="sol-tags">{t.tags.map((x) => <i key={x}>{x}</i>)}</span></span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function SolPanel({ b }) {
  return (
    <section className={`sol-panel sol-panel--${b.color || 'violeta'}`}>
      <div className="sol-panel__media">
        {b.capas ? (
          <div className="so-capas sol-capas" style={{ '--cap-esc': b.capas.escala || 1, '--cap-org': b.capas.origen || '50% 50%', ...(b.capas.tamB ? { '--cap-b': b.capas.tamB } : {}) }}>
            <img src={b.capas.fondo} alt="" loading="lazy" style={b.capas.pos ? { objectPosition: b.capas.pos } : undefined} />
            <span className="so-capas__t so-capas__t--a">{b.capas.arriba}</span>
            <span className="so-capas__t so-capas__t--b">{b.capas.abajo}</span>
            {b.capas.recorte && <img className="so-capas__recorte" src={b.capas.recorte} alt="" loading="lazy" />}
          </div>
        ) : <img src={b.img} alt="" loading="lazy" style={b.pos ? { objectPosition: b.pos } : undefined} />}
      </div>
      <div className="sol-panel__tx">
        <Sube as="p" className="sol-ey sol-ey--linea">{b.ey}</Sube>
        <H className="sol-panel__h" html={b.titulo} />
        {b.lead && <Sube as="p" className="sol-panel__lead" d={60}>{b.lead}</Sube>}
        <ul className="sol-panel__grid">
          {b.items.map(([t, d], i) => (
            <Sube as="li" key={t} d={i * 60}><Ico i={(b.ico0 || 0) + i} /><h3>{t}</h3><p>{d}</p></Sube>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function SolPestanas({ b }) {
  const [i, setI] = useState(0)
  const x = b.items[i]
  return (
    <section className="sol-pest">
      <Sube as="p" className="sol-ey">{b.ey}</Sube>
      <H className="sol-centro" html={b.titulo} />
      <div className="sol-pest__tabs" role="tablist">
        {b.items.map((y, k) => <button key={y.n} type="button" role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{y.n}</button>)}
      </div>
      <a className="sol-pest__card" href={x.href} key={x.n}>
        <img src={x.img} alt="" loading="lazy" />
        <span className="sol-pest__tx"><b dangerouslySetInnerHTML={{ __html: x.titulo || x.n }} /><span>{x.d}</span>{x.href && <i>Ver el servicio <Fl /></i>}</span>
      </a>
    </section>
  )
}

export function SolTipos({ b }) {
  return (
    <section className="sol-tipos">
      <Sube as="p" className="sol-ey">{b.ey}</Sube>
      <H className="sol-centro" html={b.titulo} />
      {b.p && <Sube as="p" className="sol-tipos__p" d={60}>{b.p}</Sube>}
      <ul className="sol-tipos__grid">
        {b.items.map(([t, d], i) => (
          <Sube as="li" key={t} d={(i % 3) * 70}><svg className="sol-dib" viewBox="0 0 48 48" aria-hidden="true">{DIB[i % DIB.length]}</svg><h3>{t}</h3><p>{d}</p></Sube>
        ))}
      </ul>
    </section>
  )
}

export function SolProceso({ b }) {
  return (
    <section className="sol-proc">
      <div className="sol-proc__a">
        <Sube as="p" className="sol-ey">{b.ey}</Sube>
        <H className="sol-proc__h" html={b.titulo} />
        {b.lead && <Sube as="p" className="sol-proc__lead" d={60}>{b.lead}</Sube>}
        {b.cifras?.length > 0 && <div className="sol-proc__cifras">{b.cifras.map((c) => (
          <a key={c.v + c.l} href={c.href}><b>{c.v}</b><span>{c.l}</span><i>Ver el caso <Fl /></i></a>
        ))}</div>}
      </div>
      <ol className="sol-proc__pasos">
        {b.pasos.map(([t, d], i) => (
          <Sube as="li" key={t} d={i * 70}><span className="sol-proc__n">{i + 1}</span><small>Paso {i + 1}</small><h3>{t}</h3><p>{d}</p></Sube>
        ))}
      </ol>
    </section>
  )
}

export function SolHistorias({ b }) {
  const cols = [[], []]
  b.items.forEach((x, i) => cols[i % 2].push(x))
  const soloCitas = b.items.every((x) => x.cita)
  return (
    <section className={`sol-hist${soloCitas ? ' sol-hist--citas' : ''}`}>
      <Sube as="p" className="sol-ey">{b.ey}</Sube>
      <H className="sol-centro" html={b.titulo} />
      <div className="sol-hist__grid">
        {cols.map((col, k) => (
          <div key={k} className={`sol-hist__col sol-hist__col--${k}`}>
            {col.map((x, i) => x.cita ? (
              <Sube as="a" key={i} className="sol-hist__card sol-hist__card--cita" href={x.href}>
                <p>«{x.cita}»</p><span><b>{x.autor}</b>{x.cliente}</span>
              </Sube>
            ) : (
              <Sube as="a" key={i} className={`sol-hist__card sol-hist__card--cifra sol-hist__card--${(i + k) % 3}`} href={x.href}>
                <b>{x.v}</b><p>{x.l}</p><i>{x.cliente} <Fl /></i>
              </Sube>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export function SolFaq({ b }) {
  const mitad = Math.ceil(b.preguntas.length / 2)
  return (
    <section className="sol-faq">
      <Sube as="p" className="sol-ey">Preguntas</Sube>
      <H className="sol-faq__h" html={b.titulo} />
      <div className="sol-faq__cols">
        {[b.preguntas.slice(0, mitad), b.preguntas.slice(mitad)].map((col, k) => (
          <div key={k}>{col.map(([q, a]) => (
            <details key={q} className="sol-faq__it"><summary>{q}<span aria-hidden="true" /></summary><p>{a}</p></details>
          ))}</div>
        ))}
      </div>
    </section>
  )
}
