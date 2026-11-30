package io.github.adriano.agrosoilapi.models;

public enum StatusColeta {

    ABERTA("Aberta"),
    FINALIZADA("Finalizada"),
    CANCELADA("Cancelada");

    private String descricao;

    StatusColeta(String descricao) {
        this.descricao = descricao;

    }

    public String getDescricao() {
        return descricao;
    }
}
