// Medición de la web: Google Analytics 4 y píxel de Meta, con los mismos eventos.
//
// GA4: propiedad «Tinge Studio» (cuenta 399869952, propiedad 543975566),
//   flujo web «Pagina Tinge Studio» de https://tingestudio.co, revisada el
//   10-dic-2026. La etiqueta se carga aquí (ga4) y cuenta sola las vistas
//   de página (carga y cambios de URL, medición mejorada). Aquí se mandan los
//   demás eventos.
// Meta: «Píxel web TINGE» (1472674947664510). La app manda el PageView de la
//   carga de la página; los cambios de ruta los cuenta el píxel solo (escucha
//   el historial del navegador). Probado en la vista previa del 10-dic-2026:
//   un PageView mandado a mano después del primero, Meta no lo envía.
// Fuera del sitio real cada evento se anota en la consola como «[medición] …».
//
// Eventos (GA4 · Meta):
//   vista de página    page_view (automático) · PageView
//   vista de caso      ver_caso {caso}      · ViewContent {content_name: caso, content_category: 'caso'}
//   vista de precios   ver_precios {pais}   · ViewContent {content_name: 'precios', content_category: pais}
//   clic de contacto   clic_contacto {canal, pagina, pais?} · Contact {content_name: canal, content_category: pagina}
//     canal: whatsapp | agenda | contacto | cotizar | correo
//   formulario enviado generate_lead {origen} · Lead {content_name: origen}

import { CAMBIO, permiso } from './consentimiento.js'

export const GA4_ID = 'G-S4Y605DSRM'
// «Píxel web TINGE», portafolio TINGE 2.0 (creado por Jonathan el 10-dic-2026).
export const PIXEL_ID = '1472674947664510'

// Solo se mide en el sitio real y en las vistas previas de Netlify (la misma
// regla que index.html usa para GA4). En local cada evento se anota en la
// consola y no se manda nada a Google ni a Meta.
const MEDIR = typeof window !== 'undefined' &&
  /(^|\.)tingestudio\.co$|\.netlify\.app$/.test(window.location.hostname)

let pixelListo = false
let gaListo = false

// GA4 (la etiqueta oficial de Google). Cuenta sola las vistas de página: carga y cambios de URL.
function ga4() {
  if (gaListo) return
  gaListo = true
  window.gtag('js', new Date())
  window.gtag('config', GA4_ID)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`
  document.head.appendChild(s)
}

function pixel() {
  if (pixelListo) return true
  if (!PIXEL_ID || typeof window === 'undefined') return false
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', PIXEL_ID)
  pixelListo = true
  return true
}

function enviar(ga, meta) {
  // Fuera del sitio real solo se anota en la consola.
  if (!MEDIR) {
    console.info('[medición]', ga ? ga[0] : '(GA4: vista automática)', ga ? ga[1] || {} : {}, '· Meta:', meta[0], meta[1] || {})
    return
  }
  if (typeof window === 'undefined') return
  // Sin permiso de la persona no se carga ni se manda nada
  const p = permiso()
  if (p?.medicion && ga) { ga4(); window.gtag('event', ga[0], ga[1] || {}) }
  if (p?.publicidad && pixel()) {
    if (meta[1]) window.fbq('track', meta[0], meta[1])
    else window.fbq('track', meta[0])
  }
}

// Vista de la primera página para Meta (una vez por carga). En GA4 la cuenta
// la medición mejorada.
let paginaMeta = false
export function medirPagina() {
  const ver = () => {
    const p = permiso()
    if (MEDIR && p?.medicion) ga4()
    if (!MEDIR || (p?.publicidad && !paginaMeta)) { paginaMeta = true; enviar(null, ['PageView']) }
  }
  ver()
  // Si acepta más tarde, se cuenta la página en la que está
  window.addEventListener(CAMBIO, ver)
  return () => window.removeEventListener(CAMBIO, ver)
}

export function medirCaso(caso) {
  enviar(['ver_caso', { caso }], ['ViewContent', { content_name: caso, content_category: 'caso' }])
}

export function medirPrecios(pais) {
  enviar(['ver_precios', { pais }], ['ViewContent', { content_name: 'precios', content_category: pais }])
}

export function medirContacto(canal, pagina, pais) {
  const ga = { canal, pagina }
  if (pais) ga.pais = pais
  enviar(['clic_contacto', ga], ['Contact', { content_name: canal, content_category: pagina }])
}

export function medirLead(origen) {
  enviar(['generate_lead', { origen }], ['Lead', { content_name: origen }])
}

// Clasifica un enlace o botón como canal de contacto (o null si no lo es).
export function canalDe(el) {
  if (el.dataset && el.dataset.medir) return el.dataset.medir
  const href = el.getAttribute && el.getAttribute('href')
  if (!href) return null
  if (href.includes('wa.me/') || href.includes('whatsapp')) return 'whatsapp'
  if (href.includes('calendar.app.google') || href.includes('calendly')) return 'agenda'
  if (href.startsWith('mailto:')) return 'correo'
  if (href === '/contact' || href.startsWith('/contact#') || href.startsWith('/contact?')) return 'contacto'
  return null
}
