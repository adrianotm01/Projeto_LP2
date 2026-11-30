# AgroSoil - Front-end

Interface web do sistema AgroSoil, desenvolvida para facilitar o gerenciamento de usuários, coletas e amostras de solo.

A aplicação foi desenvolvida utilizando **React com Vite**, seguindo uma estrutura baseada em componentes e utilizando **React Router** para o gerenciamento das rotas. O frontend realiza a comunicação com a **API REST** do AgroSoil para consulta, cadastro, edição e exclusão de dados, além de utilizar **JWT** para autenticação e controle de acesso conforme o perfil do usuário.

### Tecnologias

* React
* Vite
* JavaScript
* React Router
* Bootstrap
* Bootstrap Icons
* Lucide React
* JWT

### Arquitetura

O frontend segue o modelo **cliente-servidor**, atuando como cliente da API REST desenvolvida em Spring Boot. A aplicação é organizada em componentes e páginas, permitindo a reutilização de elementos da interface e facilitando a manutenção e evolução do sistema.

O sistema possui diferentes níveis de acesso para os perfis **COORDENADOR** e **BOLSISTA**, com as funcionalidades e rotas disponíveis definidas de acordo com as permissões de cada usuário.



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
