package io.github.adriano.agrosoilapi.services;

import io.github.adriano.agrosoilapi.dtos.AmostraRecordDto;
import io.github.adriano.agrosoilapi.models.Amostra;
import io.github.adriano.agrosoilapi.models.exception.AmostraNaoEncontradaException;
import io.github.adriano.agrosoilapi.models.Usuario;
import io.github.adriano.agrosoilapi.models.exception.ColetaFuturaException;
import io.github.adriano.agrosoilapi.repositories.AmostraRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AmostraService {

    private final AmostraRepository amostraRepository;
    private final ColetaService coletaService;

    public AmostraService(AmostraRepository amostraRepository, ColetaService coletaService) {
        this.amostraRepository = amostraRepository;
        this.coletaService = coletaService;
    }

    // CREATE --- entender melhor
    public Amostra salvar(Amostra amostra) {
        var coleta = coletaService.buscarPorId(amostra.getColeta().getIdColeta());

        if (coleta.getData().isAfter(java.time.LocalDate.now())) {
            throw new ColetaFuturaException("Não é possível gerenciar amostras de uma coleta com data futura.");
        }


        amostra.setColeta(coleta);
        return amostraRepository.save(amostra);
    }


    // READ - listar todas
    public List<Amostra> listarTodas() {
        return amostraRepository.findAllByOrderByIdAmostraAsc();
    }

    // READ - buscar por ID
    public Amostra buscarPorId(Long id) {
        return amostraRepository.findById(id).orElseThrow(() -> new AmostraNaoEncontradaException("Amostra não encontrada"));
    }

    // UPDATE
// Outra forma de fazer o metodo atualizar usando campo por campo com o SET(mais confiavel, principalmente em grandes aplicações)
//    public Amostra atualizar(Long idAmostra, Amostra dados) {
//        return amostraRepository.findById(idAmostra)
//                .map(amostra -> {
//                    amostra.setResponsavel(dados.getResponsavel());
//                    amostra.setProfundidade(dados.getProfundidade());
//                    amostra.setTratamento(dados.getTratamento());
//                    amostra.setTalhao(dados.getTalhao());
//                    amostra.setParcela(dados.getParcela());
//                    amostra.setVertice(dados.getVertice());
//                    amostra.setObservacao(dados.getObservacao());
//                    amostra.setColeta(dados.getColeta());
//                    amostra.setUsuario(dados.getUsuario());
//                    return amostraRepository.save(amostra);
//                })
//                .orElseThrow(() -> new RuntimeException("Amostra não encontrada"));
//    }


    public Amostra atualizar(Long idAmostra, AmostraRecordDto amostraDto) {

        var coleta = coletaService.buscarPorId(amostraDto.idColeta());

        // VALIDAÇÃO DE DATA FUTURA
        if (coleta.getData().isAfter(LocalDate.now())) {
            throw new ColetaFuturaException("Não é possível alterar amostras de uma coleta futura.");
        }

        return amostraRepository.findById(idAmostra)
                .map(amostra -> {
                    BeanUtils.copyProperties(amostraDto, amostra, "idAmostra");
                    amostra.setColeta(coleta);
                    return amostraRepository.save(amostra);
                })
                .orElseThrow(() -> new AmostraNaoEncontradaException("Amostra não encontrada"));
    }

    // DELETE
    public void deletarPorId(Long idAmostra) {

        Amostra amostra = amostraRepository.findById(idAmostra)
                .orElseThrow(() -> new AmostraNaoEncontradaException("Amostra não encontrada"));

        amostraRepository.delete(amostra);
    }

    // Busca todas as amostras que pertencem à coleta informada
    public List<Amostra> buscarPorColeta(Long idColeta){

        var coleta = coletaService.buscarPorId(idColeta);

        if (coleta.getData().isAfter(LocalDate.now())) {
            throw new RuntimeException("Coleta ainda não disponível.");
        }

        return amostraRepository.findByColetaIdColeta(idColeta);
    }
// novo
    public List<Amostra> buscarPorColetaEUsuario(Long idColeta, Integer idUsuario) {
        return amostraRepository
                .findByColetaIdColetaAndUsuarioIdUsuario(idColeta, idUsuario);
    }

    public List<Amostra> buscarPorColetaComRegra(Long idColeta, Usuario usuarioLogado) {

        var coleta = coletaService.buscarPorId(idColeta);

        //  Regra 1: data futura
        if (coleta.getData().isAfter(LocalDate.now())) {
            throw new RuntimeException("Coleta ainda não disponível.");
        }

        //  Regra 2: perfil do usuário
        if (usuarioLogado.getTipo().name().equals("COORDENADOR")) {
            return amostraRepository.findByColetaIdColeta(idColeta);
        }

        // Regra 3: bolsista só vê o dele
        return amostraRepository
                .findByColetaIdColetaAndUsuarioIdUsuario(
                        idColeta,
                        usuarioLogado.getIdUsuario()
                );
    }

}
