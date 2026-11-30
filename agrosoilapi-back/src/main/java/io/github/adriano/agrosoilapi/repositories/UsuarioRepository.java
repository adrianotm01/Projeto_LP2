package io.github.adriano.agrosoilapi.repositories;

import io.github.adriano.agrosoilapi.models.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {

    // Ordena os usuários por ordem crescente a partir do ID
    List<Usuario> findAllByOrderByIdUsuarioAsc();

    // Metodo para autenticação
    Usuario findByLogin(String login);

    Optional<Usuario> findByEmail(String email);

    Usuario findByMatricula(String matricula);




}
