import { useState } from "react";
import { S, D, T, PJ, RD, CE, CH } from "../dados";
import { VAZIO } from "../useProgresso";
import { copiar, f0, sl } from "../util";

const SETUP = `git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
git config --global init.defaultBranch main
mkdir ads-estudos && cd ads-estudos && git init
mkdir -p s1 s2 s3 s4 s5
echo "# Meus estudos de ADS" > README.md
git add . && git commit -m "Início dos estudos de ADS"
git remote add origin https://github.com/SEU-USUARIO/ads-estudos.git
git push -u origin main`;

export function Ferramentas({ st, atualizar }) {
  const cats = [...new Set(T.map((t) => t[0]))];
  const filtro = (v) => atualizar((s) => ({ ...s, tf: v }));
  const marcar = (i, v) => atualizar((s) => ({ ...s, tools: { ...s.tools, [i]: v } }));
  return (
    <section className="s" id="ferramentas">
      <div className="wrap">
        <h2>Ferramentas do mercado</h2>
        <p className="lead">O que times de desenvolvimento usam no dia a dia, com o semestre em que cada ferramenta entra. Marque as que você já domina: elas vão para o currículo. Claude, GitHub e terminal são a base; as demais chegam conforme as disciplinas pedem.</p>
        <div className="flt">
          {[["Todas", -1], ...S.map((_, i) => [`Entram no ${sl(i)}`, i])].map(([l, v]) => (
            <button key={v} aria-pressed={st.tf === v} onClick={() => filtro(v)}>{l}</button>
          ))}
        </div>
        {cats.map((c) => {
          const it = T.map((t, i) => [t, i]).filter(([t]) => t[0] === c && (st.tf < 0 || t[3] === st.tf));
          if (!it.length) return null;
          return (
            <div className="tcat" key={c}>
              <h3>{c}</h3>
              <div className="tl">
                {it.map(([t, i]) => (
                  <div key={i} className={`ti ${st.tools[i] ? "ok" : ""}`}>
                    <input type="checkbox" id={`t${i}`} checked={!!st.tools[i]} onChange={(e) => marcar(i, e.target.checked)} aria-label={`Domino ${t[1]}`} />
                    <b><a href={t[4]} target="_blank" rel="noopener">{t[1]}</a></b>
                    <p>{t[2]}</p>
                    <small>Entra no {sl(t[3])}</small>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <div className="box" style={{ marginTop: 30 }}>
          <h3>Primeiro dia: ambiente e repositório de estudos</h3>
          <p className="lead" style={{ fontSize: 15, margin: "6px 0 0" }}>Instale VS Code, Git, Python 3 e Node.js LTS (no Windows, dentro do WSL). Depois rode, trocando nome, e-mail e usuário:</p>
          <div className="cmd"><button onClick={(e) => copiar(SETUP, e.currentTarget)}>Copiar</button><pre>{SETUP}</pre></div>
        </div>
      </div>
    </section>
  );
}

export function Projetos() {
  return (
    <section className="s" id="projetos">
      <div className="wrap">
        <h2>Projetos: um sistema de gestão que cresce com você</h2>
        <p className="lead">Recrutadores de vagas júnior olham o GitHub antes do diploma. Os cinco projetos formam uma linha só, no domínio que você conhece: gestão, finanças e contabilidade.</p>
        <div className="pj">
          {PJ.map((p) => (
            <div className="pjr" key={p[0]}><b>{p[0]}</b><div><h3>{p[1]}</h3><p>{p[2]}</p></div><p>{p[3]}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Carreira() {
  return (
    <section className="s" id="carreira">
      <div className="wrap">
        <h2>Carreira: a que vagas cada etapa dá acesso</h2>
        <p className="lead">A matriz foi montada para que você tenha um perfil empregável já no meio do caminho, não só no fim.</p>
        <div className="road">
          {RD.map((r) => (
            <div className="rd" key={r[0]}><small>{r[0]}</small><h3>{r[1]}</h3><ul>{r[2].map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>
        <div className="niche">
          <h3>Seu diferencial: tecnologia + gestão e contabilidade</h3>
          <p>Integração entre TI e negócios está entre as áreas com mais contratações previstas para 2026. Quem programa e entende plano de contas, DRE, folha e obrigações fiscais é raro: é o perfil de analista de sistemas para ERPs, sistemas contábeis e financeiros, e de quem cria soluções sob medida para escritórios e escolas.</p>
        </div>
        <h3 style={{ marginTop: 30 }}>Certificações opcionais que o mercado reconhece</h3>
        <p className="lead" style={{ fontSize: 15, margin: "6px 0 0" }}>Não são obrigatórias, mas validam o que você estudou. Confira conteúdo, idioma e valores no site de cada uma antes de agendar.</p>
        <div className="cert">
          {CE.map((c) => <div key={c[0]}><b><a href={c[2]} target="_blank" rel="noopener">{c[0]}</a></b><span>{c[1]}</span></div>)}
        </div>
      </div>
    </section>
  );
}

export function Analise() {
  const ar = {};
  D.forEach((d) => (ar[d.a] = (ar[d.a] || 0) + d.h));
  const ent = Object.entries(ar).sort((a, b) => b[1] - a[1]);
  const mx = ent[0][1];
  return (
    <section className="s" id="analise">
      <div className="wrap">
        <h2>Matriz revisada: o que mudou e por quê</h2>
        <p className="lead">A proposta original tinha boa progressão, mas era organizada como uma graduação tradicional. A revisão mantém as 2.400h e reorganiza tudo pelo que as vagas pedem e pelo que você precisa entregar.</p>
        <div className="verdict">
          <h3>Três princípios da revisão</h3>
          <p><b style={{ color: "#fff" }}>1. Ferramentas profissionais desde o primeiro dia:</b> Git, terminal e testes deixam de ser conteúdo do 2º e 4º semestres. <b style={{ color: "#fff" }}>2. Toda disciplina termina em uma entrega de portfólio</b>, publicada no GitHub. <b style={{ color: "#fff" }}>3. Menos teoria isolada, mais temas com demanda:</b> segurança, nuvem, dados, integração de sistemas e desenvolvimento com IA.</p>
        </div>
        <div className="ev">
          <div><b>36%</b><span>das empresas no Brasil preveem vagas em segurança da informação, a área mais citada em 2026 (Robert Half)</span></div>
          <div><b>24%</b><span>preveem vagas em dados e análise e outros 24% em integração de TI e negócios (Robert Half)</span></div>
          <div><b>58%</b><span>dos desenvolvedores usam Python; PostgreSQL é o banco mais usado e mais admirado (Stack Overflow 2025)</span></div>
          <div><b>31%</b><span>das vagas em tecnologia são de nível júnior; inglês e IA aparecem como diferenciais de salário (Inteli + WKS)</span></div>
        </div>
        <h3 style={{ marginTop: 32, marginBottom: 12 }}>Mudanças em relação à matriz original</h3>
        <table className="stack">
          <thead><tr><th>Original</th><th>Revisada</th><th>Motivo</th></tr></thead>
          <tbody>
            {CH.map((c) => (
              <tr key={c[1]}><td data-l="Original">{c[0]}</td><td data-l="Revisada">{c[1]}</td><td data-l="Motivo">{c[2]}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="box" style={{ marginTop: 22 }}>
          <h3>Onde estão as 2.400 horas</h3>
          <p className="lead" style={{ fontSize: 15, margin: "6px 0 0" }}>Distribuição da matriz revisada por área. Programação e projetos somam quase metade: é onde se forma a competência prática.</p>
          <div className="areas">
            {ent.map(([a, h]) => (
              <div className="ar" key={a}><span>{a}</span><span className="bar"><i style={{ width: `${(h / mx) * 100}%` }} /></span><b>{h}h</b></div>
            ))}
          </div>
        </div>
        <div className="src">Fontes:{" "}
          <a href="https://survey.stackoverflow.co/2025/">Stack Overflow Developer Survey 2025</a>
          <a href="https://forbes.com.br/carreira/2026/03/quase-7-em-cada-10-empresas-no-brasil-vao-aumentar-contratacoes-de-tecnologia-em-2026/">Robert Half via Forbes Brasil (2026)</a>
          <a href="https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/">Estudo Inteli + WKS (2026)</a>
          <a href="https://br.indeed.com/mercado/quanto-ganha-desenvolvimento-de-software">Indeed Brasil — funções de software</a>
        </div>
      </div>
    </section>
  );
}

export function Metodo() {
  const passos = [
    ["Entender", "Copie o prompt do tópico e peça a explicação ao Claude, com exemplo de gestão ou contabilidade."],
    ["Ler a fonte", "Abra a documentação oficial indicada. Ler documentação é habilidade cobrada em toda vaga."],
    ["Praticar", "Resolva sozinho no editor e no terminal. Ao travar, peça uma dica, não a solução."],
    ["Registrar", "Commit no GitHub e uma anotação no diário: o que aprendeu e o que ficou confuso."],
    ["Revisar", "Peça revisão de código e perguntas de fixação. Só então marque o tópico."],
  ];
  return (
    <section className="s" id="metodo">
      <div className="wrap">
        <h2>Como estudar cada tópico</h2>
        <p className="lead">O mesmo ciclo para todos os tópicos. A IA explica e revisa; o raciocínio e o código são seus, porque é isso que entrevista técnica e trabalho real cobram.</p>
        <div className="steps">
          {passos.map(([a, b], i) => <div className="step" key={a}><b><span>{i + 1}</span> {a}</b><p>{b}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function RitmoBackup({ st, atualizar, modoLocal }) {
  const [txt, setTxt] = useState("");
  const [msg, setMsg] = useState("");
  const [confirmar, setConfirmar] = useState(false);
  const importar = (t) => {
    try {
      const o = JSON.parse(t);
      if (!o.done) throw new Error();
      atualizar({ ...VAZIO, done: o.done || {}, notes: o.notes || {}, tools: o.tools || {}, ritmo: o.ritmo || 10, sem: o.sem || 0 });
      setMsg("Backup importado.");
    } catch {
      setMsg("Não foi possível ler esse backup.");
    }
  };
  const baixar = () => {
    const blob = new Blob([JSON.stringify({ ...st, versao: 2, exportado: new Date().toLocaleString("pt-BR") }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `progresso-ads-${new Date().toLocaleDateString("sv")}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg("Backup baixado.");
  };
  return (
    <section className="s" id="backup">
      <div className="wrap">
        <h2>Ritmo e backup</h2>
        <p className="lead">{modoLocal ? "Em modo local, o progresso fica só neste navegador." : "O progresso é salvo automaticamente na sua conta e aparece em qualquer computador ou celular em que você entrar."} Mesmo assim, baixe um backup de tempos em tempos e guarde no repositório <code>ads-estudos</code>.</p>
        <div className="bk">
          <div className="box">
            <h3>Horas de estudo por semana</h3>
            <div className="row">
              <input type="number" min="1" max="60" step="1" style={{ width: 110 }} aria-label="Horas por semana" value={st.ritmo}
                onChange={(e) => { const v = +e.target.value; if (v >= 1 && v <= 60) atualizar((s) => ({ ...s, ritmo: v })); }} />
              <span className="lead">≈ {f0(2400 / st.ritmo)} semanas para o curso todo</span>
            </div>
            <div className="areas" style={{ marginTop: 16 }}>
              {[5, 10, 15, 20].map((h) => (
                <div className="ar" key={h}><span>{h}h/semana</span><span className="bar"><i style={{ width: `${(5 / h) * 100}%` }} /></span>
                  <b>{(2400 / h / 52).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} anos</b></div>
              ))}
            </div>
          </div>
          <div className="box">
            <h3>Exportar e importar</h3>
            <p className="lead" style={{ fontSize: 15, margin: "6px 0 0" }}>Para trazer o progresso da versão anterior da plataforma, use “Copiar backup” lá e cole aqui.</p>
            <div className="row">
              <button className="pri" onClick={baixar}>Baixar backup</button>
              <label className="lead" style={{ fontSize: 15 }}>ou importe um arquivo{" "}
                <input type="file" accept=".json,application/json" onChange={(e) => e.target.files[0]?.text().then(importar)} /></label>
            </div>
            <textarea value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Cole aqui um backup e clique em Importar" aria-label="Backup em texto" />
            <div className="row">
              <button onClick={() => importar(txt)}>Importar</button>
              <button onClick={() => {
                if (!confirmar) { setConfirmar(true); setTimeout(() => setConfirmar(false), 4000); return; }
                atualizar((s) => ({ ...VAZIO, ritmo: s.ritmo })); setConfirmar(false); setMsg("Progresso zerado.");
              }}>{confirmar ? "Clique de novo para confirmar" : "Zerar progresso"}</button>
            </div>
            <div className="msg" role="status">{msg}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
