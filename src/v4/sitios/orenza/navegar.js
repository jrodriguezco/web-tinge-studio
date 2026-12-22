import { lenis } from '../../lab/scroll.js'
import { abrirContacto } from '../tinge/contacto.js'

// Navegación de la web de TINGE (14-dic). El menú y los botones llevan a una página (#/ruta) o a una sección de la
// página principal (ancla). Si la sección está en otra página, se guarda el ancla y se baja al llegar.
export const CONTACTO = { correo: 'team@tingestudio.co', instagram: 'https://www.instagram.com/tingestudio', linkedin: 'https://www.linkedin.com/company/tingestudio', whatsapp: 'https://wa.me/573167224507' }   // datos de web-tinge-studio
export const DESTINOS = {
  Inicio: ['', null], Proyectos: ['proyectos', null], Servicios: ['', 'servicios'],
  Nosotros: ['nosotros', null], Precios: ['tinge-precios', null], Ideas: ['', null], Contacto: ['contacto', null],
}
// Menú de arriba (14-dic, v2): en el orden en que aparecen en la página, para que la píldora avance al bajar.
// «Inicio» lo hace el logo, «Contacto» el botón «Hablemos» y la suscripción («Ideas») vive en el pie.
export const MENU = ['Nosotros', 'Proyectos', 'Servicios']
// Sección de la página principal que enciende cada botón del menú al pasar por ella
export const SECCION_MENU = { Nosotros: 'nosotros', Proyectos: 'proyectos', Servicios: 'servicios' }
const rutaActual = () => location.hash.replace('#/', '')
export function bajarA(id) { const el = document.getElementById(id); if (el) lenis.scrollTo(el, { offset: -96, duration: 1.4 }) }
export function ir(ruta, ancla) {
  if (ruta === 'contacto') return abrirContacto()   // la ventana se abre encima, sin salir de la página
  const actual = rutaActual(), misma = actual === ruta || (ruta === 'tinge-final' && actual === 'orenza-tinge')
  if (misma) { ancla ? bajarA(ancla) : lenis.scrollTo(0, { duration: 1.2 }); return }
  if (ancla) try { sessionStorage.setItem('tinge-ancla', ancla) } catch { /* sin almacenamiento */ }
  location.hash = '#/' + ruta
}
export function anclaPendiente() {
  let a = null
  try { a = sessionStorage.getItem('tinge-ancla'); sessionStorage.removeItem('tinge-ancla') } catch { /* sin almacenamiento */ }
  if (a) setTimeout(() => bajarA(a), 800)
}
// Atajo para un enlace: href real (se puede abrir en otra pestaña) y navegación suave al hacer clic
export const enlace = (ruta, ancla) => ({ href: `#/${ruta}`, onClick: (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); ir(ruta, ancla) } })
