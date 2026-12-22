import { useEffect } from 'react'
import { Marca } from './Base.jsx'
import Inicio from './Base.jsx'
import Pagina from './Paginas.jsx'
import { MARCA } from './marca.jsx'
import PAGINAS from './paginas.json'
import './oscuro.css'

export const existe = (slug) => slug === '' || Object.hasOwn(PAGINAS, slug)

// Web de TINGE: la portada (slug vacío) y las páginas de servicios, soluciones y casos de paginas.json
export default function Tinge({ slug = '' }) {
  const p = PAGINAS[slug]
  useEffect(() => { document.title = p ? `${p.titulo} · TINGE` : 'TINGE · Better Business' }, [p])
  useEffect(() => { const h = document.documentElement, b = document.body, a = [h.style.background, b.style.background]; h.style.background = b.style.background = '#212126'; return () => { h.style.background = a[0]; b.style.background = a[1] } }, [])
  return <Marca.Provider value={MARCA}>{p ? <Pagina key={slug} bloques={p.bloques} clase="so" /> : <Inicio clase="so" />}</Marca.Provider>
}
