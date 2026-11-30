package io.github.adriano.agrosoilapi.models;

public class ValidadorSenha {

    public static void validar(String senha) {
        if (senha.length() < 8)
            throw new RuntimeException("Senha deve ter no mínimo 8 caracteres");

        if (!senha.matches(".*[A-Z].*"))
            throw new RuntimeException("Senha deve conter pelo menos uma letra maiúscula");

        if (!senha.matches(".*[a-z].*"))
            throw new RuntimeException("Senha deve conter pelo menos uma letra minúscula");

        if (!senha.matches(".*\\d.*"))
            throw new RuntimeException("Senha deve conter pelo menos um número");

        if (!senha.matches(".*[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>/?].*"))
            throw new RuntimeException("Senha deve conter pelo menos um caractere especial");
    }
}
