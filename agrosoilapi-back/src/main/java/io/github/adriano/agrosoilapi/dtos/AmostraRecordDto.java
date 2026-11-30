package io.github.adriano.agrosoilapi.dtos;

import jakarta.validation.constraints.NotBlank;

public record AmostraRecordDto(

        Long idAmostra,

        @NotBlank
        String responsavel,

        @NotBlank
        String profundidade,

        String tratamento,

        @NotBlank
        String talhao,

        @NotBlank
        String parcela,

        @NotBlank
        String vertice,

        String observacao,

        //@NotNull
        Long idColeta,

        Long idUsuario
) {
}
