package com.anderson.monolito_spring.repository;

import com.anderson.monolito_spring.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
}
