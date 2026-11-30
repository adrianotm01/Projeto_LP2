package io.github.adriano.agrosoilapi.controllers;

import io.github.adriano.agrosoilapi.services.RecuperacaoSenhaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/recuperacao")
@RequiredArgsConstructor
@CrossOrigin("*")
public class RecuperacaoSenhaController {

    private final RecuperacaoSenhaService service;

    @PostMapping("/solicitar")
    public ResponseEntity<?> solicitar(@RequestParam String email) {
        service.solicitarRecuperacao(email);
        return ResponseEntity.ok("Email enviado");
    }

    @PostMapping("/redefinir")
    public ResponseEntity<?> redefinir(
            @RequestParam String token,
            @RequestParam String novaSenha
    ) {
        service.redefinirSenha(token, novaSenha);
        return ResponseEntity.ok("Senha redefinida com sucesso");
    }
}
