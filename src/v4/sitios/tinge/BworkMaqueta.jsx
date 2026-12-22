import './bwork.css'

const BW_I = (d) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const BW_SIDE = ['M4 6h16M4 12h10M4 18h7', 'M5 4h14v16H5zM9 2v4M15 2v4M5 10h14', 'M3 7h7l2 2h9v10H3z', 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 'M8 12l3 3 5-6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 'M4 5h16v11H8l-4 4z']
const BW_ROWS = [['Guion', 3, 'TS', '2 sep', 'aprobado', 'ok'], ['Storyboard', 2, 'CL', '3 sep', 'en espera', 'wt'], ['Producción', 1, 'TS', '5 sep', 'en curso', 'on'], ['Versiones 16:9', 0, 'TS', '8 sep', 'por hacer', 'nw'], ['Entrega final', 0, 'CL', '10 sep', 'por hacer', 'nw']]
export default function BworkMaqueta() {
  return (
    <div className="bw" aria-hidden="true">
      <div className="bw-side"><span className="bw-me">TÚ</span>{BW_SIDE.map((d, k) => <span key={d} className={`bw-ic${k === 2 ? ' on' : ''}`}>{BW_I(d)}</span>)}</div>
      <div className="bw-main">
        <div className="bw-top"><b>TINGE<i>.</i></b><span>B-work</span><div className="bw-sr">{BW_I('M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM21 21l-4.5-4.5')}Buscar tareas…</div></div>
        <div className="bw-card">
          <div className="bw-bc"><span className="bw-sp">★</span>Tu marca<i>/</i>Campañas<i>/</i><b>Lanzamiento</b></div>
          <div className="bw-tb"><span className="on">{BW_I('M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01')}Lista</span><span>{BW_I('M5 4h14v16H5zM9 2v4M15 2v4M5 10h14')}Calendario</span><em>+ Tarea</em></div>
          <div className="bw-hd"><span>5 tareas</span><span className="c-r">Responsable</span><span className="c-f">Fecha</span><span className="c-e">Estado</span></div>
          <div className="bw-gr"><span className="ar">▾</span>{BW_I('M12 3l9 5-9 5-9-5zM3 13l9 5 9-5')}<b>PRODUCCIÓN</b><small>5</small><span className="bw-pg"><i style={{ width: '40%' }} /></span><em>40 %</em></div>
          {BW_ROWS.map(([t, c, r, f, e, k]) => (
            <div key={t} className="bw-row"><span className={`bw-ci ci-${k}`} /><span className="t">{t}{c ? <small>{BW_I('M4 5h16v11H8l-4 4z')}{c}</small> : null}</span><span className="c-r"><span className={`bw-av av-${r}`}>{r}</span></span><span className="c-f">{f}</span><span className="c-e"><span className={`bw-st st-${k}`}><i />{e}</span></span></div>
          ))}
        </div>
      </div>
      <span className="bw-dot"><i /><i /></span>
    </div>
  )
}

