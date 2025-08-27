import React, { useState, useEffect } from "react";
import axios from "axios";
import ProdutoForm from "./ProdutoForm";
import ProdutoEdit from "./ProdutoEdit";

function ProdutoList() {
  const [produtos, setProdutos] = useState([]);
  const [editProduto, setEditProduto] = useState(null);

  useEffect(() => {
    fetchProdutos();
  }, []);

  const fetchProdutos = async () => {
    try {
      const response = await axios.get("http://localhost:8080/produtos");
      setProdutos(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleProdutoCriado = (novoProduto) => {
    setProdutos([...produtos, novoProduto]);
  };

  const handleProdutoAtualizado = (produtoAtualizado) => {
    setProdutos(
      produtos.map((p) => (p.id === produtoAtualizado.id ? produtoAtualizado : p))
    );
    setEditProduto(null);
  };

  const handleEditar = (produto) => {
    setEditProduto(produto);
  };

  const handleDeletar = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/produtos/${id}`);
      setProdutos(produtos.filter((p) => p.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      {editProduto ? (
        <ProdutoEdit
          produto={editProduto}
          onProdutoAtualizado={handleProdutoAtualizado}
          onCancelar={() => setEditProduto(null)}
        />
      ) : (
        <ProdutoForm onProdutoCriado={handleProdutoCriado} />
      )}

      <h2>Produtos Cadastrados</h2>
      <ul>
        {produtos.map((produto) => (
          <li key={produto.id}>
            {produto.nome} - R$ {produto.preco} - {produto.descricao}{" "}
            <button onClick={() => handleEditar(produto)}>Editar</button>
            <button onClick={() => handleDeletar(produto.id)}>Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProdutoList;
