import React, { useState, useEffect } from "react";
import axios from "axios";

function ProdutoEdit({ produto, onProdutoAtualizado, onCancelar }) {
  const [nome, setNome] = useState(produto.nome);
  const [preco, setPreco] = useState(produto.preco);
  const [descricao, setDescricao] = useState(produto.descricao);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:8080/produtos/${produto.id}`,
        { nome, preco: parseFloat(preco), descricao }
      );
      onProdutoAtualizado(response.data);
    } catch (error) {
      console.error("Erro ao atualizar produto:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Editar Produto</h2>
      <div>
        <label>Nome:</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} required />
      </div>
      <div>
        <label>Preço:</label>
        <input
          type="number"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Descrição:</label>
        <input
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
      </div>
      <button type="submit">Atualizar</button>
      <button type="button" onClick={onCancelar}>Cancelar</button>
    </form>
  );
}

export default ProdutoEdit;
