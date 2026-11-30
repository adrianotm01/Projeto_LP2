import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../routes/Login.css";
import { Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {

      const response = await api.post("/auth/login", {
        login: login,
        senha: senha
      });

      const token = response.data.token;

      // salvar token JWT
      localStorage.setItem("token", token);

      // ir para home
      navigate("/home");

    } catch (error) {

      console.error(error);
      alert("Usuário ou senha inválidos");

    }
  }

  return (
    <div className="background">
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="login-box text-center">
          <img src="src/images/logo.png" alt="logo" />
          <h1 className="title">Agro Soil</h1>
          <p className="subtitle">Sistema de Gerenciamento de Coleta de Solo</p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3 text-start">
              <label htmlFor="usuario" className="form-label">
                Usuário:
              </label>

              <input
                type="text"
                id="usuario"
                className="form-control"
                placeholder="Digite seu usuário"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
              />

            </div>

            <div className="mb-3 text-start">
              <label htmlFor="senha" className="form-label">
                Senha:
              </label>

              <input
                type="password"
                id="senha"
                className="form-control"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />

            </div>

            <p className="mt-3 forgot-password">
              Esqueceu sua senha? <a href="#">Clique aqui</a>
            </p>

            <button type="submit" className="btn btn-success w-100">
              Entrar
            </button>
          </form>

          <p className="mt-4 forgot-password">
            Ainda não tem conta?{" "}
            <Link to="/cadastrarusuarioall">Criar uma conta</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;