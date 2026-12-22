import { useEffect } from 'react'
import { Cabecera, Marca, Pie } from './Base.jsx'
import { MARCA } from './marca.jsx'
import { abrirContacto } from './contacto.js'
import { abrirCookies } from '../../consentimiento.js'
import { bajarA } from '../orenza/navegar.js'
import { FECHA, LEGALES } from './legal-textos.js'
import './oscuro.css'
import './legal.css'

const Texto = ({ x }) => (Array.isArray(x) ? x.map((y, i) => (Array.isArray(y) ? <a key={i} href={y[1]}>{y[0]}</a> : y)) : x)
function Bloque({ b }) {
  if (b.l) return <ul>{b.l.map((x) => <li key={x}>{x}</li>)}</ul>
  if (b.t) { const [cab, ...filas] = b.t; return <div className="lg-tabla" tabIndex={0} role="region" aria-label="Tabla de cookies"><table><thead><tr>{cab.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{filas.map((f) => <tr key={f[0]}>{f.map((c, i) => <td key={i} data-t={cab[i]}>{c}</td>)}</tr>)}</tbody></table></div> }
  return <p><Texto x={b} /></p>
}

// Privacidad, términos y cookies
export default function Legal({ slug }) {
  const d = LEGALES[slug]
  useEffect(() => { document.title = `${d.titulo} · TINGE` }, [d])
  useEffect(() => { const h = document.documentElement, b = document.body, a = [h.style.background, b.style.background]; h.classList.add('ss-html'); h.style.background = b.style.background = '#212126'; return () => { h.classList.remove('ss-html'); h.style.background = a[0]; b.style.background = a[1] } }, [])
  return (
    <Marca.Provider value={MARCA}>
      <div className="ss so">
        <Cabecera demo={abrirContacto} />
        <main className="lg">
          <header className="lg__cab"><h1>{d.titulo}</h1><p>{d.entrada}</p><p className="lg__f">Vigente desde el {FECHA}</p>
            {d.boton && <button type="button" className="ss-btn ss-btn--chico" onClick={abrirCookies}><span>Configurar cookies</span></button>}</header>
          <nav className="lg__ind" aria-label="Contenido">{d.secciones.map(([t], i) => <a key={t} href={`#lg-${i}`} onClick={(e) => { e.preventDefault(); bajarA(`lg-${i}`) }}>{t}</a>)}</nav>
          <div className="lg__txt">{d.secciones.map(([t, ...bs], i) => <section key={t} id={`lg-${i}`}><h2>{t}</h2>{bs.map((b, j) => <Bloque key={j} b={b} />)}</section>)}</div>
        </main>
        <Pie />
      </div>
    </Marca.Provider>
  )
}
