import { useEffect, useRef, useState } from 'react'
import { medirLead } from '../../medicion.js'
import { CONTACTO } from '../orenza/navegar.js'
import './contacto.css'
import { FECHA } from './legal-textos.js'
import { EVENTO, enviarContacto, paginaActual } from './contacto.js'

const AUTORIZA = `Sí, política del ${FECHA}`

function Ventana({ cerrar }) {
  const caja = useRef(), [estado, setEstado] = useState('listo') // listo | enviando | ok | error
  // Diálogo accesible: el foco entra al formulario, queda atrapado y vuelve al botón al cerrar
  useEffect(() => {
    const antes = document.activeElement
    caja.current?.querySelector('input:not([tabindex="-1"])')?.focus()
    const k = (e) => {
      if (e.key === 'Escape') return cerrar()
      if (e.key !== 'Tab') return
      if (!caja.current.contains(document.activeElement)) { e.preventDefault(); caja.current.querySelector('button').focus(); return }
      const f = [...caja.current.querySelectorAll('button, input:not([tabindex="-1"]), select, textarea, a[href]')], i = f.indexOf(document.activeElement)
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
    }
    addEventListener('keydown', k); return () => { removeEventListener('keydown', k); antes?.focus?.() }
  }, [])
  useEffect(() => { if (estado === 'ok' || estado === 'error') { const b = caja.current?.querySelector('.ss-demo__pie button'); b?.focus(); b?.scrollIntoView({ block: 'nearest' }) } }, [estado])
  const enviar = async (e) => {
    e.preventDefault()
    if (estado === 'enviando') return
    const d = Object.fromEntries(new FormData(e.currentTarget)), origen = paginaActual()
    if (d['bot-field']) return setEstado('ok')
    setEstado('enviando')
    try { await enviarContacto({ ...d, origen }); setEstado('ok'); medirLead(origen) } catch { setEstado('error') }
  }
  return (
    <div className="ss so ss-demo-raiz">
      <div className="ss-demo" onClick={(e) => { if (e.target === e.currentTarget && estado !== 'enviando') cerrar() }} data-lenis-prevent>
        <div ref={caja} className="ss-demo__c" role="dialog" aria-modal="true" aria-labelledby="ss-demo-t">
          <button type="button" className="ss-demo__x" aria-label="Cerrar" onClick={cerrar}>×</button>
          {estado === 'ok' ? (
            <div role="status">
              <h3 id="ss-demo-t">Recibido. <em>Gracias por escribirnos.</em></h3>
              <p className="ss-demo__ok">Te contactamos muy pronto.</p>
              <div className="ss-demo__pie ss-demo__pie--ok"><button type="button" className="ss-btn ss-btn--chico" onClick={cerrar}><span>Cerrar</span></button></div>
            </div>
          ) : (
            <form name="Contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={enviar}>
              <h3 id="ss-demo-t">Hablemos de <em>tu próximo reto</em></h3>
              <p className="ss-demo__trampa" aria-hidden="true"><label>No llenar este campo<input type="text" name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
              <div className="ss-demo__g">
                <label>Nombre<input name="nombre-completo" placeholder="Tu nombre" autoComplete="name" required /></label>
                <label>Correo de empresa<input type="email" name="correo" placeholder="tu@empresa.com" autoComplete="email" required /></label>
                <label>Empresa<input name="empresa" placeholder="Nombre de tu empresa" autoComplete="organization" /></label>
                <label>Tamaño de la empresa<select name="tamano" defaultValue=""><option value="">Elige el tamaño</option><option>1-50 personas</option><option>51-200 personas</option><option>201-1000 personas</option><option>Más de 1000 personas</option></select></label>
                <label className="ss-demo__todo">Qué necesitas resolver<textarea name="mensaje" rows="3" placeholder="Cuéntanos qué necesitas y para cuándo" /></label>
              </div>
              <label className="ss-demo__aut"><input type="checkbox" name="autorizacion" value={AUTORIZA} required /><span>Autorizo a TINGE S.A.S. a usar mis datos para responderme y dar seguimiento a mi solicitud, y a guardarlos o procesarlos fuera de Colombia, según su <a href="#/privacidad" target="_blank" rel="noreferrer">política de tratamiento de datos</a>. Puedo conocerlos, corregirlos o pedir que los borren en {CONTACTO.correo}.</span></label>
              {estado === 'error' && <p className="ss-demo__error" role="alert">No se pudo enviar. Inténtalo de nuevo o escríbenos a <a href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a>.</p>}
              <div className="ss-demo__pie"><button type="submit" className="ss-btn ss-btn--chico" disabled={estado === 'enviando'}><span>{estado === 'enviando' ? 'Enviando…' : 'Enviar'}</span></button></div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Contacto() {
  const [abierto, setAbierto] = useState(false)
  useEffect(() => {
    const abrir = () => setAbierto(true), ver = () => { if (/^#\/contacto\b/.test(location.hash)) setAbierto(true) }
    ver(); addEventListener(EVENTO, abrir); addEventListener('hashchange', ver)
    return () => { removeEventListener(EVENTO, abrir); removeEventListener('hashchange', ver) }
  }, [])
  // Al cerrar desde #/contacto se vuelve a la portada, para que el enlace pueda abrirla otra vez
  const cerrar = () => { setAbierto(false); if (/^#\/contacto\b/.test(location.hash)) location.hash = '#/' }
  return abierto ? <Ventana cerrar={cerrar} /> : null
}

// Suscripción del pie: el mismo formulario de Netlify, con origen «suscripción»
export function Suscripcion() {
  const [estado, setEstado] = useState('listo')
  const enviar = async (e) => {
    e.preventDefault()
    if (estado === 'enviando' || estado === 'ok') return
    const d = Object.fromEntries(new FormData(e.currentTarget))
    if (d['bot-field']) return setEstado('ok')
    setEstado('enviando')
    try { await enviarContacto({ ...d, mensaje: 'Quiere recibir las ideas de TINGE por correo.', origen: 'suscripción', autorizacion: `Al suscribirse, política del ${FECHA}` }); setEstado('ok'); medirLead('suscripción') } catch { setEstado('error') }
  }
  return (
    <>
      <form name="Contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={enviar}>
        <span className="ss-demo__trampa" aria-hidden="true"><input type="text" name="bot-field" tabIndex={-1} autoComplete="off" /></span>
        <input type="email" name="correo" required placeholder="Tu correo" aria-label="Tu correo" />
        <button className="ss-btn" type="submit" disabled={estado === 'enviando'}><span>{{ listo: 'Suscribirme', enviando: 'Enviando…', ok: '¡Listo! Te escribiremos', error: 'Intentar de nuevo' }[estado]}</span></button>
      </form>
      <p className="ss-pie__aut">Al suscribirte nos autorizas a escribirte y a guardar tu correo, también fuera de Colombia, según la <a href="#/privacidad">política de tratamiento de datos</a>. Para salirte, escríbenos a {CONTACTO.correo}.</p>
      {estado === 'error' && <p className="ss-demo__error" role="alert">No se pudo enviar. Inténtalo de nuevo o escríbenos a {CONTACTO.correo}.</p>}
    </>
  )
}
