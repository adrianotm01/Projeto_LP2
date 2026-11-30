import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./NavbarAdmin.css";
import logo from "../images/logo.png";

const NavbarAdmin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", path: "/home" },
    { label: "Usuários", path: "/usuarios" },
    { label: "Coletas", path: "/listarcoletaadm" },
    { label: "Amostras", path: "/listaramostra" },
  ];

  //  Função para controlar item ativo em Usuarios
  const isActive = (path) => {
    if (path === "/listaramostra") {
      return (
        location.pathname.startsWith("/listaramostra") ||
        location.pathname.startsWith("/detalheamostra")
      );
    }

    if (path === "/usuarios") {
      return (
        location.pathname.startsWith("/usuarios") ||
        location.pathname === "/cadastrarusuario"
      );
    }

    if (path === "/listarcoletaadm") {
      return (
        location.pathname.startsWith("/listarcoletaadm") ||
        location.pathname === "/cadastrarcoleta" ||
        location.pathname.startsWith("/amostrasdacoleta/")
        
      );
    }
    

    return location.pathname.startsWith(path);
  };

  return (
    <header className="navbar custom-header shadow-sm">
      <div className="container-fluid d-flex align-items-center px-4">
        {/* Logo */}
        <div className="logo-section d-flex align-items-center">
          <img src={logo} alt="logo" className="logo-img me-2" />

          <h1 className="logo-text">Agro Soil</h1>
        </div>

        <div className="flex-grow-1"></div>

        <div className="d-flex align-items-center gap-3">
          {/* Botão hamburger */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          {/* Menu */}
          <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
            {menuItems.map((item) => (
              <button
                key={item.path}
                className={`nav-btn ${isActive(item.path) ? "active" : ""}`}
                onClick={() => {
                  navigate(item.path);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Perfil */}
          <div className="dropdown ms-2">
            <button
              className="profile-icon"
              id="profileDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fa-solid fa-circle-user fa-2x"></i>
            </button>

            <ul
              className="dropdown-menu dropdown-menu-end profile-dropdown"
              aria-labelledby="profileDropdown"
            >
              <li>
                <a className="dropdown-item" href="/login">
                  <i className="fas fa-sign-out-alt me-2"></i> Sign out
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavbarAdmin;
