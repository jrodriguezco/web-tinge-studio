import { useEffect, useState } from 'react'
import { SoCaso, SoCierre, SoFormatos, SoIA, SoIncluye, SoLogro, SoMuestra, SoPasos, SoProducto, SoProyectos, SoReto, SoTestimonio, SoTexto } from './SoBloques.jsx'
import { SolFaq, SolHistorias, SolPanel, SolPestanas, SolPortada, SolProceso, SolTipos } from './SoSoluciones.jsx'
import { Boton, Sube, Cabecera, Pie, useVisto } from './Base.jsx'
import { abrirContacto } from './contacto.js'
import './paginas.css'

const osc = (b, porDefecto = false) => (b.bg ? b.oscuro : porDefecto) ? ' sv-oscura' : ''

const Titulo = ({ html, as: T = 'h2', className = 'ss-h2' }) => {
  const limpio = (html || '').replace(/([a-z0-9,])<em>/gi, '$1 <em>').replace(/<\/em>([a-z0-9])/gi, '</em> $1').replace(/([?!.])([A-Z])/g, '$1 $2')
  const partes = limpio.split(/(<em>.*?<\/em>)/)
  return <T className={className}>{partes.map((p, i) => p.startsWith('<em>') ? <em key={i} className="sv-em">{p.slice(4, -5)}</em> : p)}</T>
}
const Media = ({ m, poster, className }) => {
  if (!m || !m.src) return null
  return (m.t === 'v' || m.mt === 'v') && !/\.(jpe?g|png|webp|avif|gif)$/i.test(m.src)
    ? <video className={className} src={m.src} poster={(poster || m.poster) ? poster || m.poster : undefined} autoPlay muted loop playsInline />
    : <img className={className} src={m.src} alt="" loading="lazy" />
}
const Cabeza = ({ b, centro, sinTitulo }) => (
  <div className={`sv-cabeza${centro ? ' sv-centro' : ''}`}>
    {b.ey && <Sube className="ss-eyebrow">{b.ey}</Sube>}
    {!sinTitulo && b.titulo && <Sube d={80}><Titulo html={b.titulo} /></Sube>}
    {b.intro && <Sube as="p" className="ss-p sv-intro" d={140}>{b.intro}</Sube>}
  </div>
)

function Portada({ b, demo }) {
  const pos = b.pos ? { objectPosition: b.pos } : undefined
  const fondo = b.fondo && (/\.(mp4|webm)$/.test(b.fondo) ? <video className="sv-portada__fondo" style={pos} src={b.fondo} poster={b.fondoPoster ? b.fondoPoster : undefined} autoPlay muted loop playsInline /> : <img className="sv-portada__fondo" style={pos} src={b.fondo} alt="" />)
  if (b.fondoAbajo) return (
    <section className="sv-portada sv-portada--abajo" style={{ background: b.bg || '#0A211F' }}>
      <div className="sv-portada__fila">
        <div><p className="ss-eyebrow">{b.ey}</p><Titulo html={b.titulo} as="h1" className="sv-h1" /></div>
        <div><p className="sv-portada__p">{b.p}</p><div className="sv-portada__btns"><Boton lima chico onClick={demo}>{b.btns[0] || 'Hablemos'}</Boton></div></div>
      </div>
      {fondo}
    </section>
  )
  return (
    <section className={`sv-portada${b.der ? ' sv-portada--der' : ''}${b.corta ? ' sv-portada--corta' : ''}`} style={{ background: b.bg || '#2A4E45' }}>
      {b.bruma && b.fondo && !/\.(mp4|webm)$/.test(b.fondo) && <img className="sv-portada__bruma" src={b.fondo} alt="" aria-hidden="true" />}
      {fondo}
      <div className="sv-portada__tx">
        <p className="ss-eyebrow">{b.ey}</p>
        <Titulo html={b.titulo} as="h1" className={`sv-h1${b.h1 ? ` sv-h1--${b.h1}` : ''}`} />
        {b.lema && <p className="so-lema">Better <em>{b.lema}</em><span>.</span></p>}
        <p className="sv-portada__p">{b.p}</p>
        <div className="sv-portada__btns">{(b.btns.length ? b.btns : ['Hablemos']).slice(0, 1).map((t) => <Boton key={t} lima onClick={demo}>{t}</Boton>)}</div>
      </div>
      {b.chips.length > 0 && (
        <div className="sv-chips"><div>{[...b.chips, ...b.chips].map((c, i) => <span key={i} className="sv-chip">{c.img && <img src={c.img} alt="" />}{c.t}</span>)}</div></div>
      )}
    </section>
  )
}

