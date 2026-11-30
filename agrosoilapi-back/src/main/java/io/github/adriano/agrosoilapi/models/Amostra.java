package io.github.adriano.agrosoilapi.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.ToString;

@Entity
@Table(name = "tb_amostra")
@Data
public class Amostra {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long idAmostra;

//    @Column(name = "codigoAmostra") // mudar o tipo para Long, e talvez colocar @GeneratedValue(strategy = GenerationType.AUTO), pois o codigo é gerado pelo sistema
//    private String codigoAmostra; //teste do github

    @NotBlank
    @Column(name = "responsavel")
    private String responsavel;

    @NotBlank
    @Column(name = "profundidade")
    private String profundidade;

    @Column(name = "tratamento") // sem validação pois nao é obrigatório
    private String tratamento;

    @NotBlank
    @Column(name = "talhao")
    private String talhao;

    @NotBlank
    @Column(name = "parcela")
    private String parcela;

    @NotBlank
    @Column(name = "vertice")
    private String vertice;

    @Column(name = "observacao")
    private String observacao;

    // Muitas amostras pertencem a uma coleta
    @ManyToOne
    @JoinColumn(name = "idColeta")
    @JsonBackReference
    @ToString.Exclude
    private Coleta coleta;

    // Muitas amostras pertencem a um usuário
    @ManyToOne
    @JoinColumn(name = "idUsuario", nullable = true)
    @JsonBackReference
    @ToString.Exclude
    private Usuario usuario;


}
