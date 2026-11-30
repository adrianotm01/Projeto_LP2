/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import NavbarAdmin from "../../components/NavbarAdmin";
import { useNavigate } from "react-router-dom";
import "./Usuarios.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import api from "../../services/api";

const Usuarios = () => {
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  //  Modal exclusão
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  //  Modal edição
  const [showEditModal, setShowEditModal] = useState(false);
  const [editUser, setEditUser] = useState(null);

  // LISTAR TODOS (GET)
  const listarUsuarios = async () => {
    try {
      const response = await api.get("/usuario");
      setUsuarios(response.data);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    }
  };

  useEffect(() => {
    listarUsuarios();
  }, []);

  const handleNewUser = () => {
    navigate("/cadastrarusuario");
  };

  const openEditModal = (usuario) => {
    setEditUser({ ...usuario });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditUser((prev) => ({ ...prev, [name]: value }));
  };

  // EDITAR (PUT)
  const saveEdit = async () => {
    try {
      await api.put(`/usuario/${editUser.idUsuario}`, editUser);
      setShowEditModal(false);
      setEditUser(null);
      listarUsuarios(); // atualiza lista
    } catch (error) {
      console.error("Erro ao atualizar usuário:", error);
    }
  };

  // EXCLUIR (DELETE)
  const confirmDelete = async () => {
    try {
      await api.delete(`/usuario/${userToDelete.idUsuario}`);
      setShowDeleteModal(false);
      setUserToDelete(null);
      listarUsuarios(); // atualiza lista
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);
    }
  };

  const filteredUsuarios = usuarios.filter(
    (user) =>
      user.nome?.toLowerCase().startsWith(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().startsWith(searchTerm.toLowerCase()) ||
      user.matricula?.toString().startsWith(searchTerm) ||
      user.curso?.toLowerCase().startsWith(searchTerm.toLowerCase()),
  );

  return (
    <>
      <NavbarAdmin />

      <div className="usuarios-container">
        <h1 className="usuarios-title">Buscar usuários</h1>

        <div className="usuarios-controls">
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

          <button className="btn-new-user" onClick={handleNewUser}>
            <i className="bi bi-person-plus-fill"></i>
            Novo Usuário
          </button>
        </div>

        <div className="table-responsive">
          <table className="usuarios-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Matrícula</th>
                <th>Curso</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsuarios.map((usuario) => (
                <tr key={usuario.idUsuario}>
                  <td>{usuario.nome}</td>
                  <td>{usuario.email}</td>
                  <td>{usuario.matricula}</td>
                  <td>{usuario.curso}</td>
                  <td className="actions-cell">
                    <button
                      className="btn-action btn-edit"
                      onClick={() => openEditModal(usuario)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                      className="btn-action btn-delete"
                      onClick={() => {
                        setUserToDelete(usuario);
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

        {filteredUsuarios.length === 0 && (
          <div className="no-results">
            <p>Nenhum usuário encontrado.</p>
          </div>
        )}
      </div>

      {/*  MODAL EDITAR */}
      {showEditModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Editar Usuário</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label>Nome</label>
                  <input
                    type="text"
                    name="nome"
                    className="form-control"
                    value={editUser.nome}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="mb-3">
                  <label>E-mail</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={editUser.email}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Matrícula</label>
                  <input
                    type="text"
                    name="matricula"
                    className="form-control"
                    value={editUser.matricula}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Curso</label>
                  <input
                    type="text"
                    name="curso"
                    className="form-control"
                    value={editUser.curso}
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

      {/* MODAL EXCLUIR */}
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
                Deseja excluir o usuário
                <strong> {userToDelete?.nome}</strong>? <br /> <br />
                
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

export default Usuarios;
