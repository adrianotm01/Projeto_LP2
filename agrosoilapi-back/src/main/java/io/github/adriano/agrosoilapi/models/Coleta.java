package io.github.adriano.agrosoilapi.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "tb_coleta")
@Data
@NoArgsConstructor
public class Coleta {
    public Coleta(Long idColeta) {
        this.idColeta = idColeta;
    }

    @Id
    @Column(name = "idColeta")
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long idColeta;

    @NotBlank
    @Column(name = "local")
    private String local;

    @NotNull
    @Column(name = "data")
    private LocalDate data;

    @NotBlank
    @Column(name = "coordenador")
    private String coordenador;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    //@NotBlank
    private StatusColeta status;

    // Uma coleta possui várias amostra
    @OneToMany(mappedBy = "coleta", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<Amostra> amostras;


    // Muitas coletas para um usuário
    @ManyToOne()
    @JoinColumn(name = "idUsuario", nullable = true)
    @JsonManagedReference
    private Usuario usuario;

}
