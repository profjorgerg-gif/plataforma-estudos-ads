import { S, D, MA } from "../dados";
import { f0, fr, hrs } from "../util";

export default function Disciplinas({ st, abrir }) {
  const s = S[st.sem];
  return (
    <section className="s" id="disciplinas" style={{ borderTop: 0 }}>
      <div className="wrap">
        <div className="semhead">
          <div><h2>{st.sem + 1}º semestre — {s.n}</h2><p className="lead">{s.c}</p></div>
          <p className="lead">{s.pj}</p>
        </div>
        <div className="grid">
          {D.filter((d) => d.s === st.sem).map((d) => {
            const f = fr(st, d);
            const n = (st.done[d.id] || []).filter(Boolean).length;
            const m = MA[d.id] || {};
            return (
              <button key={d.id} className="card" onClick={() => abrir(d.id)}>
                <span className="meta"><span>{d.a}</span><span>{d.h}h</span></span>
                <h3>{d.n}</h3>
                {(d.e || m.pdf || m.video) && (
                  <span className="badges">
                    {d.e && <span className="tag">Eletiva</span>}
                    {m.pdf && <span className="tag">Apostila</span>}
                    {m.video && <span className="tag">Vídeo</span>}
                  </span>
                )}
                <p>{d.o}</p>
                <span className="ent"><b>Entrega:</b> {d.p}</span>
                <span className="meta">
                  <span className={f >= 1 ? "done" : ""}>{f >= 1 ? "Concluída" : `${n} de ${d.t.length} tópicos`}</span>
                  <span>{f0(hrs(st, d))}h</span>
                </span>
                <span className="bar"><i style={{ width: `${f * 100}%` }} /></span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
