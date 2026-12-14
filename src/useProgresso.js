import { useEffect, useRef, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const VAZIO = { done: {}, notes: {}, tools: {}, ritmo: 10, sem: 0, tf: -1 };
const CHAVE_LOCAL = "ads-plataforma-v2";

function lerLocal() {
  try {
    const r = localStorage.getItem(CHAVE_LOCAL);
    return r ? { ...VAZIO, ...JSON.parse(r) } : VAZIO;
  } catch {
    return VAZIO;
  }
}

// Progresso do estudante: no Firestore (progresso/{uid}) quando há login; no navegador em modo local.
export function useProgresso(usuario) {
  const [st, setSt] = useState(VAZIO);
  const [estado, setEstado] = useState("carregando"); // carregando | pronto | salvando | salvo | erro
  const carregado = useRef(false);
  const timer = useRef(null);

  useEffect(() => {
    carregado.current = false;
    if (!usuario) {
      setSt(lerLocal()); carregado.current = true; setEstado("pronto");
      return;
    }
    setEstado("carregando");
    getDoc(doc(db, "progresso", usuario.uid))
      .then((snap) => {
        setSt(snap.exists() ? { ...VAZIO, ...snap.data() } : lerLocal());
        carregado.current = true; setEstado("pronto");
      })
      .catch(() => setEstado("erro"));
  }, [usuario]);

  function atualizar(fn) {
    setSt((anterior) => {
      const novo = typeof fn === "function" ? fn(anterior) : fn;
      if (carregado.current) {
        clearTimeout(timer.current);
        setEstado("salvando");
        timer.current = setTimeout(() => {
          if (usuario) {
            setDoc(doc(db, "progresso", usuario.uid), { ...novo, atualizadoEm: new Date().toISOString() })
              .then(() => setEstado("salvo"))
              .catch(() => setEstado("erro"));
          } else {
            try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(novo)); } catch { /* sem armazenamento */ }
            setEstado("salvo");
          }
        }, 700);
      }
      return novo;
    });
  }

  return [st, atualizar, estado];
}
