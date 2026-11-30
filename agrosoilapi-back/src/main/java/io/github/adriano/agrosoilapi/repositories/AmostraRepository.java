package io.github.adriano.agrosoilapi.repositories;

import io.github.adriano.agrosoilapi.models.Amostra;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AmostraRepository extends JpaRepository<Amostra, Long> {

    // Ordena as amostras por ordem crescente a partir do ID
    List<Amostra> findAllByOrderByIdAmostraAsc();

    // Consulta automática do Spring que retorna amostras pelo id da coleta
    List<Amostra> findByColetaIdColeta(Long idColeta);

    List<Amostra> findByColetaIdColetaAndUsuarioIdUsuario(Long idColeta, Integer idUsuario);


}
