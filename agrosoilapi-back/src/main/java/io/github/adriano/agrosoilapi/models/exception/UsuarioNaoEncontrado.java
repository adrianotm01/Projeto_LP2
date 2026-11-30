package io.github.adriano.agrosoilapi.models.exception;

import io.github.adriano.agrosoilapi.controllers.exceptions.Excecao;
import io.github.adriano.agrosoilapi.dtos.ErroResposta;
import org.springframework.http.HttpStatus;

public class UsuarioNaoEncontrado extends Excecao {
    public UsuarioNaoEncontrado(String mensagem) {
        super(ErroResposta.respostaPadrao(mensagem, HttpStatus.UNPROCESSABLE_CONTENT.value()));
    }
}
