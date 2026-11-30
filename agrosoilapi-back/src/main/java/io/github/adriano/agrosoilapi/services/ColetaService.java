package io.github.adriano.agrosoilapi.services;

import io.github.adriano.agrosoilapi.dtos.ColetaRecordDto;
import io.github.adriano.agrosoilapi.models.Coleta;
import io.github.adriano.agrosoilapi.models.Usuario;
import io.github.adriano.agrosoilapi.models.exception.ColetaNaoEncontradaException;
import io.github.adriano.agrosoilapi.repositories.ColetaRepository;
import io.github.adriano.agrosoilapi.security.SecurityService;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class ColetaService {

    private final ColetaRepository coletaRepository;
    private final SecurityService securityService;

    public ColetaService(ColetaRepository coletaRepository, SecurityService securityService) {
        this.coletaRepository = coletaRepository;
        this.securityService = securityService;
    }

    public Coleta salvar(ColetaRecordDto coletaDto) {
        final var coleta = new Coleta();
        Usuario usuario = securityService.obterUsuarioLogado();
        usuario.setIdUsuario(usuario.getIdUsuario());
        BeanUtils.copyProperties(coletaDto, coleta);   // converte o objeto coletaDto em um objeto do tipo coleta(Entity)
        coleta.setUsuario(usuario);

        return coletaRepository.save(coleta);
    }

    public List<Coleta> listarTodas() {
        return coletaRepository.findAllByOrderByIdColetaAsc();
    }

    public Coleta buscarPorId(Long id) {
        return coletaRepository.findById(id)
                .orElseThrow(() -> new ColetaNaoEncontradaException("Coleta não encontrada"));
    }
// Outra forma de fazer o metodo atualizar usando atualizando campo por campo com o SET
//    public Coleta atualizar(Long idColeta, ColetaRecordDto coletaDto) {
//
//        return coletaRepository.findById(idColeta)
//                .map(coleta -> {
//
//                    // Atualização manual campo por campo
//                    coleta.setLocal(coletaDto.local());
//                    coleta.setData(coletaDto.data());
//                    coleta.setCoordenador(coletaDto.coordenador());
//                    coleta.setStatus(coletaDto.status());
//
//                    return coletaRepository.save(coleta);
//                })
//                .orElseThrow(() -> new RuntimeException("Coleta não encontrada"));
//    }

    public Coleta atualizar(Long idColeta, ColetaRecordDto coletaDto) {

        return coletaRepository.findById(idColeta)
                .map(coleta -> {


                    BeanUtils.copyProperties(coletaDto, coleta, "idColeta");

                    return coletaRepository.save(coleta);
                })
                .orElseThrow(() -> new ColetaNaoEncontradaException("Coleta não encontrada"));
    }


    public void deletarPorID(Long idColeta) {

        if (!coletaRepository.existsById(idColeta)) {
            throw new ColetaNaoEncontradaException("Coleta não encontrada");
        }
        coletaRepository.deleteById(idColeta);
    }

    // Exportar pdf
    public List<Coleta> buscarColetasComAmostras() {
        return coletaRepository.buscarColetasComAmostras();
    }




}
