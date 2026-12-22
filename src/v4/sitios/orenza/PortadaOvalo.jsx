import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lab/scroll.js'
import { registrar } from '../../lab/registro.js'
import { useAparece } from './useAparece.js'
import '../dhnn/01-portada/portada.css'

// Portada «el punto que se abre» (nace del óvalo de dhnn, llevado a TINGE):
//  · 14-dic: el óvalo pasa a ser el punto de TINGE (círculo); curvas, etiquetas, asteriscos y flecha se quedan,
//    acomodados al círculo. Las letras llevan el brillo de B.content: un destello azul claro que las recorre por dentro.
//    – al bajar se desvanecen con desenfoque en vez de salir por los lados;
//    – el video arranca desenfocado dentro del óvalo y se enfoca al bajar (el mismo desenfoque de los títulos);
//    – donde el óvalo toca las letras, los colores se intercambian (crema ↔ menta): es una copia del texto
//      recortada con el mismo clip-path del óvalo, como las letras del menú.
//  · Texto: la frase de la web de TINGE (es.json › home.heroSubtitle), partida en dos lados.
//  · Video: el de Warner que ya está en la web (enlace public/tinge-web → web-tinge-studio/public).
const V = '/tinge/mosaico/warner', POSTER = '/videos/warner-id-preview'

