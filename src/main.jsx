import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [online, setOnline] = useState(navigator.onLine);
  const [installPrompt, setInstallPrompt] = useState(null);
  const fileInput = useRef(null);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
    }
    const install = (event) => { event.preventDefault(); setInstallPrompt(event); };
    window.addEventListener("beforeinstallprompt", install);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      window.removeEventListener("beforeinstallprompt", install);
    };
  }, []);

  const previewUrl = file ? URL.createObjectURL(file) : null;
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  async function analyze(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    if (!online) { setError("Você está sem conexão. A análise exige internet; tente novamente quando estiver conectado."); return; }
    if (!consent) { setError("Confirme a autorização para enviar o conteúdo para análise."); return; }
    if (!message.trim() && !file) { setError("Cole a mensagem ou selecione um print para continuar."); return; }
    setBusy(true);
    try {
      const body = new FormData();
      if (message.trim()) body.append("text", message.trim());
      if (file) body.append("image", file);
      body.append("consent", "true");
      const response = await fetch("/api/analyze", { method: "POST", body });
      if (!response.ok) throw new Error(response.status === 404
        ? "A análise por IA ainda não está conectada a este protótipo. Nenhuma conclusão foi gerada."
        : "Não foi possível concluir a análise. Tente novamente mais tarde.");
      const data = await response.json();
      if (!data || !data.explanation) throw new Error("O serviço retornou uma resposta incompleta. Nenhuma conclusão foi exibida.");
      setResult(data);
    } catch (err) {
      setError(err.message || "Falha de conexão. Nenhuma análise foi concluída.");
    } finally { setBusy(false); }
  }

  function speak() {
    if (!result?.explanation || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(result.explanation));
  }
  function stopSpeak() { window.speechSynthesis?.cancel(); }
  async function install() {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="/" aria-label="Antes de Clicar, início">
        <span className="brand-mark">+</span><span>antes de <b>clicar</b></span>
      </a>
      <div className={`connection ${online ? "is-online" : "is-offline"}`}><i />{online ? "Conectado" : "Sem conexão"}</div>
    </header>

    <main>
      <section className="hero">
        <div className="eyebrow"><span /> UM MOMENTO ANTES DE AGIR</div>
        <h1>Recebeu uma cobrança<br/>ou pedido de dinheiro?</h1>
        <p className="hero-copy">Respire. Vamos entender a mensagem e descobrir o que vale a pena verificar antes de pagar ou transferir.</p>
        <div className="hero-note"><span className="shield">✓</span><span><b>Você decide o próximo passo.</b><br/>A ferramenta orienta, mas não confirma a identidade de quem enviou.</span></div>
      </section>

      <section className="workspace" aria-labelledby="form-title">
        <div className="section-heading">
          <div><div className="step-label">PASSO 1 DE 2</div><h2 id="form-title">Compartilhe o conteúdo</h2></div>
          <span className="optional">Somente o que desejar</span>
        </div>
        <form onSubmit={analyze}>
          <label className="field-label" htmlFor="message">Cole aqui o texto da mensagem</label>
          <textarea id="message" value={message} onChange={e => setMessage(e.target.value)} placeholder="Ex.: Oi, troquei de número. Você pode fazer um Pix para mim? É urgente..." rows="5" maxLength="6000" />
          <div className="field-foot"><span>Não inclua senhas ou códigos de acesso.</span><span>{message.length}/6000</span></div>

          <div className="or-divider"><span>OU</span></div>
          <input ref={fileInput} className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" onChange={e => {
            const selected = e.target.files?.[0] || null;
            if (selected && selected.size > 8 * 1024 * 1024) {
              setFile(null);
              e.target.value = "";
              setError("A imagem ultrapassa o limite de 8 MB. Escolha um arquivo menor.");
              return;
            }
            setFile(selected);
            setError("");
          }} />
          <button className="upload-area" type="button" onClick={() => fileInput.current?.click()}>
            <span className="upload-icon">↑</span><span><b>{file ? "Trocar imagem" : "Adicionar print ou imagem"}</b><small>JPG, PNG ou WEBP · até 8 MB</small></span><span className="upload-action">Escolher arquivo</span>
          </button>
          {file && <div className="file-preview"><img src={previewUrl} alt="Prévia da imagem selecionada"/><div><b>{file.name}</b><small>{(file.size / 1024 / 1024).toFixed(2)} MB</small></div><button type="button" className="remove" onClick={() => {setFile(null); if(fileInput.current) fileInput.current.value="";}} aria-label="Remover imagem">×</button></div>}

          <label className="consent">
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} />
            <span>Autorizo o envio do texto ou da imagem selecionada para análise. Entendo que o conteúdo pode conter dados pessoais e que devo compartilhar apenas o necessário.</span>
          </label>
          {error && <div className="error-message" role="alert">{error}</div>}
          <button className="primary-button" type="submit" disabled={busy || !online}>{busy ? "Enviando para análise…" : "Analisar conteúdo"} <span>→</span></button>
          <p className="privacy-note">O conteúdo não é salvo para consulta offline neste protótipo. Evite enviar dados sensíveis.</p>
        </form>
      </section>

      {result && <section className="result-card" aria-live="polite">
        <div className="step-label">PASSO 2 DE 2</div><h2>O que observamos</h2>
        <p>{result.explanation}</p>
        {result.request && <p><b>O que está sendo pedido:</b> {result.request}</p>}
        {Array.isArray(result.signals) && result.signals.length > 0 && <><h3>Sinais que merecem atenção</h3><ul>{result.signals.map((s,i)=><li key={i}>{s}</li>)}</ul></>}
        {result.nextSteps && <><h3>Como verificar</h3><p>{result.nextSteps}</p></>}
        {result.limitations && <p className="limits"><b>Limites:</b> {result.limitations}</p>}
        <div className="audio-actions"><button type="button" onClick={speak}>▶ Ouvir explicação</button><button type="button" onClick={stopSpeak}>Parar áudio</button></div>
      </section>}

      <section className="reminder">
        <div className="reminder-icon">!</div><div><h3>Antes de fazer um pagamento</h3><p>Confirme o pedido por outro canal que você já conhece. Não use apenas o telefone, link ou contato informado na própria mensagem.</p></div>
      </section>
      <section className="limits-grid">
        <div><span>01</span><b>Não é uma confirmação</b><p>Uma análise não prova que a mensagem é verdadeira ou falsa.</p></div>
        <div><span>02</span><b>Não abra links suspeitos</b><p>Verifique a cobrança diretamente no canal oficial da empresa ou instituição.</p></div>
        <div><span>03</span><b>Peça outra opinião</b><p>Se continuar em dúvida, converse com alguém de confiança por um canal conhecido.</p></div>
      </section>
    </main>
    <footer><span>ANTES DE CLICAR</span><span>Informação para decidir com mais calma.</span></footer>
    {installPrompt && <button className="install-button" onClick={install}>Instalar aplicativo</button>}
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
