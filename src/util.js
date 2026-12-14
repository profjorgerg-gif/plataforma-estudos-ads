import { D } from "./dados";

export const BASE = import.meta.env.BASE_URL;
export const fr = (st, d) => (st.done[d.id] || []).filter(Boolean).length / d.t.length;
export const hrs = (st, d) => d.h * fr(st, d);
export const f0 = (n) => Math.round(n).toLocaleString("pt-BR");
export const sl = (i) => `${i + 1}º sem.`;
export const totalHoras = (st) => D.reduce((s, d) => s + hrs(st, d), 0);

export const promptTopico = (d, t) =>
  `Estou estudando Análise e Desenvolvimento de Sistemas por conta própria, com foco no mercado de trabalho. Sou professor de Administração e Contabilidade.\n\nComponente: ${d.n}\nTópico: ${t}\n\n1. Explique o tópico em linguagem clara, com um exemplo aplicado a um sistema administrativo, financeiro ou contábil.\n2. Mostre como isso aparece no trabalho real de um desenvolvedor (ferramentas, situações do dia a dia, o que costuma ser cobrado em vagas).\n3. Se fizer sentido, mostre um exemplo curto de código comentado.\n4. Faça 3 perguntas para eu responder antes de seguir; corrija depois.\n5. Proponha um exercício prático para eu resolver no meu computador e enviar para correção. Não mostre a solução até eu tentar; se eu travar, dê dicas primeiro.`;

export const promptRevisao = (d) =>
  `Concluí o componente "${d.n}" no meu estudo de ADS. Tópicos:\n- ${d.t.join("\n- ")}\n\nFaça comigo uma simulação de entrevista técnica para vaga júnior sobre esse conteúdo: 8 perguntas (conceituais e práticas) e 1 desafio de código ou de caso. Uma pergunta por vez, espere minha resposta, avalie como um entrevistador avaliaria e, no final, dê uma nota e os pontos a revisar.`;

export const pedido = (d, o) =>
  o === "pdf"
    ? `Crie a apostila em PDF da disciplina "${d.n}" da minha plataforma de estudos de ADS, no mesmo formato da apostila de Lógica de Programação: capítulos pelos tópicos (${d.t.join("; ")}), exemplos de gestão e contabilidade, código executado e conferido, exercícios e gabarito.`
    : `Crie o vídeo de demonstração da disciplina "${d.n}" da minha plataforma de estudos de ADS, no mesmo formato do vídeo de Lógica, narrado com a voz Alex (Kokoro pm_alex) e legendas sincronizadas: mostre na prática a entrega "${d.p}", do problema ao resultado rodando.`;

export async function copiar(texto, botao) {
  try {
    await navigator.clipboard.writeText(texto);
    if (botao) {
      const o = botao.textContent;
      botao.textContent = "Copiado";
      setTimeout(() => (botao.textContent = o), 1400);
    }
    return true;
  } catch {
    window.prompt("Copie o texto abaixo:", texto);
    return false;
  }
}