export default function PortadaOvalo({ corta = false }) {
  const r = { section: useRef(), card: useRef(), reel: useRef(), velo: useRef(), pill: useRef(), izq: useRef(), der: useRef(), tinta: useRef(), caps: useRef(), decor: useRef(), ondas: useRef() }
  useAparece(r.section, 'mezcla-ovalo-entrada', 'Mezcla · Óvalo (entrada)', 'Las frases entran palabra por palabra desde el desenfoque, como los títulos de la página.')
  useLayoutEffect(() => {
    let quitar = () => {}, linea = null
    // El recorte es un círculo centrado (el punto de TINGE) que crece hasta cubrir la tarjeta.
    // Un objeto «o» guarda el radio; cada cuadro se pinta en el video y en la copia de colores.
    const o = { r: 0 }
    const radioIni = () => Math.min(r.card.current.offsetHeight * 0.3, r.card.current.offsetWidth * 0.2)
    const radioFin = () => Math.hypot(r.card.current.offsetWidth, r.card.current.offsetHeight) / 2 + 2
    const pintar = () => {
      if (!r.reel.current || !r.tinta.current) return   // la página ya se desmontó
      const c = `circle(${o.r}px at 50% 50%)`
      r.reel.current.style.clipPath = c; r.tinta.current.style.clipPath = c
    }
    // Las curvas y las etiquetas se acomodan al radio del círculo (variable --r0 en la tarjeta)
    const medir = () => r.card.current?.style.setProperty('--r0', `${radioIni()}px`)
    const sincronizar = () => { medir(); pintar() }
    const lineas = r.section.current.querySelectorAll('.hr__text .js-intro > span')
    const ctx = gsap.context(() => {
      const tl = linea = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: sincronizar,
        scrollTrigger: { trigger: r.section.current, start: 'top top', end: 'bottom bottom', scrub: 1.2, invalidateOnRefresh: true, onRefresh: sincronizar },
      })
      // 14-dic: se abría muy rápido. Ahora la sección dura 3 pantallas, el scroll se sigue con 1,2 s de inercia
      // (scrub: 1.2) y el círculo usa power3.inOut: arranca lento, toma vuelo en el medio y frena suave al llenar.
      tl.fromTo(o, { r: () => radioIni() }, { r: () => radioFin(), duration: 1, ease: 'power3.inOut', id: 'Círculo → tarjeta' }, 0)
        .to([r.caps.current, r.decor.current, ...r.section.current.querySelectorAll('.hr__label')], { opacity: 0, duration: 0.22, ease: 'power1.in', id: 'Curvas, etiquetas, asteriscos y flecha se apagan' }, 0)
        // 1) primero se van las frases (desenfoque) y lo decorativo; 2) después el crema se abre y aparece el video
        .to(lineas, { filter: 'blur(14px)', opacity: 0, y: -18, duration: 0.22, ease: 'power1.in', stagger: 0.008, id: 'Frases se desenfocan y se van' }, 0.02)
                .fromTo(r.velo.current, { opacity: 0.45 }, { opacity: 0, duration: 0.5, ease: 'power2.inOut', id: 'Velo oscuro se apaga' }, 0)
        .fromTo(r.section.current.querySelectorAll('.hr__reel-inner video, .hr__reel-inner img'), { filter: 'blur(7px) saturate(.9)', scale: 1.04 }, { filter: 'blur(0px) saturate(1)', scale: 1, duration: 0.55, ease: 'power2.out', id: 'Video se enfoca' }, 0)
        .to({}, { duration: 0.15 })
      quitar = registrar('mezcla-portada-ovalo', { titulo: 'Mezcla · Portada óvalo', el: r.section.current, animaciones: [{ nombre: 'Scroll: óvalo → tarjeta', tipo: 'scrub', tl, nota: 'La tarjeta queda quieta; el scroll abre el óvalo, apaga el velo crema y desenfoca las frases línea por línea.' }] })
    })
    // Ondas (14-dic, referencia: el inicio del ID de Warner que hicimos): al empezar a abrirse el círculo,
    // afuera de él salen contornos concéntricos que viajan hacia afuera como un túnel o una ola.
    // Juntos cerca del borde y cada vez más separados lejos (perspectiva); azul TINGE cerca, menta lejos.
    // Aparecen cuando las frases ya se fueron y el círculo empieza a crecer (no se cruzan con las letras),
    // y se apagan cuando el círculo ya va llenando la tarjeta.
    const cv = r.ondas.current, g = cv.getContext('2d')
    // Nacen una por una. Llevan un «reloj» propio que avanza con el tiempo y también con el scroll
    // (bajar el tramo visible equivale a ~7 s), así la ola se ve al bajar a ritmo normal y sigue despacio si uno se detiene.
    // Sale una cada CADA s de ese reloj y tarda VIAJE s en salir de la tarjeta. Si se apagan, se borran y vuelven a empezar.
    const CADA = 0.7, VIAJE = 5, POR_SCROLL = 20   // POR_SCROLL: segundos de reloj por cada vuelta completa del tramo (0 → 1)
    const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
    const mezclar = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
    const AZUL = [65, 65, 255], MENTA = [118, 255, 233]
    let raf = 0, anillos = [], ultima = -1e9, reloj = 0, antes = performance.now(), pAntes = 0
    const cuadro = (ahora) => {
      raf = requestAnimationFrame(cuadro)
      const p = linea ? linea.progress() : 0   // el avance ya suavizado (scrub 1.2), así las ondas van al ritmo del círculo
      const activa = p > 0.2 && p < 0.86
      const fuerza = suave(0.2, 0.3, p) * (1 - suave(0.62, 0.86, p))   // solo cuando las frases ya se fueron y el círculo crece
      reloj += Math.min(0.1, (ahora - antes) / 1000) + Math.abs(p - pAntes) * POR_SCROLL; antes = ahora; pAntes = p
      const seg = reloj
      if (!activa) { anillos = []; ultima = -1e9 }
      else if (seg - ultima >= CADA) { anillos.push(seg); ultima = seg }
      anillos = anillos.filter((n) => seg - n < VIAJE)
      const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.offsetWidth, h = cv.offsetHeight
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr) }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h)
      if (!anillos.length) return
      const cx = w / 2, cy = h / 2, r0 = o.r, rMax = Math.hypot(w, h) / 2 + 40
      for (const n of anillos) {
        const t = (seg - n) / VIAJE                  // 0 = nace en el borde del círculo, 1 = sale de la tarjeta
        const rad = r0 + 10 + (rMax - r0) * Math.pow(t, 1.3)
        const a = fuerza * suave(0, 0.08, t) * Math.pow(1 - t, 0.5) * 0.9
        const [R, G, B] = mezclar(AZUL, MENTA, Math.min(1, t * 1.3))
        g.strokeStyle = `rgba(${R},${G},${B},${a})`; g.lineWidth = 2.5 + t * 2.5   // gruesas, un poco más hacia afuera
        g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.stroke()
      }
    }
    raf = requestAnimationFrame(cuadro)
    return () => { cancelAnimationFrame(raf); quitar(); ctx.revert() }
  }, [])
  return (
    <section ref={r.section} className={`hr hr--tinge ${corta ? 'hr--corta' : ''}`}>
      <div ref={r.card} className="hr__card">
        <canvas ref={r.ondas} data-lab="Ondas" className="hr__ondas" aria-hidden="true" />
        <div ref={r.reel} data-lab="Video (recorte)" className="hr__reel">
          <div className="hr__reel-inner">
            <img className="hr__poster" src={`${POSTER}.jpg`} alt="" />
            <video src={`${V}.mp4`} muted loop autoPlay playsInline />
            <span ref={r.velo} data-lab="Velo" className="hr__overlay" />
          </div>
        </div>
        <div className="hr__stage">
          <span ref={r.caps} data-lab="Líneas curvas" className="hr__layer hr__layer--caps" aria-hidden="true"><span className="hr__cap hr__cap--left" /><span className="hr__cap hr__cap--right" /></span>
          <p className="hr__label hr__label--since">( TINGE )</p>
          <p className="hr__label hr__label--towards">( BETTER BUSINESS )</p>
          <span ref={r.decor} data-lab="Asteriscos y flecha" className="hr__layer">
            <span className="hr__star hr__star--left hr__aster">✳</span>
            <span className="hr__star hr__star--right hr__aster">✳</span>
            <span className="hr__arrow" aria-hidden="true">↓</span>
          </span>
          <h1 className="hr__h1">
            <span ref={r.izq} data-lab="Texto izquierdo" className="hr__text hr__text--left"><span className="js-intro"><span data-or="palabras">Repensamos</span><span data-or="palabras">cómo funcionan</span><span data-or="palabras">los negocios.</span></span></span>
            <span ref={r.der} data-lab="Texto derecho" className="hr__text hr__text--right"><span className="js-intro"><span data-or="palabras">Estrategia.</span><span data-or="palabras">Creatividad.</span><span data-or="palabras">Tecnología.</span></span></span>
          </h1>
        </div>
        {/* Copia del texto con los colores intercambiados, recortada a la forma del óvalo */}
        <div ref={r.tinta} className="hr__tinta" aria-hidden="true">
          <div className="hr__stage"><h1 className="hr__h1">
            <span className="hr__text hr__text--left"><span className="js-intro"><span data-or="palabras">Repensamos</span><span data-or="palabras">cómo funcionan</span><span data-or="palabras">los negocios.</span></span></span>
            <span className="hr__text hr__text--right"><span className="js-intro"><span data-or="palabras">Estrategia.</span><span data-or="palabras">Creatividad.</span><span data-or="palabras">Tecnología.</span></span></span>
          </h1></div>
        </div>
      </div>
    </section>
  )
}
