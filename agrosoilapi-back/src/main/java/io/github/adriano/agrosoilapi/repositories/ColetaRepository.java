package io.github.adriano.agrosoilapi.repositories;

import io.github.adriano.agrosoilapi.models.Coleta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ColetaRepository extends JpaRepository<Coleta, Long> {

    // Ordena as coletas por ordem crescente a partir do ID
    List<Coleta> findAllByOrderByIdColetaAsc();


    // Ordena o buscar coletas por ID
    @Query("SELECT DISTINCT c FROM Coleta c LEFT JOIN FETCH c.amostras ORDER BY c.idColeta ASC")
    List<Coleta> buscarColetasComAmostras();



}
