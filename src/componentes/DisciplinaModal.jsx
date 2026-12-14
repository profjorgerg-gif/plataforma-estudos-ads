import { useEffect, useRef, useState } from "react";
import { D, MA, ML } from "../dados";
import { BASE, copiar, fr, pedido, promptRevisao, promptTopico } from "../util";

export default function DisciplinaModal({ id, st, atualizar, fechar }) {
  const d = D.find((x) => x.id === id);
  const m = MA[id] || {};
  const done = st.done[id] || [];
  const nota = st.notes[id];
  const [texto, setTexto] = useState(nota ? nota.t : "");
  const [salvoEm, setSalvoEm] = useState(nota ? nota.at : null);
  const timer = useRef(null);
  const fecharRef = useRef(null);

  useEffect(() => {
    fecharRef.current?.focus();
    document.body.style.overflow = "hidden";
    const tecla = (e) => e.key === "Escape" && fechar();
    document.addEventListener("keydown", tecla);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", tecla); };
  }, [fechar]);

  const marcar = (i, v) =>
    atualizar((s) => {
      const a = [...(s.done[id] || [])];
      a[i] = v;
      return { ...s, done: { ...s.done, [id]: a } };
    });

  const escrever = (v) => {
    setTexto(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const at = Date.now();
      atualizar((s) => ({ ...s, notes: { ...s.notes, [id]: { t: v, at } } }));
      setSalvoEm(at);
    }, 600);
  };

  if (!d) return null;
  return (
    <div className="ov on" role="dialog" aria-modal="true" aria-labelledby="dT" onClick={(e) => e.target === e.currentTarget && fechar()}>
      <div className="dlg">
        <div className="dh">
          <div><h2 id="dT">{d.n}</h2><p>{d.s + 1}º semestre · {d.h}h · {d.a}</p></div>
          <button ref={fecharRef} onClick={fechar} aria-label="Fechar">Fechar</button>
        </div>
        <div className="db">
          <div className="two">
            <div className="box"><h3>Objetivo</h3><p style={{ margin: "6px 0 0" }}>{d.o}{d.e ? ` ${d.e}` : ""}</p>
              <div className="bar" style={{ marginTop: 12 }}><i style={{ width: `${fr(st, d) * 100}%` }} /></div></div>
            <div className="box"><h3>No mercado</h3><p style={{ margin: "6px 0 0" }}>{d.m}</p>
              <div className="chips">{d.f.map((x) => <span key={x} className="tag">{x}</span>)}</div></div>
          </div>

          <div className="mat">
            <div className="box"><h3>Apostila (PDF)</h3>
              {m.pdf ? (
                <>
                  <span className="st ok">Disponível · {m.pag} páginas</span>
                  <p style={{ margin: "4px 0 10px", fontSize: 15 }}>Leia no navegador ou baixe para estudar sem internet.</p>
                  <div className="mrow">
                    <a className="btn pri" href={BASE + m.pdf} target="_blank" rel="noopener">Abrir apostila</a>
                    <a className="btn" href={BASE + m.pdf} download>Baixar PDF</a>
                  </div>
                </>
              ) : (
                <>
                  <span className="st pend">Em produção</span>
                  <p style={{ margin: "4px 0 8px", fontSize: 15 }}>Peça ao Claude a apostila desta disciplina quando chegar a ela.</p>
                  <button onClick={(e) => copiar(pedido(d, "pdf"), e.currentTarget)}>Copiar pedido da apostila</button>
                </>
              )}
            </div>
            <div className="box"><h3>Vídeo de demonstração</h3>
              {m.video ? (
                <>
                  <span className="st ok">Disponível</span>
                  <p style={{ margin: "4px 0 0", fontSize: 15 }}>{m.vt}</p>
                  <video controls preload="metadata" src={BASE + m.video} />
                </>
              ) : (
                <>
                  <span className="st pend">Em produção</span>
                  <p style={{ margin: "4px 0 8px", fontSize: 15 }}>Enquanto isso, use as videoaulas recomendadas abaixo.</p>
                  <button onClick={(e) => copiar(pedido(d, "video"), e.currentTarget)}>Copiar pedido do vídeo</button>
                </>
              )}
            </div>
          </div>

          <div className="box"><h3>Videoaulas recomendadas</h3>
            <p className="lead" style={{ fontSize: 14, margin: "4px 0 0" }}>Gratuitas, em português sempre que possível. “Playlist” e “Curso oficial” foram conferidos; “Busca” abre o YouTube já filtrado pelo tema.</p>
            <div className="aulas">
              {(ML[id] || []).map(([t, u, k]) => (
                <a key={u} href={u} target="_blank" rel="noopener"><span>{t}</span><small>{k}</small></a>
              ))}
            </div>
          </div>

          <div className="box"><h3>Tópicos</h3>
            <p className="lead" style={{ fontSize: 14, margin: "4px 0 8px" }}>“Estudar com Claude” copia um prompt pronto. Cole no chat do Projeto ADS.</p>
            {d.t.map((t, i) => (
              <div key={i} className={`tp ${done[i] ? "ok" : ""}`}>
                <input type="checkbox" id={`c${i}`} checked={!!done[i]} onChange={(e) => marcar(i, e.target.checked)} />
                <label htmlFor={`c${i}`}>{t}</label>
                <button onClick={(e) => copiar(promptTopico(d, t), e.currentTarget)}>Estudar com Claude</button>
              </div>
            ))}
          </div>

          <div className="two">
            <div className="box" style={{ borderColor: "var(--acc)" }}><h3>Entrega de portfólio</h3><p style={{ margin: "6px 0 0" }}>{d.p}</p></div>
            <div className="box"><h3>No GitHub</h3><p style={{ margin: "6px 0 0" }}>{d.g}</p></div>
          </div>

          {d.c && (
            <div className="box"><h3>No terminal</h3>
              <div className="cmd"><button onClick={(e) => copiar(d.c, e.currentTarget)}>Copiar</button><pre>{d.c}</pre></div>
            </div>
          )}

          <div className="box"><h3>Revisão da disciplina</h3>
            <p className="lead" style={{ fontSize: 15, margin: "6px 0 10px" }}>Ao terminar os tópicos, peça uma avaliação no formato de entrevista técnica.</p>
            <button className="pri" onClick={(e) => copiar(promptRevisao(d), e.currentTarget)}>Copiar prompt de revisão</button>
          </div>

          <div className="box"><h3>Documentação oficial</h3>
            <div className="links">{d.d.map((l) => <a key={l.u} href={l.u} target="_blank" rel="noopener">{l.t}</a>)}</div>
          </div>

          <div className="box"><h3>Diário da disciplina</h3>
            <textarea value={texto} onChange={(e) => escrever(e.target.value)} placeholder="O que aprendi, dúvidas, links dos commits…" aria-label="Diário da disciplina" />
            <div className="msg">{salvoEm ? `Salvo em ${new Date(salvoEm).toLocaleString("pt-BR")}` : ""}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
