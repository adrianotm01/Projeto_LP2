package io.github.adriano.agrosoilapi.services;

import io.github.adriano.agrosoilapi.models.TokenRecuperacao;
import io.github.adriano.agrosoilapi.models.Usuario;
import io.github.adriano.agrosoilapi.models.ValidadorSenha;
import io.github.adriano.agrosoilapi.repositories.TokenRecuperacaoRepository;
import io.github.adriano.agrosoilapi.repositories.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RecuperacaoSenhaService {

    private final UsuarioRepository usuarioRepository;
    private final TokenRecuperacaoRepository tokenRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    public void solicitarRecuperacao(String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        String token = UUID.randomUUID().toString();

        TokenRecuperacao tokenRecuperacao = tokenRepository
                .findByUsuario(usuario)
                .orElse(new TokenRecuperacao());

        tokenRecuperacao.setToken(token);
        tokenRecuperacao.setUsuario(usuario);
        tokenRecuperacao.setDataExpiracao(LocalDateTime.now().plusMinutes(30));

        tokenRepository.save(tokenRecuperacao);

        String link = "http://localhost:5173/resetarsenha?token=" + token;

        emailService.enviarEmail(
                usuario.getEmail(),
                "Recuperação de senha",
                 link
        );
    }

    public void redefinirSenha(String token, String novaSenha) {
        ValidadorSenha.validar(novaSenha);
        TokenRecuperacao tokenRecuperacao = tokenRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Token inválido"));

        if (tokenRecuperacao.getDataExpiracao().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Token expirado");
        }

        Usuario usuario = tokenRecuperacao.getUsuario();
        usuario.setSenha(passwordEncoder.encode(novaSenha));

        usuarioRepository.save(usuario);

        tokenRepository.delete(tokenRecuperacao);
    }


}
