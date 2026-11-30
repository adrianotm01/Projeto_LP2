import React, { useState } from "react";
import "../routes/CadastrarUsuario.css";
import NavBarCadastroUserAll from "../components/NavBarCadastroUserAll.jsx";
import api from "../services/api.js";
import { useNavigate } from "react-router-dom";

const CadastrarUsuario = () => {
  const navigate = useNavigate();
  const [tipoUsuario, setTipoUsuario] = useState("bolsista");
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [matricula, setMatricula] = useState("");
  const [curso, setCurso] = useState("");

  const handleVoltar = () => {
    navigate("/usuarios");
  };

  const handleCadastrar = async (e) => {
    console.log("testesda");

    e.preventDefault();

    if (tipoUsuario === "bolsista" && curso.trim() === "") {
      alert('O campo "Curso" é obrigatório para usuários do tipo Bolsista.');
      return;
    }

    try {
      console.log("Enviando dados para a API:" + tipoUsuario);
      const response = await api.post("usuario", {
        tipo: tipoUsuario.toLocaleUpperCase(),
        login,
        senha,
        nome,
        email,
        matricula,
        curso: tipoUsuario === "bolsista" ? curso : null,
      });

      console.log(response.data);
      alert("Usuário cadastrado com sucesso! Faça login para continuar.");

      navigate("/login");

      // limpar campos
      setLogin("");
      setSenha("");
      setNome("");
      setEmail("");
      setMatricula("");
      setCurso("");
    } catch (error) {
      console.error(error);
      alert("Erro ao cadastrar usuário!");
    }
  };

  return (
    <>
      <NavBarCadastroUserAll />
      <div className="cadastrar-usuario-container">
        <h1 className="titulo">Cadastrar Usuário</h1>

        <form onSubmit={handleCadastrar}>
          <div className="form-group-custom">
            <label className="label-custom">Tipo de usuário</label>
            <div className="tipo-usuario-selector">
              <label className="radio-option">
                <input
                  type="radio"
                  name="tipoUsuario"
                  value="bolsista"
                  checked={tipoUsuario === "bolsista"}
                  onChange={(e) => setTipoUsuario(e.target.value)}
                />
                <span className="radio-label">Bolsista</span>
              </label>

              <label className="radio-option">
                <input
                  type="radio"
                  name="tipoUsuario"
                  value="coordenador"
                  checked={tipoUsuario === "coordenador"}
                  onChange={(e) => setTipoUsuario(e.target.value)}
                />
                <span className="radio-label">Coordenador</span>
              </label>
            </div>
          </div>

          <div className="form-group-custom">
            <label className="label-custom">Login:</label>
            <input
              type="text"
              className="form-control-custom"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
            />
          </div>
          <div className="form-group-custom">
            <label className="label-custom">Senha:</label>
            <input
              type="password"
              className="form-control-custom"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <div className="form-group-custom">
            <label className="label-custom">Nome:</label>
            <input
              type="text"
              className="form-control-custom"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="form-group-custom">
            <label className="label-custom">E-mail:</label>
            <input
              type="email"
              className="form-control-custom"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group-custom">
            <label className="label-custom">Matrícula:</label>
            <input
              type="text"
              className="form-control-custom"
              value={matricula}
              onChange={(e) => setMatricula(e.target.value)}
              required
            />
          </div>

          <div className="form-group-custom">
            <label className="label-custom">
              Curso{" "}
              {tipoUsuario === "bolsista" && (
                <span style={{ color: "red" }}>*</span>
              )}
            </label>
            <input
              type="text"
              className="form-control-custom input-curso"
              value={curso}
              onChange={(e) => setCurso(e.target.value)}
              required={tipoUsuario === "bolsista"}
              disabled={tipoUsuario === "coordenador"}
            />
          </div>

          <div className="button-group">
            <button
              type="button"
              className="btn btn-voltar"
              onClick={handleVoltar}
            >
              Voltar
            </button>

            <button type="submit" className="btn btn-cadastrar">
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CadastrarUsuario;