const Logos = ({ b }) => (
  <section className={`sv-logos${osc(b)}`} style={{ background: b.bg || undefined }}>
    {b.frase ? <p className="sv-frase sv-centro">{b.frase}</p> : <p className="ss-eyebrow sv-centro">{b.rotulo}</p>}
    <div className="ss-cinta"><div>{[...(b.logos), ...(b.logos)].map((s, k) => <img key={k} src={s} alt="" />)}</div></div>
  </section>
)

function Contador({ v }) {
  const [ref, visto] = useVisto('-15% 0px'), [x, setX] = useState(0)
  const m = v.match(/^([^\d]*)([\d.,]+)(.*)$/)
  const num = m ? parseFloat(m[2].replace(/,/g, '')) : 0, dec = m && m[2].includes('.') ? m[2].split('.')[1].length : 0
  useEffect(() => {
    if (!visto || !m) return
    let t0; const f = (t) => { t0 ??= t; const p = Math.min(1, (t - t0) / 1400); setX(num * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f) }
    requestAnimationFrame(f)
  }, [visto])
  return <b ref={ref}>{m ? `${m[1]}${x.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}${m[3]}` : v}</b>
}
const Cifras = ({ b }) => (
  <section className={`sv-cifras${osc(b)}`} style={{ background: b.bg || undefined }}>
    <Cabeza b={b} centro />
    <div className="sv-cifras__fila">{b.stats.map((s, i) => <Sube key={i} d={i * 90}><Contador v={s.v} /><span>{s.l}</span></Sube>)}</div>
  </section>
)

function Faq({ b }) {
  const [on, setOn] = useState(null)
  const mitad = Math.ceil(b.preguntas.length / 2)
  return (
    <section className={`sv-faq${osc(b)}${b.ey ? ' sv-faq--una' : ''}`} style={{ background: b.bg || undefined }}>
      {b.ey && <p className="ss-eyebrow">{b.ey}</p>}
      <Titulo html={b.titulo} className={b.ey ? 'ss-h2' : 'ss-h2 sv-centro'} />
      <div className="sv-faq__cols">{(b.ey ? [b.preguntas] : [b.preguntas.slice(0, mitad), b.preguntas.slice(mitad)]).map((col, k) => (
        <div key={k}>{col.map((x, i) => {
          const id = `${k}-${i}`
          return (
            <div key={id} className={`sv-preg${on === id ? ' on' : ''}`}>
              <button aria-expanded={on === id} onClick={() => setOn(on === id ? null : id)}><span>{x.q}</span><i /></button>
              <div className="sv-preg__r"><p>{x.a}</p></div>
            </div>
          )
        })}</div>
      ))}</div>
    </section>
  )
}

const BLOQUES = { cifras: Cifras, faq: Faq, logos: Logos, portada: Portada, soCaso: SoCaso, soCierre: SoCierre, soFormatos: SoFormatos, soIA: SoIA, soIncluye: SoIncluye, soLogro: SoLogro, soMuestra: SoMuestra, soPasos: SoPasos, soProducto: SoProducto, soProyectos: SoProyectos, soReto: SoReto, soTestimonio: SoTestimonio, soTexto: SoTexto, solFaq: SolFaq, solHistorias: SolHistorias, solPanel: SolPanel, solPestanas: SolPestanas, solPortada: SolPortada, solProceso: SolProceso, solTipos: SolTipos }

const temaDe = (b) => (b?.bg && !b.oscuro ? 'claro' : 'oscuro')

export default function Pagina({ bloques, clase = '' }) {
  return (
    <div className={`ss sv ${clase}`}>
      <Cabecera demo={abrirContacto} tema={temaDe(bloques[0])} />
      <main>{bloques.map((b, i) => { const B = BLOQUES[b.tipo]; return B ? <B key={i} b={b} demo={abrirContacto} /> : null })}</main>
      <Pie />
    </div>
  )
}
