import { useState } from "react";
import "./ArrayPush.css";

export default function ArrayPush() {
  const [lista, setLista] = useState(["João", "Leonardo"]);

  function adicionar() {
    setLista([...lista, "Rafael"]);
  }

  function remover() {
    setLista(lista.slice(0, -1));
  }

  function adicionarInicio() {
    const novaLista = [...lista];
    novaLista.unshift("Enzo");
    setLista(novaLista);
  }

  function removerInicio() {
    const novaLista = [...lista];
    novaLista.shift();
    setLista(novaLista);
  }

  function alterar() {
    const novaLista = [...lista];
    novaLista[0] = "Igor";
    setLista(novaLista);
  }

  return (
    <div className="lista">
      <div>
        <ul className="lista-nomes">
  {lista.map((nome, index) => (
    <li key={index} className="item">
      {nome}
    </li>
  ))}
</ul>
        <button className="btn adicionar" onClick={adicionar}>Adicionar</button>
<button className="btn inicio" onClick={adicionarInicio}>Adicionar Início</button>
<button className="btn remover" onClick={remover}>Remover</button>
<button className="btn removerInicio" onClick={removerInicio}>Remover Início</button>
<button className="btn alterar" onClick={alterar}>Alterar</button>
      </div>
    </div>
  );
}