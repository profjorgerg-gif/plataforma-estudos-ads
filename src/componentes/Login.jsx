export default function Login({ entrar, erro }) {
  return (
    <div className="login">
      <div className="loginbox">
        <p className="lk">ADS · Análise e Desenvolvimento de Sistemas</p>
        <h1>Plataforma de estudos</h1>
        <p>2.400 horas em 5 semestres, com apostilas, vídeos e entregas práticas para o portfólio. Entre com a sua conta Google para continuar de onde parou, no computador ou no celular.</p>
        <button className="pri" onClick={entrar}>Entrar com Google</button>
        {erro && <p className="err" role="alert">{erro}</p>}
      </div>
    </div>
  );
}
