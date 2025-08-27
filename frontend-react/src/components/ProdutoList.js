import React, { useEffect, useState } from "react";
import axios from "axios";

function ProdutoList() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/produtos")
         .then(res => setProdutos(res.data))
         .catch(err => console.error(err));
  }, []);

  return (
    <ul>
      {produtos.map(p => (
        <li key={p.id}>{p.nome} - R$ {p.preco}</li>
      ))}
    </ul>
  );
}

export default ProdutoList;
