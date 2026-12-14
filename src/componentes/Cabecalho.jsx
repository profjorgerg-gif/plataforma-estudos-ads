import { S, D, T } from "../dados";
import { f0, fr, hrs, totalHoras } from "../util";

const ESTADOS = { carregando: "Carregando…", salvando: "Salvando…", salvo: "Progresso salvo", pronto: "", erro: "Não foi possível salvar" };

export default function Cabecalho({ st, atualizar, abrir, usuario, sair, estado, modoLocal }) {
  const tot = totalHoras(st);
  const nTools = Object.values(st.tools).filter(Boolean).length;
  let previsao = "Concluído";
  if (tot < 2400) {
    const dt = new Date();
    dt.setDate(dt.getDate() + Math.ceil(((2400 - tot) / st.ritmo) * 7));
    previsao = dt.toLocaleDateString("pt-BR", { month: "short", year: "numeric" }).replace(".", "");
  }
  const nx = D.find((d) => fr(st, d) < 1);
  let proximo = null;
  if (nx) {
    const a = st.done[nx.id] || [];
    const i = a.findIndex((v) => !v);
    proximo = nx.t[Math.min(i < 0 ? a.length : i, nx.t.length - 1)];
  }
  const escolher = (i) => {
    atualizar((s) => ({ ...s, sem: i }));
    document.getElementById("disciplinas")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header>
      <div className="wrap">
        <div className="conta">
          {modoLocal ? (
            <span>Modo local: o progresso fica só neste navegador até o Firebase ser configurado.</span>
          ) : (
            <>
              <span>{usuario?.email}</span>
              <span className="est">{ESTADOS[estado]}</span>
              <button onClick={sair}>Sair</button>
            </>
          )}
        </div>
        <div className="top">
          <div>
            <h1>ADS — Plataforma de estudos</h1>
            <p>Matriz revisada para o mercado de trabalho: 2.400h em 5 semestres, cada disciplina com uma entrega prática para o seu portfólio.</p>
          </div>
          <div className="figs">
            <div className="fig"><b>{f0(tot)}h</b><span>de 2.400h concluídas</span></div>
            <div className="fig"><b>{nTools} de {T.length}</b><span>ferramentas dominadas</span></div>
            <div className="fig"><b>{previsao}</b><span>previsão a {st.ritmo}h por semana</span></div>
          </div>
        </div>
        <div className="track">
          {S.map((s, i) => {
            const ds = D.filter((d) => d.s === i);
            const h = ds.reduce((a, d) => a + hrs(st, d), 0);
            return (
              <button key={i} className="sem" aria-pressed={st.sem === i} onClick={() => escolher(i)}>
                <small>{i + 1}º semestre · {f0(h)} de 480h</small>
                <strong>{s.n}</strong>
                <em>{ds.length} componentes</em>
                <span className="bar"><i style={{ width: `${h / 4.8}%` }} /></span>
              </button>
            );
          })}
        </div>
        <div className="next">
          {nx ? (
            <>
              <span>Próximo tópico: <b style={{ color: "#fff" }}>{proximo}</b> · {nx.n}</span>
              <button onClick={() => abrir(nx.id)}>Continuar</button>
            </>
          ) : (
            <span>Todos os tópicos concluídos.</span>
          )}
        </div>
        <nav className="nav">
          <a href="#disciplinas">Disciplinas</a><a href="#ferramentas">Ferramentas do mercado</a><a href="#projetos">Projetos</a>
          <a href="#carreira">Carreira</a><a href="#analise">Matriz revisada</a><a href="#metodo">Como estudar</a><a href="#backup">Ritmo e backup</a>
        </nav>
      </div>
    </header>
  );
}
