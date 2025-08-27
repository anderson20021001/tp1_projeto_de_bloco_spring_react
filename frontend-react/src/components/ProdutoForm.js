import React, { useState } from "react";
import axios from "axios";

function ProdutoForm({ onProdutoCriado }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const novoProduto = { nome, preco: parseFloat(preco), descricao };
      const response = await axios.post("http://localhost:8080/produtos", novoProduto);
      onProdutoCriado(response.data);
      setNome("");
      setPreco("");
      setDescricao("");
    } catch (error) {
      console.error("Erro ao criar produto:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Criar Produto</h2>
      <div>
        <label>Nome:</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} required />
      </div>
      <div>
        <label>Preço:</label>
        <input
          type="number"
          step="0.01"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Descrição:</label>
        <input value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </div>
      <button type="submit">Criar</button>
    </form>
  );
}

export default ProdutoForm;
