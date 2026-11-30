import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../images/logo.png";



const Navbar = () => {
  return (
    <header className="navbar navbar-expand-lg custom-header shadow-sm">
      <div className="container-fluid d-flex justify-content-between align-items-center px-4">
        {/* Logo */}
        <div className="logo-section d-flex align-items-center">
          <img src={logo} alt="logo" className="logo-img me-2" />

          <h1 className="logo-text">Agro Soil</h1>
        </div>

        {/* Menu Perfil */}
        <div className="dropdown">
          <button
            className="profile-icon" /*antes: btn profile-icon*/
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
                <i className="fas fa-sign-out-alt me-2"></i>Sign out
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
