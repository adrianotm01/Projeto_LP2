package io.github.adriano.agrosoilapi.controllers;

import io.github.adriano.agrosoilapi.dtos.UserUpdateRecordDto;
import io.github.adriano.agrosoilapi.dtos.UsuarioRecordDto;
import io.github.adriano.agrosoilapi.models.Usuario;
import io.github.adriano.agrosoilapi.services.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.beans.BeanUtils;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/usuario")
public class UsuarioController {

    private final UsuarioService usuarioService;


    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    // CREATE
    @PostMapping
    @PreAuthorize("permitAll()")
    public ResponseEntity<Usuario> salvar(@RequestBody @Valid UsuarioRecordDto usuarioDto) {

        Usuario usuario = new Usuario();


        BeanUtils.copyProperties(usuarioDto, usuario);

        Usuario salvo = usuarioService.salvar(usuario);

        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    // READ - listar todos
    @GetMapping
    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<List<Usuario>> listarTodos() {
        return ResponseEntity.ok(usuarioService.listarTodos());
    }

    // READ - buscar por id
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<Usuario> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(usuarioService.buscarPorId(id));
    }

    // UPDATE
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<Usuario> atualizar(
            @PathVariable Integer id,
            @RequestBody @Valid UserUpdateRecordDto userDto) {

        Usuario usuarioAtualizado = usuarioService.atualizar(id, userDto);

        return ResponseEntity.ok(usuarioAtualizado);
    }

    // DELETE
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('COORDENADOR')")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        usuarioService.excluir(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/login/{login}")
    public Usuario obterPorLogin(@PathVariable String login){
        return usuarioService.obterPorLogin(login);
    }


}