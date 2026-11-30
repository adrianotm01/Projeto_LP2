package io.github.adriano.agrosoilapi.dtos;

import io.github.adriano.agrosoilapi.models.StatusColeta;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record ColetaRecordDto(

        Long idColeta,
        @NotBlank
        String local,

        @NotNull
        LocalDate data,

        @NotBlank
        String coordenador,

        StatusColeta status,

        String login
) {
}
