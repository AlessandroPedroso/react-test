import { useState } from "react";

function App() {
  const [message, setMessage] = useState("Bem vindo ao projeto!");
  return (
    <main>
      <h1 className="titulo">Alessandro</h1>
      <p>{message}</p>
      <button onClick={() => setMessage("Estudando testes com react.js")}>
        Alterar mensagem
      </button>
    </main>
  );
}

export default App;
