import React from "react";
import { Link } from "react-router-dom";
import { Users, ClipboardList, FlaskConical, FileDown } from "lucide-react";

import "./Home.css";
import Navbar from "../../components/Navbar";
import api from "../../services/api";

const Home = () => {

  const exportarPdf = async (e) => {
    e.preventDefault(); // impede navegação

    try {
      const response = await api.get("/amostra/exportar/pdf", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "relatorio-amostras.pdf");

      document.body.appendChild(link);
      link.click();
      link.remove();

    } catch (error) {
      console.error("Erro ao exportar PDF:", error);
    }
  };

  const cards = [
    {
      id: 1,
      icon: <Users size={64} />,
      title: "Usuários",
      path: "/usuarios",
    },
    {
      id: 2,
      icon: <ClipboardList size={64} />,
      title: "Coletas",
      path: "/listarcoletaadm",
    },
    {
      id: 3,
      icon: <FlaskConical size={64} />,
      title: "Amostras",
      path: "/listaramostra",
    },
    {
      id: 4,
      icon: <FileDown size={64} />,
      title: "Exportar dados",
      path: "#",
      action: exportarPdf
    },
  ];

  return (
    <>
      <Navbar />

      <div className="home">
        <div className="container">
          <h1 className="page-title">Bem-vindo(a), Administrador!</h1>

          <div className="cards-grid">
            {cards.map((card) => (
              <Link
                key={card.id}
                to={card.path}
                className="card-link"
                onClick={card.action}
              >
                <div className="card">
                  <div className="icon-circle">{card.icon}</div>
                  <h5 className="card-title">{card.title}</h5>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;