package io.github.adriano.agrosoilapi.controllers.exceptions;

import io.github.adriano.agrosoilapi.dtos.ErroCampo;
import io.github.adriano.agrosoilapi.dtos.ErroResposta;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.ArrayList;
import java.util.List;

@RestControllerAdvice
public class GlobalExceptionHandler {

    //  acesso negado
    @ExceptionHandler(AccessDeniedException.class)
    @ResponseStatus(HttpStatus.FORBIDDEN)
    public ErroResposta handleAccesDeniedException(AccessDeniedException e){
        return new ErroResposta(
                HttpStatus.FORBIDDEN.value(),
                "Acesso Negado.",
                List.of()
        );
    }

    @ExceptionHandler(Excecao.class)
    public ResponseEntity<ErroResposta> handleExcecao(Excecao e){
        return new ResponseEntity<>(e.getErroResposta(), HttpStatus.valueOf(e.getErroResposta().status()));
    }

    // erro de integridade (duplicado)
    @ExceptionHandler(DataIntegrityViolationException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErroResposta handleDataIntegrityViolationException(DataIntegrityViolationException e){

        String mensagem = e.getMostSpecificCause().getMessage();

        List<ErroCampo> erros = new ArrayList<>();

        if (mensagem.contains("email") || mensagem.contains("E-mail")) {
            erros.add(new ErroCampo("email", "Este e-mail já está cadastrado."));
        }
        else if (mensagem.contains("matricula") || mensagem.contains("matrícula")) {
            erros.add(new ErroCampo("matricula", "Esta matrícula já existe."));
        }
        else if (mensagem.contains("login")) {
            erros.add(new ErroCampo("login", "Este login já existe."));
        }

        return new ErroResposta(
                HttpStatus.BAD_REQUEST.value(),
                "Erro de integridade",
                erros
        );
    }

    // VALIDAÇÃO (AQUI ENTRA A SENHA)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErroResposta handleValidationException(MethodArgumentNotValidException e){

        List<ErroCampo> erros = e.getBindingResult()
                .getFieldErrors()
                .stream()
                .map(error -> new ErroCampo(
                        error.getField(),
                        error.getDefaultMessage()
                ))
                .toList();

        return new ErroResposta(
                HttpStatus.BAD_REQUEST.value(),
                "Erro de validação",
                erros
        );
    }
}