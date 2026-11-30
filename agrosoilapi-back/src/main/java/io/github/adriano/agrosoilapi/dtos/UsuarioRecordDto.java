package io.github.adriano.agrosoilapi.dtos;

import io.github.adriano.agrosoilapi.models.TipoUsuario;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import java.util.List;

public record UsuarioRecordDto(

        @NotBlank(message = "Login é obrigatório")
        String login,

        @NotBlank(message = "Senha é obrigatório")
        @Pattern(
                regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&.#_-])[A-Za-z\\d@$!%*?&.#_-]{8,}$",
                message = "A senha deve ter no mínimo 8 caracteres, incluindo letra maiúscula, minúscula, número e caractere especial"
        )
        String senha,

        @NotNull(message = "Tipo de usuário é obrigatório")
        TipoUsuario tipo,

        @NotBlank(message = "Nome é obrigatório")
        String nome,

        @Email(message = "E-mail inválido")
        String email,

        @NotBlank(message = "Matrícula é obrigatória")
        String matricula,

        String curso,

        @NotNull
        Boolean status,

        List<String> roles
) {

    public UsuarioRecordDto {
        if (status == null) {
            status = true;
        }
    }

}
