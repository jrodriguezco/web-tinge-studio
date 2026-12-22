// Web de TINGE (21-dic-2026). Rutas con #: #/ (portada) y #/<página> (servicios, soluciones, proyectos y caso-<slug>);
// las páginas están en sitios/tinge/paginas.json. Las rutas de antes siguen sirviendo: ver ALIAS y public/_redirects.
import { lazy, Suspense, useEffect, useState } from 'react'
import { ScrollTrigger, lenis } from './lab/scroll.js'
import Tinge, { existe } from './sitios/tinge/Tinge.jsx'
import Contacto from './sitios/tinge/Contacto.jsx'
import Legal from './sitios/tinge/Legal.jsx'
import AvisoCookies from './sitios/tinge/AvisoCookies.jsx'
import { LEGALES } from './sitios/tinge/legal-textos.js'
import { CODIGOS_ENLACE } from './sitios/orenza/codigos-enlace.js'
import { medirPagina, medirCaso, medirPrecios, medirContacto } from './medicion.js'
import './base.css'

const PreciosTinge = lazy(() => import('./sitios/orenza/Precios.jsx'))
const ALIAS = { 'tinge-final': '', 'tinge-casos': 'proyectos', contacto: '' }
const leer = () => location.hash.replace(/^#\/?/, '')

// Los precios no se muestran en la web. Solo los ve quien llega con el código de su enlace personal (?r=…).
function conCodigo() {
  const enHash = new URLSearchParams(location.hash.split('?')[1] || '').get('r')
  let guardado = null
  try { guardado = sessionStorage.getItem('tinge-precios-r') } catch { /* sin sesión */ }
  if (enHash && Object.hasOwn(CODIGOS_ENLACE, enHash)) { try { sessionStorage.setItem('tinge-precios-r', enHash) } catch { /* sin sesión */ } return true }
  return !!guardado && Object.hasOwn(CODIGOS_ENLACE, guardado)
}

// Clics de contacto (WhatsApp, correo, agenda) para GA4 y Meta, con los mismos nombres de la web anterior
function canalDe(href) {
  if (/wa\.me|whatsapp/.test(href)) return 'whatsapp'
  if (href.startsWith('mailto:')) return 'correo'
  if (/calendar\.app\.google|calendly/.test(href)) return 'agenda'
  return null
}

function resolver(ruta) {
  const limpia = ruta.split('?')[0].replace(/\/$/, '')
  if (limpia === 'tinge-precios' || limpia === 'precios') return conCodigo() ? 'tinge-precios' : 'como-trabajamos'
  if (limpia.startsWith('tinge-caso/')) { const c = `caso-${limpia.split('/')[1]}`; return existe(c) ? c : 'proyectos' }
  if (Object.hasOwn(LEGALES, limpia)) return limpia
  const slug = ALIAS[limpia] ?? limpia
  return existe(slug) ? slug : ''
}

export default function App() {
  const [ruta, setRuta] = useState(leer)
  useEffect(() => {
    const f = () => { setRuta(leer()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', f)
    const clic = (e) => { const a = e.target.closest?.('a[href]'); const c = a && canalDe(a.getAttribute('href')); if (c) medirContacto(c, leer().split('?')[0] || 'inicio') }
    document.addEventListener('click', clic, true)
    const dejar = medirPagina()
    return () => { dejar(); window.removeEventListener('hashchange', f); document.removeEventListener('click', clic, true) }
  }, [])
  const slug = resolver(ruta)
  useEffect(() => {
    lenis.scrollTo(0, { immediate: true }); requestAnimationFrame(() => ScrollTrigger.refresh())
    if (slug.startsWith('caso-')) medirCaso(slug.slice(5))
    if (slug === 'tinge-precios') medirPrecios('co')
  }, [slug])
  return (
    <>
      <AvisoCookies />
      {slug === 'tinge-precios' ? <Suspense fallback={null}><PreciosTinge /></Suspense> : LEGALES[slug] ? <Legal key={slug} slug={slug} /> : <Tinge key={slug} slug={slug} />}
      <Contacto />
    </>
  )
}
