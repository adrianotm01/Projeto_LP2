import React, { useState } from "react";
import NavbarAdmin from "../../components/NavbarAdmin";
import "./CadastrarColeta.css";
import api from "../../services/api"; // 👈 IMPORTANTE

const CadastrarColeta = () => {
  const [formData, setFormData] = useState({
    data: "",
    coordenador: "",
    local: "",
    status: "Aberta",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCadastrar = async (e) => {
    e.preventDefault();

    try {
      // Enviando para o backend
      const response = await api.post("/coleta", {
        local: formData.local,
        data: formData.data,
        coordenador: formData.coordenador,
        status: formData.status,
      });

      console.log("Resposta do backend:", response.data);
      alert("Coleta cadastrada com sucesso!");

      // Limpar formulário após cadastro
      setFormData({
        data: "",
        coordenador: "",
        local: "",
        status: "Aberta",
      });
    } catch (error) {
      console.error("Erro ao cadastrar coleta:", error);
      alert("Erro ao cadastrar coleta!");
    }
  };

  const handleVoltar = () => {
    window.history.back();
  };

  return (
    <>
      <NavbarAdmin />
      <div className="cadastrar-coleta-container">
        <h1 className="titulo-coleta">Cadastrar Coleta</h1>

        <form onSubmit={handleCadastrar}>
          <div className="form-group-coleta">
            <label className="label-coleta">Data:</label>
            <input
              type="date"
              name="data"
              className="form-control-coleta"
              value={formData.data}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group-coleta">
            <label className="label-coleta">Coordenador:</label>
            <input
              type="text"
              name="coordenador"
              className="form-control-coleta"
              value={formData.coordenador}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group-coleta">
            <label className="label-coleta">Local:</label>
            <input
              type="text"
              name="local"
              className="form-control-coleta"
              value={formData.local}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group-coleta">
            <label className="label-coleta">Status:</label>
            <div className="radio-group-coleta">
              {[
                { label: "Aberta", value: "ABERTA" },
                { label: "Finalizada", value: "FINALIZADA" },
                { label: "Cancelada", value: "CANCELADA" },
              ].map((opcao) => (
                <label key={opcao} className="radio-option-coleta">
                  <input
                    type="radio"
                    name="status"
                    value={opcao.value}
                    checked={formData.status === opcao.value}
                    onChange={handleChange}
                  />
                  <span>{opcao.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="button-group-coleta">
            <button
              type="button"
              className="btn-coleta btn-voltar-coleta"
              onClick={handleVoltar}
            >
              Voltar
            </button>

            <button type="submit" 
            className="btn-coleta btn-cadastrar-coleta"
            onClick={handleVoltar}>
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CadastrarColeta;
