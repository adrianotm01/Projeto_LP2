import React, { useState } from 'react';
import './CadastrarAmostraBolsista.css';
import Navbar from '../../components/Navbar';

const CadastrarAmostraBolsista = () => {
  const [formData, setFormData] = useState({
    associarAmostra: 'São Clemente',
    responsavel: '',
    talhao: '',
    parcela: '',
    vertice: '',
    profundidade: '',
    tratamento: '',
    observacao: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCadastrar = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Amostra cadastrada com sucesso!');
  };

  const handleVoltar = () => {
    window.history.back();
  };

  return (
    <>
      <Navbar />
      <div className="cadastrar-amostra-container">
        <h1 className="titulo">Cadastrar Amostra </h1>

        <form onSubmit={handleCadastrar}>
          {/* <div className="form-group-custom">
            <label className="label-custom">Associar amostra à coleta</label>
            <div className="tipo-usuario-selector">
              {['ID - 1', 'ID -2'].map(opcao => (
                <label key={opcao} className="radio-option">
                  <input
                    type="radio"
                    name="associarAmostra"
                    value={opcao}
                    checked={formData.associarAmostra === opcao}
                    onChange={handleChange}
                  />
                  <span className="radio-label">{opcao}</span>
                </label>
              ))}
            </div>
          </div> */}

          {[
            { label: 'Responsável', name: 'responsavel' },
            { label: 'Talhão', name: 'talhao' },
            { label: 'Parcela', name: 'parcela' },
            { label: 'Vértice', name: 'vertice' },
            { label: 'Profundidade', name: 'profundidade' },
            { label: 'Tratamento', name: 'tratamento' }
          ].map(field => (
            <div className="form-group-custom" key={field.name}>
              <label className="label-custom">{field.label}:</label>
              <input
                type="text"
                name={field.name}
                className="form-control-custom"
                value={formData[field.name]}
                onChange={handleChange}
              />
            </div>
          ))}

          <div className="form-group-custom">
            <label className="label-custom">Observação:</label>
            <textarea
              name="observacao"
              className="form-control-custom textarea-custom"
              rows="3"
              value={formData.observacao}
              onChange={handleChange}
            />
          </div>

          <div className="button-group">
            <button type="button" className="btn btn-voltar" onClick={handleVoltar}>
              Voltar
            </button>
            <button type="submit" className="btn btn-cadastrar">
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CadastrarAmostraBolsista;
