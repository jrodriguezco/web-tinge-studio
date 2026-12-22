import { useEffect, useRef } from 'react'

// Video que solo se descarga y se reproduce cuando está por verse, y se detiene al salir de la pantalla
export default function VideoVisto({ src, poster }) {
  const ref = useRef()
  useEffect(() => {
    const v = ref.current
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!v.src) v.src = src; v.play().catch(() => {}) } else v.pause() }, { rootMargin: '200px' })
    io.observe(v); return () => io.disconnect()
  }, [src])
  return <video ref={ref} poster={poster || undefined} muted loop playsInline preload="none" />
}
