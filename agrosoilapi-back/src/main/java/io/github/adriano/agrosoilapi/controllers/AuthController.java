package io.github.adriano.agrosoilapi.controllers;

import io.github.adriano.agrosoilapi.security.JwtService;
import io.github.adriano.agrosoilapi.services.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UsuarioService usuarioService;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    @PostMapping("/login")
    public TokenResponse login(@RequestBody LoginRequest request){

        var usuario = usuarioService.obterPorLogin(request.login());

        if(usuario == null){
            throw new RuntimeException("Usuário inválido");
        }

        if(!encoder.matches(request.senha(), usuario.getSenha())){
            throw new RuntimeException("Senha inválida");
        }

        String role = usuario.getRoles().get(0);

        String token = jwtService.gerarToken(
                usuario.getNome(),
                usuario.getLogin(),
                role
        );

        return new TokenResponse(token);
    }

    // Endpoint para excluir conta
    @DeleteMapping("/delete")
    public ResponseEntity<String> excluirConta(@RequestParam String login) {
        boolean sucesso = usuarioService.excluirUsuario(login);
        if (sucesso) {
            return ResponseEntity.ok("Conta excluída com sucesso.");
        } else {
            return ResponseEntity.status(404).body("Usuário não encontrado.");
        }
    }
}

record LoginRequest(String login, String senha){}
record TokenResponse(String token){}