import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

// Mostra na tela qualquer erro que impeça a plataforma de abrir, em vez de deixar a página em branco.
function mostrarErro(msg) {
  const root = document.getElementById("root");
  root.innerHTML = "";
  const box = document.createElement("div");
  box.style.cssText = "min-height:100vh;display:grid;place-items:center;background:#070f26;color:#fff;font:16px system-ui,sans-serif;padding:24px";
  const p = document.createElement("div");
  p.style.cssText = "max-width:640px";
  p.innerHTML = "<h2 style='margin:0 0 10px'>A plataforma não conseguiu abrir</h2><p style='color:#c5cee6'>Recarregue com Ctrl + F5. Se continuar, envie um print desta tela:</p>";
  const pre = document.createElement("pre");
  pre.style.cssText = "white-space:pre-wrap;background:#14306b;padding:12px;border-radius:8px;font-size:13px";
  pre.textContent = String(msg);
  p.appendChild(pre); box.appendChild(p); root.appendChild(box);
}

class LimiteDeErro extends React.Component {
  state = { erro: null };
  static getDerivedStateFromError(erro) { return { erro }; }
  componentDidCatch(erro) { console.error(erro); }
  render() {
    if (this.state.erro) {
      return (
        <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#070f26", color: "#fff", padding: 24 }}>
          <div style={{ maxWidth: 640 }}>
            <h2>A plataforma não conseguiu abrir</h2>
            <p style={{ color: "#c5cee6" }}>Recarregue com Ctrl + F5. Se continuar, envie um print desta tela:</p>
            <pre style={{ whiteSpace: "pre-wrap", background: "#14306b", padding: 12, borderRadius: 8, fontSize: 13 }}>{String(this.state.erro?.stack || this.state.erro)}</pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

import("./App.jsx")
  .then(({ default: App }) => {
    ReactDOM.createRoot(document.getElementById("root")).render(
      <React.StrictMode>
        <LimiteDeErro><App /></LimiteDeErro>
      </React.StrictMode>
    );
  })
  .catch((e) => mostrarErro(e?.stack || e));
