import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lab/scroll.js'
import { registrar } from '../../lab/registro.js'
import '../dhnn/04-testimonios/testimonios.css'
import { enlace } from './navegar.js'

// Servicios en tarjetas apiladas (la sección de testimonios de dhnn, misma mecánica: flechas, arrastre con
// rebote, trackpad de lado, cascada de 0,1 por tarjeta). Contenido real de la web de TINGE:
// ícono B. de cada servicio: producto del ecosistema B. del Plan GENERAL TINGE 2027 que le corresponde.
// títulos y descripciones de es.json (home.service1-3) y de los casos de projectCases.js (Warner, Bimbo, IKIS).
const W = ''
// 14-dic: las 5 capacidades actuales del Plan GENERAL TINGE 2027 (pestaña Capacidades), con la fórmula de Comunicación:
// el problema (en la voz del cliente) y lo que hacemos, en corto. El lema va en inglés con «Better …» (como la portada). Productos B. que alimenta cada una y casos de la
// trayectoria del Plan (sin Crunchyroll, que es propuesta, ni B.work como caso).
const ITEMS = [
  { titulo: 'Estrategia', lema: 'Better thinking.', problema: 'Inviertes en acciones sin claridad sobre qué resolver.', solucion: 'Diagnosticamos, investigamos y definimos la dirección antes de ejecutar.', productos: ['strategy', 'brand', 'launch'], casos: 'Warner Channel · Promitec', c: 'dec' },
  { titulo: 'Creatividad', lema: 'Better creativity.', problema: 'Tu marca necesita diferenciarse y comunicar con consistencia.', solucion: 'Branding, campañas, motion, 3D y experiencias digitales que conectan.', productos: ['brand', 'content', 'studio', 'launch', 'digital'], casos: 'Warner Channel · Bimbo Artesano · Marinela IKIS', c: 'cre' },
  { titulo: 'Tecnología', lema: 'Better technology.', problema: 'Herramientas desconectadas y tareas manuales frenan a tu equipo.', solucion: 'Diseñamos y desarrollamos software, integraciones, automatización e IA.', productos: ['digital', 'build', 'automate', 'hub', 'work'], casos: 'Marinela IKIS · Equirent', c: 'aut' },
  { titulo: 'Diseño de sistemas', lema: 'Better systems.', problema: 'Cada material o proceso se vuelve a hacer desde cero.', solucion: 'Creamos toolkits, bibliotecas y estructuras modulares que se reutilizan.', productos: ['hub', 'flow', 'brand', 'work'], casos: 'Warner Channel · Bimbo Artesano', c: 'sys' },
  { titulo: 'Operaciones', lema: 'Better operations.', problema: 'Necesitas más capacidad sin crecer en estructura ni costos.', solucion: 'Gestionamos equipos, procesos y producción para escalar con consistencia.', productos: ['studio', 'flow', 'work'], casos: 'Warner Channel', c: 'opt' },
]
// Colores del Plan (Comunicación › Dirección visual y Capacidades): Decidir, Crear, Automatizar, Sistemas, Optimizar.
const C = { dec: '#80A5FF', cre: '#AD95FF', aut: '#BDEB55', sys: '#52D6CC', opt: '#FFAD44' }
// Territorio de cada producto B. en el catálogo del Plan
const TERR = { strategy: 'dec', brand: 'cre', content: 'cre', studio: 'cre', launch: 'cre', digital: 'cre', work: 'opt', flow: 'opt', hub: 'opt', automate: 'aut', build: 'aut' }
const N = ITEMS.length

