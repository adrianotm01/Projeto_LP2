import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";
import "./ColetasBolsista.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import api from "../../services/api";

const ColetasBolsista = () => {
  const navigate = useNavigate();

  const [coletas, setColetas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Buscar coletas da API
  useEffect(() => {
    buscarColetas();
  }, []);

  const buscarColetas = async () => {
    try {
      const response = await api.get("/coleta");
      setColetas(response.data);
    } catch (error) {
      console.error("Erro ao buscar coletas:", error);
    }
  };

  // Gerenciar amostras
  const handleGerenciarAmostras = (idColeta) => {
    navigate(`/suasamostrasbolsista/${idColeta}`);
  };

  // Formatar status (ABERTA -> Aberta)
  const formatarStatus = (status) => {
    if (!status) return "";
    const minusculo = status.toLowerCase();
    return minusculo.charAt(0).toUpperCase() + minusculo.slice(1);
  };

  // Filtro de busca
  const filteredColetas = coletas.filter(
    (c) =>
      c.idColeta?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.data?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.coordenador?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.local?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.status?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="coletas-container">
        <h1 className="coletas-title">Buscar coletas</h1>

        <div className="coletas-controls">
          <div className="search-box">
            <i className="bi bi-search search-icon"></i>

            <input
              type="text"
              className="search-input"
              placeholder="Pesquisar coleta"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive-lc">
          <table className="coletas-table-lc">
            <thead>
              <tr>
                <th>ID</th>
                <th>Data</th>
                <th>Coordenador</th>
                <th>Local</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {filteredColetas.map((coleta) => (
                <tr key={coleta.id}>
                  <td>{coleta.idColeta}</td>
                  <td>{coleta.data}</td>
                  <td>{coleta.coordenador}</td>
                  <td>{coleta.local}</td>

                  <td>
                    <span
                      className={`status-badge-${coleta.status?.toLowerCase()}`}
                    >
                      {formatarStatus(coleta.status)}
                    </span>
                  </td>

                  <td className="actions-cell">
                    <button
                      className={`btn-action btn-gerenciar ${
                        coleta.status !== "ABERTA" ? "btn-disabled" : ""
                      }`}
                      title={
                        coleta.status === "ABERTA"
                          ? "Gerenciar suas amostras"
                          : "Amostra não disponível para gerenciamento"
                      }
                      onClick={() =>
                        coleta.status === "ABERTA" &&
                        handleGerenciarAmostras(coleta.idColeta)
                      }
                      disabled={coleta.status !== "ABERTA"}
                    >
                      <i className="bi bi-file-earmark-text"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredColetas.length === 0 && (
          <div className="no-results">
            <p>Nenhuma coleta encontrada.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default ColetasBolsista;