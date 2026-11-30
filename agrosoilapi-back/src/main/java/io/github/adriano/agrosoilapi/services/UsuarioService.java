package io.github.adriano.agrosoilapi.services;

import io.github.adriano.agrosoilapi.controllers.exceptions.Excecao;
import io.github.adriano.agrosoilapi.dtos.ErroCampo;
import io.github.adriano.agrosoilapi.dtos.ErroResposta;
import io.github.adriano.agrosoilapi.dtos.UserUpdateRecordDto;
import io.github.adriano.agrosoilapi.models.Usuario;
import io.github.adriano.agrosoilapi.models.exception.UsuarioNaoEncontrado;
import io.github.adriano.agrosoilapi.repositories.UsuarioRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder encoder;


    public UsuarioService(UsuarioRepository usuarioRepository, PasswordEncoder encoder) {
        this.usuarioRepository = usuarioRepository;
        this.encoder = encoder;
    }

    // Novo metodo para autenticação

    public Usuario obterPorLogin(String login){
        return usuarioRepository.findByLogin(login);
    }

    // CREATE
    public Usuario salvar(Usuario usuario) {

        // REGRA DE NEGÓCIO
        if (usuario.getTipo().name().equals("COORDENADOR")) {
            usuario.setCurso(null); // remove curso
        }

        if (usuario.getTipo().name().equals("BOLSISTA")) {
            if (usuario.getCurso() == null || usuario.getCurso().isBlank()) {
                throw new RuntimeException("Curso é obrigatório para bolsista");
            }
        }

        var senha = usuario.getSenha();
        usuario.setSenha(encoder.encode(senha));
        usuario.setRoles(List.of(usuario.getTipo().name()));
        ErroResposta erroResposta;

        List<ErroCampo> erros = new ArrayList<>();
        if(usuarioRepository.findByEmail(usuario.getEmail()).isPresent()){
            erros.add(new ErroCampo("email", "Este e-mail já está em uso. Tente outro."));
        }
        if(usuarioRepository.findByMatricula(usuario.getMatricula()) != null){
            erros.add(new ErroCampo("matricula", "Este número de matrícula já existe."));
        }
        if(usuarioRepository.findByLogin(usuario.getLogin()) != null){
            erros.add(new ErroCampo("login", "Este número de matrícula já existe."));
        }
        erroResposta = new ErroResposta(400, "eRRO", erros);
        if (erros.isEmpty()){
            return usuarioRepository.save(usuario);
        }
        throw new Excecao(erroResposta);
    }

    // READ - listar todos
    public List<Usuario> listarTodos() {
        return usuarioRepository.findAllByOrderByIdUsuarioAsc();
    }

    // READ - buscar por id
    public Usuario buscarPorId(Integer idUsuario) {
        return usuarioRepository.findById(idUsuario)
                .orElseThrow(() -> new UsuarioNaoEncontrado("Usuário não encontrado"));
    }

//    // UPDATE
//    public Usuario atualizar(Integer idUsuario, Usuario dados) {
//        return usuarioRepository.findById(idUsuario)
//                .map(usuario -> {
//                    usuario.setTipo(dados.getTipo());
//                    usuario.setNome(dados.getNome());
//                    usuario.setEmail(dados.getEmail());
//                    usuario.setMatricula(dados.getMatricula());
//                    usuario.setCurso(dados.getCurso());
//
//                    return usuarioRepository.save(usuario);
//                })
//                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
//    }

    public Usuario atualizar(Integer idUsuario, UserUpdateRecordDto userDto) {
        return usuarioRepository.findById(idUsuario)
                .map(usuario -> {

                    BeanUtils.copyProperties(userDto, usuario, "idUsuario");

                    //  REGRA DE NEGÓCIO
                    if (usuario.getTipo().name().equals("COORDENADOR")) {
                        usuario.setCurso(null);
                    }

                    if (usuario.getTipo().name().equals("BOLSISTA")) {
                        if (usuario.getCurso() == null || usuario.getCurso().isBlank()) {
                            throw new RuntimeException("Curso é obrigatório para bolsista");
                        }
                    }

                    return usuarioRepository.save(usuario);
                })
                .orElseThrow(() -> new UsuarioNaoEncontrado("Usuário não encontrado"));
    }

    // DELETE
    public void excluir(Integer idUsuario) {
        if (!usuarioRepository.existsById(idUsuario)) {
            throw new UsuarioNaoEncontrado("Usuário não encontrado");
        }
        usuarioRepository.deleteById(idUsuario);
    }
    // Excluir conta
    public boolean excluirUsuario(String login) {
        Usuario usuario = usuarioRepository.findByLogin(login); // já retorna o objeto direto
        if (usuario != null) {
            usuarioRepository.delete(usuario);
            return true;
        }
        return false;
    }
}
