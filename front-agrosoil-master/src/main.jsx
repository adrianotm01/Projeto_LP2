import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'


import { createBrowserRouter, RouterProvider, Route } from 'react-router-dom'

// Pages
import Home from './routes/pagesAdmin/Home.jsx'
import Login from './routes/Login.jsx'
import ListarColetaAdm from './routes/pagesAdmin/ListarColetaAdm.jsx'
import CadastrarColeta from './routes/pagesAdmin/CadastrarColeta.jsx'
import Usuarios from './routes/pagesAdmin/Usuarios.jsx'
import CadastrarUsuario from './routes/CadastrarUsuario.jsx'
import CadastrarAmostra from './routes/pagesAdmin/CadastrarAmostra.jsx'
import ListarAmostra from './routes/pagesAdmin/ListarAmostra.jsx'
import AmostrasDaColeta from './routes/pagesAdmin/AmostrasDaColeta.jsx'
import ColetasBolsista from './routes/pagesBolsista/ColetasBolsista.jsx'
import SuasAmostrasBolsista from './routes/pagesBolsista/SuasAmostrasBolsista.jsx'
import CadastrarAmostraBolsista from './routes/pagesBolsista/CadastrarAmostraBolsista.jsx'
import CadastrarUsuarioAll from './routes/CadastrarUsuarioAll.jsx'


const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <Login />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: '/home',
        element: <Home />,
      },   
      {
        path: '/listarcoletaadm',
        element: <ListarColetaAdm />,
      },
      {
        path: '/cadastrarcoleta',
        element: <CadastrarColeta />,
      }, 
      {
        path: '/usuarios',
        element: <Usuarios />,
      },
 
      {
        path: '/cadastrarusuario',
        element: <CadastrarUsuario />,
      },
      {
        path: '/cadastraramostra',
        element: <CadastrarAmostra />,
      },
      {
        path: '/listaramostra',
        element: <ListarAmostra/>,
      },
      {
        path: '/amostrasdacoleta/:id',
        element: <AmostrasDaColeta/>,
      },
      {
        path: '/coletasbolsista',
        element: <ColetasBolsista/>,
      },
      {
        path: '/suasamostrasbolsista/:id',
        element: <SuasAmostrasBolsista />,
      },
      {
        path: '/cadastraramostrabolsista/:id',
        element: <CadastrarAmostraBolsista />,
      },
      {
        path: '/cadastrarusuarioall',
        element: <CadastrarUsuarioAll />,
      },
            
    ],
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)