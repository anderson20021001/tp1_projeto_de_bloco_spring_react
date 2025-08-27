import React, { useState, useEffect } from "react";
import axios from "axios";

function ProdutoEdit({ produto, onProdutoAtualizado }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");

  useEffect(() => {
    if (produto) {
      setNome(produto.nome);
      setPreco(produto.preco);
      setDescricao(produto.descricao);
    }
  }, [produto]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const produtoAtualizado = { nome, preco: parseFloat(preco), descricao };
      const response = await axios.put(`http://localhost:8080/produtos/${produto.id}`, produtoAtualizado);
      onProdutoAtualizado(response.data);
    } catch (error) {
      console.error("Erro ao atualizar produto:", error);
    }
  };

  if (!produto) return null; // Se não houver produto selecionado, não renderiza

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
          step="0.01"
          value={preco}
