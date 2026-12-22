import { useEffect, useRef, useState } from 'react'
import { ABRIR, CAMBIO, guardarPermiso, permiso } from '../../consentimiento.js'
import './legal.css'

// Aviso de cookies: aceptar y rechazar pesan lo mismo. No tapa la página ni bloquea la lectura.
export default function AvisoCookies() {
  const [abierto, setAbierto] = useState(() => !permiso()), [elegir, setElegir] = useState(false), caja = useRef(), volver = useRef()
  useEffect(() => {
    const abrir = () => { volver.current = document.activeElement; setElegir(true); setAbierto(true); requestAnimationFrame(() => caja.current?.focus()) }
    const otra = () => { if (permiso()) setAbierto(false) } // la eligió en otra pestaña
    addEventListener(ABRIR, abrir); addEventListener(CAMBIO, otra); return () => { removeEventListener(ABRIR, abrir); removeEventListener(CAMBIO, otra) }
  }, [])
  if (!abierto) return null
  const cerrar = () => { setAbierto(false); setElegir(false); volver.current?.focus?.(); volver.current = null }
  const decidir = (medicion, publicidad) => { cerrar(); guardarPermiso({ medicion, publicidad }) }
  const p = permiso() || {}
  const guardar = (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); decidir(f.has('medicion'), f.has('publicidad')) }
  return (
    <div className="ss so ck-raiz">
      <form className="ck" ref={caja} tabIndex={-1} role="region" aria-label="Aviso de cookies" onSubmit={guardar} onKeyDown={(e) => { if (e.key === 'Escape' && permiso()) cerrar() }}>
        <p className="ck__t">Cookies</p>
        <p className="ck__p">Con tu permiso, Google y Meta usan cookies para medir las visitas y nuestros anuncios. Reciben datos de tu visita, también fuera de Colombia. <a href="#/cookies">Ver la política de cookies</a></p>
        {elegir && (
          <div className="ck__op">
            <label><input type="checkbox" checked disabled readOnly /><span><b>Necesarias</b> Hacen que la web funcione y recuerdan esta elección.</span></label>
            <label><input type="checkbox" name="medicion" defaultChecked={!!p.medicion} /><span><b>Medición</b> Google Analytics: qué se visita y qué se toca.</span></label>
            <label><input type="checkbox" name="publicidad" defaultChecked={!!p.publicidad} /><span><b>Publicidad</b> Píxel de Meta: cómo funcionan nuestros anuncios.</span></label>
          </div>
        )}
        <div className="ck__b">
          <button type="button" onClick={() => decidir(true, true)}>Aceptar</button>
          <button type="button" onClick={() => decidir(false, false)}>Rechazar</button>
          {elegir ? <button key="guardar" type="submit" className="ck__s">Guardar mi elección</button> : <button key="elegir" type="button" className="ck__s" onClick={() => { setElegir(true); requestAnimationFrame(() => caja.current?.querySelector('[name=medicion]')?.focus()) }}>Elegir cuáles</button>}
        </div>
      </form>
    </div>
  )
}
