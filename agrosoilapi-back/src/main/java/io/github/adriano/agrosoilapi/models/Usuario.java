package io.github.adriano.agrosoilapi.models;


import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonSubTypes;
import io.hypersistence.utils.hibernate.type.array.ListArrayType;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.ToString;

import java.util.List;

@Entity
@Table(name = "tb_usuario")
@Data
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idUsuario;

    @Column(name = "Login", unique = true, nullable = false)
    @NotBlank
    private String login;

    @Column(name = "Senha", nullable = false)
    @NotBlank
    private String senha;

    @Enumerated(EnumType.STRING)
    @Column(name = "Tipo de usuário", nullable = false)
    @NotNull
    private TipoUsuario tipo;

    @Column(name = "nome", nullable = false)
    @NotBlank
    private String nome;

    @Column(name = "E-mail", unique = true,  nullable = false)
    @Email
    @NotBlank
    private String email;

    @Column(name = "Matrícula", length = 11, unique = true, nullable = false)
    @NotBlank
    private String matricula;

    private String curso;

    @Column(name = "Status", nullable = false)
    @NotNull
    private Boolean status = true;

    // Usuário coordena várias coletas
    @OneToMany(mappedBy = "usuario", cascade = CascadeType.ALL)
    @JsonBackReference
    @ToString.Exclude
    private List<Coleta> coletas;

    // Usuário é responsável por várias amostras
    @OneToMany(mappedBy = "usuario", cascade = CascadeType.ALL)
    @JsonManagedReference
    @ToString.Exclude
    private List<Amostra> amostras;

    @JsonSubTypes.Type(ListArrayType.class)
    @Column(name = "roles", columnDefinition = "varchar[]")
    private List<String> roles;


}
