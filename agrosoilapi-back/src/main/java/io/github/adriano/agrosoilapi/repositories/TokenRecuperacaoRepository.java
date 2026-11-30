package io.github.adriano.agrosoilapi.repositories;

import io.github.adriano.agrosoilapi.models.TokenRecuperacao;
import io.github.adriano.agrosoilapi.models.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TokenRecuperacaoRepository extends JpaRepository<TokenRecuperacao, Long> {

    Optional<TokenRecuperacao> findByToken(String token);

    Optional<TokenRecuperacao> findByUsuario(Usuario usuario);


}