export default function ServiciosApilados() {
  const sec = useRef(), stage = useRef(), prev = useRef(), next = useRef()
  const cards = useRef([])

  useLayoutEffect(() => {
    const w = cards.current.filter(Boolean)
    if (!w.length) return
    const I = 2 // tarjetas visibles enteras
    let L, R, z, B, oe, A = { value: 0 }, D = 0, O, M
    const mide = (v) => { const d = document.createElement('div'); d.style.cssText = `position:absolute;visibility:hidden;width:var(${v})`; stage.current.appendChild(d); const r = d.offsetWidth; d.remove(); return r }
    const medir = () => {
      oe = stage.current.clientWidth; R = w[0].offsetWidth; z = mide('--gap'); B = mide('--peek'); L = mide('--slot')
      w.forEach((e) => (e.style.height = '')); const alto = Math.max(...w.map((e) => e.offsetHeight)); w.forEach((e) => (e.style.height = `${alto}px`))
      stage.current.style.height = `${alto}px`
    }
    const paginas = () => Math.max(1, w.length - I + 1)
    // Dónde va la tarjeta "e" cuando la página es "t"
    const H = (e, t) => { const n = e - t; return n >= 0 && n < I ? L + n * (R + z) : n >= I ? oe + z + (n - I) * (R + z) : L - Math.min(-n, 3) * B }
    const curva = gsap.parseEase('power2.inOut')
    const U = (e) => {
      const t = e * (paginas() - 1), n = Math.min(Math.floor(t), paginas() - 2), r = t - n
      w.forEach((card, k) => {
        const retraso = gsap.utils.clamp(0, 0.2, (k - n) * 0.1)
        const a = curva(gsap.utils.clamp(0, 1, (r - retraso) / (1 - retraso)))
        const o = H(k, n), s = H(k, n + 1)
        card.style.transform = `translate3d(${o + (s - o) * a}px,0,0)`
        card.style.opacity = n - k > 4 ? '0' : '1'
      })
      prev.current.disabled = A.value <= 0.01; next.current.disabled = A.value >= O - 0.01
    }
    medir(); O = paginas() - 1; U(0)
    const ir = (p) => { D = p; M?.kill(); M = gsap.to(A, { value: p, duration: gsap.utils.clamp(0.35, 1, Math.abs(p - A.value)), ease: 'none', onUpdate: () => U(A.value / O) }) }
    const paso = (d) => { const t = gsap.utils.clamp(0, O, D + d); if (t !== D) ir(t) }
    prev.current.onclick = () => paso(-1); next.current.onclick = () => paso(1)

    // Arrastre con rebote: más allá de los extremos se mueve a 1/3.
    let J = null, Y = 0
    const down = (e) => { if (e.pointerType === 'mouse' && e.button !== 0) return; J = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), from: A.value, decided: false }; Y = 0 }
    const move = (e) => {
      if (!J || e.pointerId !== J.id) return
      const dx = e.clientX - J.x, dy = e.clientY - J.y
      if (!J.decided) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; if (Math.abs(dy) > Math.abs(dx)) { J = null; return } J.decided = true; M?.kill(); J.from = A.value; J.x = e.clientX; stage.current.setPointerCapture(e.pointerId); stage.current.classList.add('is-dragging'); return }
      Y = e.clientX - J.x
      let r = J.from - Y / (R + z); if (r < 0) r /= 3; else if (r > O) r = O + (r - O) / 3
      A.value = r; U(A.value / O)
    }
    const up = (e) => {
      if (!J || e.pointerId !== J.id) return
      const decidido = J.decided, dt = performance.now() - J.t; J = null; stage.current.classList.remove('is-dragging'); if (!decidido) return
      const rapido = Math.abs(Y) / Math.max(dt, 1) > 0.5 && Math.abs(Y) > 30, lejos = Math.abs(Y) > (R + z) * 0.2
      let a = Math.round(A.value); if ((rapido || lejos) && a === D) a = D + (Y < 0 ? 1 : -1)
      ir(gsap.utils.clamp(0, O, a))
    }
    let bloqueo = 0, acum = 0
    const rueda = (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (performance.now() < bloqueo) return; acum += e.deltaX; if (Math.abs(acum) < 40) return; paso(acum > 0 ? 1 : -1); acum = 0; bloqueo = performance.now() + 700 }
    const st = stage.current
    st.addEventListener('pointerdown', down); st.addEventListener('pointermove', move); st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up); st.addEventListener('wheel', rueda, { passive: false })

    // Para el panel: todo el recorrido del deslizador como una línea de tiempo.
    const recorrido = gsap.timeline({ paused: true }).to(A, { value: O, duration: O, ease: 'none', id: 'Posición A (página 0 → última)', onUpdate: () => U(A.value / O) })
    const entrada = gsap.timeline({ paused: true }).from(sec.current.querySelector('.tm__card'), { autoAlpha: 0, y: 20, duration: 0.6, ease: 'power2.out', id: 'Tarjeta grande aparece' })
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { entrada.play(); io.disconnect() } }, { rootMargin: '0px 0px -20% 0px' })
    io.observe(sec.current)
    const quitar = registrar('mezcla-servicios-apilados', { titulo: 'Mezcla · Servicios apilados', el: sec.current, animaciones: [
      { nombre: 'Deslizador completo', tipo: 'disparo', tl: recorrido, nota: 'Cada página es 1 de tiempo. Mira cómo cada tarjeta arranca 0,1 después que la anterior (cascada) y cómo las viejas se apilan a la izquierda.' },
      { nombre: 'Entrada', tipo: 'disparo', tl: entrada, nota: 'Una vez, al llegar al 80 % de la pantalla.' },
    ] })
    const alCambiar = () => { medir(); U(A.value / O) }
    window.addEventListener('resize', alCambiar)
    return () => { quitar(); io.disconnect(); M?.kill(); recorrido.kill(); entrada.kill(); window.removeEventListener('resize', alCambiar); st.removeEventListener('pointerdown', down); st.removeEventListener('pointermove', move); st.removeEventListener('pointerup', up); st.removeEventListener('pointercancel', up); st.removeEventListener('wheel', rueda) }
  }, [])

  return (
    <section ref={sec} id="servicios" className="tm tm--tinge">
      <div className="tm__card">
        <header className="tm__head">
          <h2 className="tm__title"><span className="tm__t1">Pensamos contigo.</span> <span className="tm__t2">Construimos contigo.</span></h2>
          <p className="tm__label">Capacidades · {N}</p>
        </header>
        <div ref={stage} className="tm__stage">
          {ITEMS.map((t, i) => (
            <article key={i} ref={(el) => (cards.current[i] = el)} className="tm__item tm__item--serv" style={{ '--ac': C[t.c] }}>
              <span className="tm__anillos" aria-hidden="true" />
              <div>
                <p className="tm__num">{String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</p>
                <p className="tm__quote-title">{t.titulo} <span className="tm__lema">{t.lema}</span></p>
                <p className="tm__etq">El problema</p>
                <p className="tm__problema">{t.problema}</p>
                <p className="tm__etq">Lo que hacemos</p>
                <p className="tm__solucion">{t.solucion}</p>
              </div>
              <footer className="tm__pie">
                <div className="tm__productos">{t.productos.map((b) => <span key={b} className="bt-tag bt-dark" style={{ '--ac': C[TERR[b]] }} role="img" aria-label={`B.${b}`}><span className="bt-c"><b>B.</b></span><span className="bt-n" /><span className="bt-p"><span>{b}</span></span></span>)}</div>
                <p className="tm__casos"><span className="tm__name">Casos</span><span className="tm__role">{t.casos}</span></p>
              </footer>
            </article>
          ))}
          <article ref={(el) => (cards.current[N] = el)} className="tm__item tm__cta">
            <div className="tm__cta-media"><video src={`${W}/tinge/mosaico/story-vital.mp4`} poster={`${W}/casos/story-vital.jpg`} muted loop autoPlay playsInline /></div>
            <span className="tm__cta-star tm__cta-aster">✳</span>
            <p className="tm__cta-title">¿Qué podría funcionar mejor en tu negocio?</p>
            <a className="tm__cta-btn" {...enlace('contacto')}><span>Cuéntanos</span><i>→</i></a>
          </article>
        </div>
        <div className="tm__nav">
          <button ref={prev} className="tm__nav-btn tm__nav-btn--linea" aria-label="Anterior"><span>←</span></button>
          <button ref={next} className="tm__nav-btn tm__nav-btn--neon" aria-label="Siguiente"><span>→</span></button>
        </div>
      </div>
    </section>
  )
}
