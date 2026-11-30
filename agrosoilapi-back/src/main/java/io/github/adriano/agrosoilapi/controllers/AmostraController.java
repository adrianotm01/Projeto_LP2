package io.github.adriano.agrosoilapi.controllers;

import io.github.adriano.agrosoilapi.dtos.AmostraRecordDto;
import io.github.adriano.agrosoilapi.models.Amostra;
import io.github.adriano.agrosoilapi.models.Coleta;
import io.github.adriano.agrosoilapi.models.Usuario;
import io.github.adriano.agrosoilapi.security.SecurityService;
import io.github.adriano.agrosoilapi.services.AmostraService;
import io.github.adriano.agrosoilapi.services.PdfAmostraService;
import jakarta.validation.Valid;
import org.springframework.beans.BeanUtils;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/amostra")
public class AmostraController {

    private final AmostraService amostraService;
    private final PdfAmostraService pdfAmostraService;
    private final SecurityService securityService;

    public AmostraController(AmostraService amostraService, PdfAmostraService pdfAmostraService, SecurityService securityService) {
        this.amostraService = amostraService;
        this.pdfAmostraService = pdfAmostraService;
        this.securityService = securityService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<Amostra> salvar(@RequestBody @Valid AmostraRecordDto amostraDto) {

        var amostra = new Amostra();

        Usuario usuarioLogado = securityService.obterUsuarioLogado();

        // associa o usuário à coleta
        amostra.setUsuario(usuarioLogado);

        BeanUtils.copyProperties(amostraDto, amostra);
        amostra.setColeta(new Coleta(amostraDto.idColeta()));
        return ResponseEntity.status(HttpStatus.CREATED).body(amostraService.salvar(amostra));

    }

    @GetMapping
    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<List<Amostra>> listarTodas() {
        return ResponseEntity.status(HttpStatus.OK).body(amostraService.listarTodas());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<Amostra> buscarPorId(@PathVariable Long id) {

        Amostra amostra = amostraService.buscarPorId(id);


        return ResponseEntity.ok(amostra);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<Amostra> atualizar(
            @PathVariable Long id,
            @RequestBody @Valid AmostraRecordDto amostraDto) {

        Usuario usuarioLogado = securityService.obterUsuarioLogado();
        var amostraAtualizada = amostraService.atualizar(id, amostraDto);
        //amostraAtualizada.setUsuario(usuarioLogado);
        amostraAtualizada = amostraService.salvar(amostraAtualizada);

        return ResponseEntity.ok(amostraAtualizada);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        amostraService.deletarPorId(id);
        return ResponseEntity.noContent().build();
    }

    // Retorna todas as amostras associadas a uma coleta específica
    @GetMapping("/coleta/{id}")
    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<List<Amostra>> buscarPorColeta(@PathVariable Long id) {

        Usuario usuarioLogado = securityService.obterUsuarioLogado();

        List<Amostra> amostras = amostraService
                .buscarPorColetaComRegra(id, usuarioLogado);

        return ResponseEntity.ok(amostras);
    }
}
