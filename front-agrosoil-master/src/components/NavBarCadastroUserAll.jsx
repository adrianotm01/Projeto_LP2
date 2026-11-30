import { Link } from "react-router-dom";
import "./NavBarCadastroUserAll.css";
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
      </div>
    </header>
  );
};

export default Navbar;
