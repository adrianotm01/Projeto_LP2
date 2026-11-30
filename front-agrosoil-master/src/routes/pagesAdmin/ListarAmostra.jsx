import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ListarAmostra.css";
import NavbarAdmin from "../../components/NavbarAdmin";
import api from "../../services/api";
import "bootstrap-icons/font/bootstrap-icons.css";

const ListarAmostra = () => {
  const navigate = useNavigate();

  const [amostras, setAmostras] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailAmostra, setDetailAmostra] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editAmostra, setEditAmostra] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [amostraToDelete, setAmostraToDelete] = useState(null);

  const [coletas, setColetas] = useState([]);

  // =============================  BUSCAR TODAS AMOSTRAS
  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    buscarAmostras();
    // eslint-disable-next-line react-hooks/immutability
    buscarColetas();
  }, []);

  const buscarAmostras = async () => {
    try {
      const response = await api.get("/amostra");
      setAmostras(response.data);
    } catch (error) {
      console.error("Erro ao buscar amostras:", error);
    }
  };

  const buscarColetas = async () => {
    try {
      const response = await api.get("/coleta");
      setColetas(response.data);
    } catch (error) {
      console.error("Erro ao buscar coletas:", error);
    }
  };

  const filteredAmostras = amostras.filter(
    (a) =>
      a.idAmostra?.toString().includes(searchTerm) ||
      a.responsavel?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleNovaAmostra = () => {
    navigate("/cadastraramostra");
  };

  // =============================  DETALHES
  const openDetailModal = async (id) => {
    try {
      const response = await api.get(`/amostra/${id}`);
      setDetailAmostra(response.data);
      setShowDetailModal(true);
    } catch (error) {
      console.error("Erro ao buscar detalhes:", error);
    }
  };

  // =============================  EDITAR
  const openEditModal = async (id) => {
    try {
      const response = await api.get(`/amostra/${id}`);
      const amostra = response.data;

      setEditAmostra({
        ...amostra,
        idColeta: amostra.coleta?.idColeta || "",
      });

      setShowEditModal(true);
    } catch (error) {
      console.error("Erro ao carregar amostra:", error);
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditAmostra((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveEdit = async () => {
    try {
      await api.put(`/amostra/${editAmostra.idAmostra}`, {
        idAmostra: editAmostra.idAmostra,
        responsavel: editAmostra.responsavel,
        profundidade: editAmostra.profundidade,
        tratamento: editAmostra.tratamento,
        talhao: editAmostra.talhao,
        parcela: editAmostra.parcela,
        vertice: editAmostra.vertice,
        observacoes: editAmostra.observacoes,
        idColeta: editAmostra.idColeta || null,
      });

      setShowEditModal(false);
      setEditAmostra(null);
      buscarAmostras();
    } catch (error) {
      console.error("Erro ao atualizar amostra:", error);
    }
  };

  // =============================  EXCLUIR
  const confirmDelete = async () => {
    try {
      await api.delete(`/amostra/${amostraToDelete.idAmostra}`);
      setShowDeleteModal(false);
      setAmostraToDelete(null);
      buscarAmostras();
    } catch (error) {
      console.error("Erro ao excluir amostra:", error);
    }
  };

  return (
    <>
      <NavbarAdmin />

      <div className="listar-amostra-container">
        <h1 className="titulo-amostra">Buscar amostras</h1>

        <div className="top-section">
          <div className="search-box">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              className="search-input"
              placeholder="Pesquisar"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="btn-nova-amostra" onClick={handleNovaAmostra}>
            <span className="plus-icon">+</span>
            Nova Amostra
          </button>
        </div>

        <div className="table-container-la">
          <table className="amostras-table-la">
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
                  <td>{amostra.idAmostra}</td>
                  <td>{amostra.responsavel}</td>

                  <td className="actions-cell">
                    <button
                      className="btn-action btn-detail"
                      onClick={() => openDetailModal(amostra.idAmostra)}
                    >
                      <i className="bi bi-search"></i>
                    </button>

                    <button
                      className="btn-action btn-editar"
                      onClick={() => openEditModal(amostra.idAmostra)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                      className="btn-action btn-deletar"
                      onClick={() => {
                        setAmostraToDelete(amostra);
                        setShowDeleteModal(true);
                      }}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredAmostras.length === 0 && (
          <div className="no-results">
            <p>Nenhuma amostra encontrada.</p>
          </div>
        )}
      </div>

      {/* ================= DETALHES  ================= */}
      {showDetailModal && detailAmostra && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Detalhes da Amostra</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowDetailModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="detalhe-grid">
                  <p>
                    <strong>ID amostra:</strong> {detailAmostra.idAmostra}
                  </p>
                  <p>
                    <strong>Responsável:</strong> {detailAmostra.responsavel}
                  </p>
                  <p>
                    <strong>Talhão:</strong> {detailAmostra.talhao}
                  </p>
                  <p>
                    <strong>Parcela:</strong> {detailAmostra.parcela}
                  </p>
                  <p>
                    <strong>Vértice:</strong> {detailAmostra.vertice}
                  </p>
                  <p>
                    <strong>Profundidade:</strong> {detailAmostra.profundidade}
                  </p>
                  <p>
                    <strong>Tratamento:</strong> {detailAmostra.tratamento}
                  </p>
                  <p>
                    <strong>Observações:</strong>{" "}
                    {detailAmostra.observacoes || "Nenhuma observação informada"}
                  </p>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDetailModal(false)}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= EDITAR COM ASSOCIAR ================= */}
      {showEditModal && editAmostra && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Editar Amostra</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                {/*  ASSOCIAR AMOSTRA À COLETA */}
                <div className="form-group-custom">
                  <label className="label-custom">
                    Associar amostra à coleta
                  </label>

                  <div className="tipo-usuario-selector">
                    {coletas.map((coleta) => (
                      <label key={coleta.idColeta} className="radio-option">
                        <input
                          type="radio"
                          name="idColeta"
                          value={coleta.idColeta}
                          checked={editAmostra.idColeta == coleta.idColeta}
                          onChange={handleEditChange}
                        />
                        <span className="radio-label">
                          ID - {coleta.idColeta}
                        </span>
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
                    <label className="label-custom">{field.label}</label>
                    <input
                      type="text"
                      name={field.name}
                      className="form-control-custom"
                      value={editAmostra[field.name] || ""}
                      onChange={handleEditChange}
                    />
                  </div>
                ))}

                <div className="form-group-custom">
                  <label className="label-custom">Observação</label>
                  <textarea
                    name="observacoes"
                    className="form-control-custom textarea-custom"
                    rows="3"
                    value={editAmostra.observacoes || ""}
                    onChange={handleEditChange}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancelar
                </button>
                <button className="btn btn-success" onClick={saveEdit}>
                  Salvar alterações
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= EXCLUIR ================= */}
      {showDeleteModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger">Confirmar exclusão</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>

              <div className="modal-excluir">
                Deseja excluir a amostra{" "}
                <strong>{amostraToDelete?.idAmostra}</strong>? <br /> <br />
                
                Esta ação não poderá ser desfeita!
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancelar
                </button>
                <button className="btn btn-danger" onClick={confirmDelete}>
                  Excluir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ListarAmostra;
