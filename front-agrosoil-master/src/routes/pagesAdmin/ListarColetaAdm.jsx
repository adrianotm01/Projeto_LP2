/* eslint-disable react-hooks/set-state-in-effect */
import "./ListarColetaAdm.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import NavbarAdmin from "../../components/NavbarAdmin";
import api from "../../services/api";

const ListarColetaAdm = () => {
  const navigate = useNavigate();

  const [coletas, setColetas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal exclusão
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [coletaToDelete, setColetaToDelete] = useState(null);

  // Modal edição
  const [showEditModal, setShowEditModal] = useState(false);
  const [editColeta, setEditColeta] = useState(null);

  // LISTAR TODOS (GET)

  const listarColetas = async () => {
    try {
      const response = await api.get("/coleta");
      console.log("REPOSTA" + response.data);

      setColetas(response.data);
    } catch (error) {
      console.error("Erro ao buscar coletas:", error);
    }
  };

  useEffect(() => {
    listarColetas();
  }, []);

  const handleNewColeta = () => {
    navigate("/cadastrarcoleta");
  };

  const handleConsultarAmostras = (id) => {
    navigate(`/amostrasdacoleta/${id}`);
  };

  // ABRIR MODAL EDIÇÃO
  const openEditModal = (coleta) => {
    setEditColeta({ ...coleta });
    setShowEditModal(true);
  };

  // ALTERAR CAMPOS EDIÇÃO
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditColeta((prev) => ({ ...prev, [name]: value }));
  };

  // SALVAR EDIÇÃO (PUT)
  const saveEdit = async () => {
    try {
      await api.put(`/coleta/${editColeta.idColeta}`, editColeta);
      listarColetas();
      setShowEditModal(false);
      setEditColeta(null);
      listarColetas(); // atualiza lista
    } catch (error) {
      console.error("Erro ao atualizar coleta:", error);
    }
  };

  //  CONFIRMAR EXCLUSÃO (DELETE)
  const confirmDelete = async () => {
    try {
      await api.delete(`/coleta/${coletaToDelete.idColeta}`);
      setShowDeleteModal(false);
      setColetaToDelete(null);
      listarColetas(); // atualiza lista após exclusão
    } catch (error) {
      console.error("Erro ao excluir coleta:", error);
    }
  };

  const filteredColetas =
    coletas != null
      ? coletas.filter(
          (coleta) =>
            coleta.idColeta?.toString().includes(searchTerm) ||
            coleta.data?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            coleta.coordenador
              ?.toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            coleta.local?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            coleta.status?.toLowerCase().includes(searchTerm.toLowerCase()),
        )
      : [];

  return (
    <>
      <NavbarAdmin />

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

          <button className="btn-new-coleta" onClick={handleNewColeta}>
            <i className="plus-icon">+</i>
            Nova Coleta
          </button>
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
                <tr key={coleta.idColeta}>
                  <td>{coleta.idColeta}</td>
                  <td>{coleta.data}</td>
                  <td>{coleta.coordenador}</td>
                  <td>{coleta.local}</td>
                  <td>
                    <span
                      className={`status-badge-${coleta.status?.toLowerCase()}`}
                    >
                      {coleta.status?.charAt(0) +
                        coleta.status?.slice(1).toLowerCase()}
                    </span>
                  </td>

                  <td className="actions-cell">
                    <button
                      className="btn-action btn-view"
                      title="Consultar amostras"
                      onClick={() => handleConsultarAmostras(coleta.idColeta)}
                    >
                      <i className="bi bi-eye"></i>
                    </button>

                    <button
                      className="btn-action btn-edit"
                      onClick={() => openEditModal(coleta)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                      className="btn-action btn-delete"
                      onClick={() => {
                        setColetaToDelete(coleta);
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
        
              {filteredColetas.length === 0 && (
          <div className="no-results">
            <p>Nenhuma coleta encontrada.</p>
          </div>
        )}
      </div>

      {/* 🔹 MODAL EDITAR */}
      {showEditModal && (
        <>
          <div className="modal fade show d-block">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Editar Coleta</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowEditModal(false)}
                  ></button>
                </div>

                <div className="modal-body">
                  <div className="mb-3">
                    <label>Data:</label>
                    <input
                      type="date"
                      name="data"
                      className="form-control"
                      value={editColeta.data}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label>Coordenador:</label>
                    <input
                      type="text"
                      name="coordenador"
                      className="form-control"
                      value={editColeta.coordenador}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label>Local:</label>
                    <input
                      type="text"
                      name="local"
                      className="form-control"
                      value={editColeta.local}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label d-block">Status:</label>

                    <div className="d-flex gap-4">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="status"
                          value="ABERTA"
                          checked={editColeta.status === "ABERTA"}
                          onChange={handleEditChange}
                        />
                        <label className="form-check-label">Aberta</label>
                      </div>

                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="status"
                          value="FINALIZADA"
                          checked={editColeta.status === "FINALIZADA"}
                          onChange={handleEditChange}
                        />
                        <label className="form-check-label">Finalizada</label>
                      </div>

                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="status"
                          value="CANCELADA"
                          checked={editColeta.status === "CANCELADA"}
                          onChange={handleEditChange}
                        />
                        <label className="form-check-label">Cancelada</label>
                      </div>
                    </div>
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
        </>
      )}
      {/* 🔹 MODAL EXCLUIR */}
      {showDeleteModal && coletaToDelete && (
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
                Deseja excluir a coleta{" "} 
                <strong>{coletaToDelete.idColeta}</strong>? <br /> <br />

                Esta ação excluí todas as amostras associadas à esta coleta!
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

export default ListarColetaAdm;
