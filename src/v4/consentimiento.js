// Permiso de cookies. Google Analytics (medición) y el píxel de Meta (publicidad) solo cargan si la persona los acepta.
// La elección se guarda en localStorage con su fecha y vale 12 meses. Al cambiar algo importante de la política de
// cookies se sube VERSION y el aviso vuelve a salir.
const LLAVE = 'tinge-cookies', VERSION = 1, VIGENCIA = 365 * 24 * 60 * 60 * 1000
export const CAMBIO = 'tinge:cookies', ABRIR = 'tinge:cookies-abrir'
let enMemoria = null

export function permiso() {
  let p = enMemoria
  try { p = JSON.parse(localStorage.getItem(LLAVE)) || p } catch { /* sin almacenamiento */ }
  return p && p.v === VERSION && Date.now() - p.fecha < VIGENCIA ? p : null
}

// Borra las cookies de medición y publicidad en el dominio y en sus dominios de arriba
function borrarCookies(quitar) {
  const partes = location.hostname.split('.'), dominios = ['', ...partes.map((_, i) => partes.slice(i).join('.')).filter((d) => d.includes('.'))]
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter(quitar).forEach((n) => dominios.forEach((d) => {
    document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=.${d}` : ''}`
  }))
}

export function guardarPermiso({ medicion, publicidad }) {
  const antes = permiso(), p = { v: VERSION, fecha: Date.now(), medicion: !!medicion, publicidad: !!publicidad }
  enMemoria = p
  try { localStorage.setItem(LLAVE, JSON.stringify(p)) } catch { /* sin almacenamiento */ }
  const retira = antes && ((antes.medicion && !p.medicion) || (antes.publicidad && !p.publicidad))
  if (retira && !p.medicion) window['ga-disable-G-S4Y605DSRM'] = true // que no salga un último aviso al recargar
  if (!p.medicion) borrarCookies((n) => /^_ga/.test(n))
  if (!p.publicidad) borrarCookies((n) => /^_fb[pc]$/.test(n))
  // Si retira un permiso, la página se recarga para que los programas que ya estaban cargados dejen de funcionar
  if (retira) location.reload()
  else window.dispatchEvent(new Event(CAMBIO))
}

// Si la elección cambia en otra pestaña, esta la sigue
if (typeof window !== 'undefined') window.addEventListener('storage', (e) => {
  if (e.key !== LLAVE) return
  let antes = null; try { antes = JSON.parse(e.oldValue) } catch { /* sin valor anterior */ }
  const p = permiso()
  if (antes && ((antes.medicion && !p?.medicion) || (antes.publicidad && !p?.publicidad))) { enMemoria = null; location.reload() }
  else window.dispatchEvent(new Event(CAMBIO))
})

export const abrirCookies = (e) => { e?.preventDefault?.(); window.dispatchEvent(new Event(ABRIR)) }
