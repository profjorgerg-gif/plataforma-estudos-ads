import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, firebaseConfigurado, provedorGoogle } from "./firebase";
import { EMAIL_AUTORIZADO } from "./firebaseConfig";
import { useProgresso } from "./useProgresso";
import Login from "./componentes/Login";
import Cabecalho from "./componentes/Cabecalho";
import Disciplinas from "./componentes/Disciplinas";
import DisciplinaModal from "./componentes/DisciplinaModal";
import { Analise, Carreira, Ferramentas, Metodo, Projetos, RitmoBackup } from "./componentes/Secoes";

const permitido = (u) => !EMAIL_AUTORIZADO || u?.email?.toLowerCase() === EMAIL_AUTORIZADO.toLowerCase();

export default function App() {
  const modoLocal = !firebaseConfigurado;
  const [usuario, setUsuario] = useState(null);
  const [verificando, setVerificando] = useState(!modoLocal);
  const [erro, setErro] = useState("");
  const [aberta, setAberta] = useState(null);
  const [st, atualizar, estado] = useProgresso(usuario);

  useEffect(() => {
    if (modoLocal) return;
    return onAuthStateChanged(auth, async (u) => {
      if (u && !permitido(u)) {
        setErro(`A conta ${u.email} não tem acesso a esta plataforma.`);
        await signOut(auth);
        setUsuario(null);
      } else {
        setUsuario(u);
      }
      setVerificando(false);
    });
  }, [modoLocal]);

  const entrar = async () => {
    setErro("");
    try {
      await signInWithPopup(auth, provedorGoogle);
    } catch (e) {
      if (e.code !== "auth/popup-closed-by-user") setErro("Não foi possível entrar. Tente de novo.");
    }
  };
  const fechar = useCallback(() => setAberta(null), []);

  if (verificando) return <div className="login"><div className="loginbox"><p>Carregando…</p></div></div>;
  if (!modoLocal && !usuario) return <Login entrar={entrar} erro={erro} />;

  return (
    <>
      <Cabecalho st={st} atualizar={atualizar} abrir={setAberta} usuario={usuario} sair={() => signOut(auth)} estado={estado} modoLocal={modoLocal} />
      <main>
        <Disciplinas st={st} abrir={setAberta} />
        <Ferramentas st={st} atualizar={atualizar} />
        <Projetos />
        <Carreira />
        <Analise />
        <Metodo />
        <RitmoBackup st={st} atualizar={atualizar} modoLocal={modoLocal} />
      </main>
      <footer><div className="wrap">Matriz-base: proposta de 2.400h em 5 semestres, revisada para estudo autodidata com foco no mercado de trabalho. Os links de estudo apontam para a documentação oficial de cada tecnologia.</div></footer>
      {aberta && <DisciplinaModal key={aberta} id={aberta} st={st} atualizar={atualizar} fechar={fechar} />}
    </>
  );
}
