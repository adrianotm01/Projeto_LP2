package io.github.adriano.agrosoilapi.controllers.exceptions;

import io.github.adriano.agrosoilapi.dtos.ErroResposta;
import lombok.Getter;

@Getter
public class Excecao extends RuntimeException{
    private ErroResposta erroResposta;

    public Excecao(ErroResposta erroResposta) {
        super();
        this.erroResposta = erroResposta;
    }
}
