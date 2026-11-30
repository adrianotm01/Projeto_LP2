/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import "./CadastrarAmostra.css";
import NavbarAdmin from "../../components/NavbarAdmin";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

const CadastrarAmostra = () => {
  const navigate = useNavigate();

  const [coletas, setColetas] = useState([]);
  const [alerta, setAlerta] = useState("");

  const [formData, setFormData] = useState({
    idColeta: 0,
    responsavel: "",
    talhao: "",
    parcela: "",
    vertice: "",
    profundidade: "",
    tratamento: "",
    observacoes: "",
  });

  // BUSCAR COLETAS DO BANCO
  const listarColetas = async () => {
    try {
      const response = await api.get("/coleta");
      setColetas(response.data);
    } catch (error) {
      console.error("Erro ao buscar coletas:", error);
      setAlerta("Erro ao carregar coletas.");
    }
  };

  useEffect(() => {
    listarColetas();
  }, []);

  //  ALTERAR CAMPOS
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Se for idColeta, converter para número
    if (name === "idColeta") {
      setFormData((prev) => ({
        ...prev,
        idColeta: Number(value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    // Limpa alerta ao digitar
    setAlerta("");
  };

  // 🔹 CADASTRAR AMOSTRA (POST)
  const handleCadastrar = async (e) => {
    e.preventDefault();

    // Se não houver coleta cadastrada
    if (coletas.length === 0) {
      setAlerta(
        "Não é possível cadastrar uma amostra sem antes cadastrar uma coleta.",
      );
      return;
    }

    // Se não selecionar coleta
    if (!formData.idColeta || formData.idColeta === 0) {
      setAlerta("Selecione uma coleta para associar a amostra.");
      return;
    }

    try {
      await api.post("/amostra", formData);

      alert("Amostra cadastrada com sucesso!");
      navigate(-1);
    } catch (error) {
      console.error("Erro ao cadastrar amostra:", error);
      setAlerta("Erro ao cadastrar amostra.");
    }
  };

  const handleVoltar = () => {
    navigate(-1);
  };

  return (
    <>
      <NavbarAdmin />

      <div className="cadastrar-amostra-container">
        <h1 className="titulo">Cadastrar Amostra</h1>

        {/* ALERTA */}
        {alerta && (
          <div className="alert alert-danger" role="alert">
            {alerta}
          </div>
        )}

        {/*  AVISO SE NÃO EXISTIR COLETA */}
        {coletas.length === 0 && (
          <div className="alert alert-warning" role="alert">
            Nenhuma coleta cadastrada. Cadastre uma coleta antes de criar uma
            amostra.
          </div>
        )}

        <form onSubmit={handleCadastrar}>
          {/* ASSOCIAR À COLETA */}
          <div className="form-group-custom">
            <label className="label-custom">Associar amostra à coleta</label>

            <div className="tipo-usuario-selector">
              {coletas.map((coleta) => (
                <label key={coleta.idColeta} className="radio-option">
                  <input
                    type="radio"
                    name="idColeta"
                    value={coleta.idColeta}
                    checked={formData.idColeta === coleta.idColeta}
                    onChange={handleChange}
                  />
                  <span className="radio-label">ID - {coleta.idColeta}</span>
                </label>
              ))}
            </div>
          </div>

          {[
            { label: "Responsável", name: "responsavel" },
            { label: "Talhão", name: "talhao" },
            { label: "Parcela", name: "parcela" },
            { label: "Vértice", name: "vertice" },
            { label: "Profundidade", name: "profundidade" },
            { label: "Tratamento", name: "tratamento" },
          ].map((field) => (
            <div className="form-group-custom" key={field.name}>
              <label className="label-custom">{field.label}:</label>
              <input
                type="text"
                name={field.name}
                className="form-control-custom"
                value={formData[field.name]}
                onChange={handleChange}
                required={field.name !== "tratamento"}
              />
            </div>
          ))}

          <div className="form-group-custom">
            <label className="label-custom">Observação:</label>
            <textarea
              name="observacoes"
              className="form-control-custom textarea-custom"
              rows="3"
              value={formData.observacoes}
              onChange={handleChange}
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

            <button
              type="submit"
              className="btn btn-cadastrar"
              disabled={coletas.length === 0}
            >
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CadastrarAmostra;
