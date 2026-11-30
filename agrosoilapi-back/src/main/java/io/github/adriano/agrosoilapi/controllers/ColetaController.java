package io.github.adriano.agrosoilapi.controllers;

import io.github.adriano.agrosoilapi.dtos.ColetaRecordDto;
import io.github.adriano.agrosoilapi.models.Coleta;
import io.github.adriano.agrosoilapi.models.Usuario;
import io.github.adriano.agrosoilapi.security.SecurityService;
import io.github.adriano.agrosoilapi.services.ColetaService;
import io.github.adriano.agrosoilapi.services.PdfAmostraService;
import jakarta.validation.Valid;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/coleta")
public class ColetaController {

    private final ColetaService coletaService;
    private final SecurityService securityService;
    private final PdfAmostraService pdfAmostraService;

    public ColetaController(ColetaService coletaService, SecurityService securityService, PdfAmostraService pdfAmostraService) {
        this.coletaService = coletaService;
        this.securityService = securityService;
        this.pdfAmostraService = pdfAmostraService;
    }

    @PostMapping
//    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<Coleta> salvar(@RequestBody @Valid ColetaRecordDto coletaDto) {


        return ResponseEntity.status(HttpStatus.CREATED).body(coletaService.salvar(coletaDto));
    }

    @GetMapping
//    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<List<Coleta>> listarTodas() {
        return ResponseEntity.status(HttpStatus.OK).body(coletaService.listarTodas());
    }

    @GetMapping("/{id}")
//    @PreAuthorize("hasAnyRole('COORDENADOR','BOLSISTA')")
    public ResponseEntity<Coleta> buscarPorId(@PathVariable Long id) {

        Coleta coleta = coletaService.buscarPorId(id);
        return ResponseEntity.ok(coleta);
    }

    @PutMapping("/{id}")
//    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<Coleta> atualizar(
            @PathVariable Long id,
            @RequestBody @Valid ColetaRecordDto coletaDto) {

        Usuario usuarioLogado = securityService.obterUsuarioLogado();

        Coleta coletaAtualizada = coletaService.atualizar(id, coletaDto);

        // associa o usuário à coleta
        coletaAtualizada.setUsuario(usuarioLogado);

        return ResponseEntity.ok(coletaAtualizada);
    }

    @DeleteMapping("/{id}")
//    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {

        try {
            coletaService.deletarPorID(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Exportar PDF
    @GetMapping("/exportar/pdf-completo")
    public ResponseEntity<InputStreamResource> exportarPdfCompleto() {

        List<Coleta> coletas = coletaService.buscarColetasComAmostras();

        var pdf = pdfAmostraService.gerarPdfComColetas(coletas);

        HttpHeaders headers = new HttpHeaders();
        headers.add("Content-Disposition", "inline; filename=coletas_amostras.pdf");

        return ResponseEntity
                .ok()
                .headers(headers)
                .body(new InputStreamResource(pdf));
    }



}
