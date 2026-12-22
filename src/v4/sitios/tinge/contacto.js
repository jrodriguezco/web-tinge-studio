// Abre la ventana «Hablemos» desde cualquier página. La escucha Contacto.jsx, que App.jsx deja montado una sola vez.
export const EVENTO = 'tinge:contacto'
export function abrirContacto(e) {
  if (e?.metaKey || e?.ctrlKey) return
  e?.preventDefault?.()
  window.dispatchEvent(new Event(EVENTO))
}

// Envío a Netlify Forms (formulario «Contact», declarado en index.html). Netlify avisa por correo de cada envío.
// Todo campo nuevo se declara también en index.html o Netlify lo descarta.
export async function enviarContacto(campos) {
  const r = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': 'Contact', ...campos }).toString(),
  })
  if (!r.ok) throw new Error(`Netlify respondió ${r.status}`)
}
export const paginaActual = () => location.hash.replace(/^#\/?/, '').split('?')[0].replace(/^contacto$/, '') || 'inicio'
