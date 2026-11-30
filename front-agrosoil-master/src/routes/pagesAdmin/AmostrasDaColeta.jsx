import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import NavbarAdmin from "../../components/NavbarAdmin";
import api from "../../services/api";
import "./AmostrasDaColeta.css";

const AmostrasDaColeta = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [coleta, setColeta] = useState(null);
  const [amostras, setAmostras] = useState([]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSample, setSelectedSample] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    responsavel: "",
    talhao: "",
    parcela: "",
    vertice: "",
    profundidade: "",
    tratamento: "",
    observacao: "",
  });

  // ================= BUSCAR COLETA
  const buscarColeta = async () => {
    try {
      const response = await api.get(`/coleta/${id}`);
      setColeta(response.data);
    } catch (error) {
      console.error("Erro ao buscar coleta:", error);
    }
  };

  // ================= BUSCAR AMOSTRAS
  const buscarAmostras = async () => {
    try {
      const response = await api.get(`/amostra/coleta/${id}`);
      setAmostras(response.data);
    } catch (error) {
      console.error("Erro ao buscar amostras:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    buscarColeta();
    buscarAmostras();
  }, [id]);

  if (!coleta) {
    return (
      <>
        <NavbarAdmin />
        <div className="ver-amostras-container">
          <h2>Carregando coleta...</h2>
        </div>
      </>
    );
  }

  const filteredAmostras = amostras.filter(
    (a) =>
      a.idAmostra?.toString().includes(searchTerm) ||
      a.responsavel?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleOpenEditModal = (amostra) => {
    console.log("Amostra edit:", amostra);
    setSelectedSample(amostra);
    setFormData(amostra);
    setShowEditModal(true);
  };

  const handleOpenDetailsModal = (amostra) => {
    console.log("Amostra detalhes:", amostra);
    setSelectedSample(amostra);
    setShowDetailsModal(true);
  };

  const handleOpenDeleteModal = (amostra) => {
    console.log("Amostra delete:", amostra);
    setSelectedSample(amostra);
    setShowDeleteModal(true);
  };

  const handleCloseModals = () => {
    setShowEditModal(false);
    setShowDetailsModal(false);
    setShowDeleteModal(false);
    setSelectedSample(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/amostra/${selectedSample.idAmostra}`, {
        ...formData,
        idColeta: id,
      });

      alert("Amostra atualizada com sucesso!");
      handleCloseModals();
      buscarAmostras();
    } catch (error) {
      console.error("Erro ao atualizar amostra:", error);
    }
  };

  const handleDeleteSample = async () => {
    try {
      await api.delete(`/amostra/${selectedSample.idAmostra}`);

      alert("Amostra excluída com sucesso!");
      handleCloseModals();
      buscarAmostras();
    } catch (error) {
      console.error("Erro ao excluir amostra:", error);
    }
  };

  return (
    <>
      <NavbarAdmin />

      <div className="ver-amostras-container">
        {/* Breadcrumb */}
        <div className="breadcrumb-custom">
          <span
            className="breadcrumb-link"
            onClick={() => navigate("/listarcoletaadm")}
          >
            Coletas
          </span>

          <span className="breadcrumb-separator">›</span>

          <span className="breadcrumb-current">Amostras da Coleta #{id}</span>
        </div>

        <div className="page-header">
          <h1 className="page-title">Amostras da Coleta #{id}</h1>

          <div className="coleta-info-grid">
            <div className="info-item">
              <span className="info-label">Data</span>
              <span className="info-value">{coleta.data}</span>
            </div>

            <div className="info-item">
              <span className="info-label">Coordenador</span>
              <span className="info-value">{coleta.coordenador}</span>
            </div>

            <div className="info-item">
              <span className="info-label">Local</span>
              <span className="info-value">{coleta.local}</span>
            </div>

            <div className="info-item">
              <span className="info-label">Status</span>
              <span className={`status-badge-${coleta.status.toLowerCase()}`}>
                {coleta.status}
              </span>
            </div>
          </div>
        </div>

        {/* Barra de ações */}
        <div className="actions-bar">
          <div className="search-box">
            <i className="bi bi-search search-icon-ac"></i>

            <input
              type="text"
              placeholder="Pesquisar amostras..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            className="btn-novaamostra-ac"
            onClick={() => navigate("/cadastraramostra")}
          >
            <span className="plus-icon">+</span>
            Nova Amostra
          </button>
        </div>

        {/* Tabela */}
        <div className="table-container-ac">
          <table className="amostras-table">
            <thead>
              <tr>
                <th>ID amostra</th>
                <th>Responsável</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {filteredAmostras.map((amostra) => (
                <tr key={amostra.idAmostra}>
                  <td className="font-weight-bold">{amostra.idAmostra}</td>

                  <td>{amostra.responsavel}</td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="icon-btn details"
                        onClick={() => handleOpenDetailsModal(amostra)}
                      >
                        <i className="bi bi-search"></i>
                      </button>

                      <button
                        className="icon-btn edit"
                        onClick={() => handleOpenEditModal(amostra)}
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>

                      <button
                        className="icon-btn delete"
                        onClick={() => handleOpenDeleteModal(amostra)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* MODAL DETALHES */}
          {showDetailsModal && selectedSample && (
            <div className="modal active">
              <div className="modal-content modal-lg">
                <div className="modal-header">
                  <h5 className="modal-title">Detalhes da Amostra</h5>
                  <button className="close-btn" onClick={handleCloseModals}>
                    ×
                  </button>
                </div>

                <div className="modal-body">
                  {
                    /* <div className="details-grid">
                  {Object.entries(selectedSample).map(
                    ([key, value]) => (
                      <div className="detail-item" key={key}>
                        <span className="detail-label">
                          {key}
                        </span>
                        <span className="detail-value">
                          {value}
                        </span>
                      </div>
                    )
                  )}
                </div> */
                    <div className="detalhe-grid">
                      <p>
                        <strong>ID Amostra:</strong> {selectedSample.idAmostra}
                      </p>
                      <p>
                        <strong>Responsável:</strong>{" "}
                        {selectedSample.responsavel}
                      </p>
                      <p>
                        <strong>Talhão:</strong> {selectedSample.talhao}
                      </p>
                      <p>
                        <strong>Parcela:</strong> {selectedSample.parcela}
                      </p>
                      <p>
                        <strong>Vértice:</strong> {selectedSample.vertice}
                      </p>
                      <p>
                        <strong>Profundidade:</strong>{" "}
                        {selectedSample.profundidade}
                      </p>
                      <p>
                        <strong>Tratamento:</strong> {selectedSample.tratamento}
                      </p>
                      <p>
                        <strong>Observação:</strong>{" "}
                        {selectedSample.observacao ||
                          "Nenhuma observação informada"}
                      </p>
                    </div>
                  }
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={handleCloseModals}
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL EDITAR */}
          {showEditModal && (
            <div className="modal active">
              <div className="modal-content modal-lg">
                <div className="modal-header">
                  <h5 className="modal-title">Editar Amostra</h5>
                  <button className="close-btn" onClick={handleCloseModals}>
                    ×
                  </button>
                </div>

                <div className="modal-body">
                  <form onSubmit={handleSaveEdit}>
                    {[
                      "responsavel",
                      "talhao",
                      "parcela",
                      "vertice",
                      "profundidade",
                      "tratamento",
                    ].map((campo) => (
                      <div className="form-group" key={campo}>
                        <label className="form-label">
                          {campo.charAt(0).toUpperCase() + campo.slice(1)}
                        </label>
                        <input
                          type="text"
                          name={campo}
                          value={formData[campo]}
                          onChange={handleInputChange}
                          className="form-input"
                        />
                      </div>
                    ))}

                    <div className="form-group">
                      <label className="form-label">Observações</label>
                      <textarea
                        name="observacao"
                        value={formData.observacao}
                        onChange={handleInputChange}
                        className="form-textarea"
                      />
                    </div>

                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handleCloseModals}
                      >
                        Cancelar
                      </button>
                      <button type="submit" className="btn btn-success">
                        Salvar alterações
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* MODAL DELETE */}
          {showDeleteModal && selectedSample && (
            <div className="modal active">
              <div className="modal-content modal-sm">
                <div className="modal-header">
                  <h5 className="modal-title">Confirmar Exclusão</h5>
                  <button className="close-btn" onClick={handleCloseModals}>
                    ×
                  </button>
                </div>

                <div className="modal-excluir">
                  
                    Deseja excluir a amostra{" "}
                    <strong>{selectedSample.idAmostra}</strong>? <br /> <br /> 

                    Esta ação não poderá ser defeita!
                  
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={handleCloseModals}
                  >
                    Cancelar
                  </button>
                  <button className="btn-danger" onClick={handleDeleteSample}>
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          )}

          {filteredAmostras.length === 0 && (
            <div className="no-results">
              <p>Nenhuma amostra encontrada.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AmostrasDaColeta;
