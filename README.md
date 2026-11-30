# 🌱 AgroSoil

Sistema web para gerenciamento de **coletas e amostras de solo**, desenvolvido como projeto acadêmico, composto por uma **API REST em Spring Boot** e uma **interface web em React**.

O sistema permite o gerenciamento de usuários, coletas e amostras, com autenticação baseada em JWT, controle de acesso por perfil e geração de relatórios em PDF.

---

## 👤 Autor

| Campo | Informação |
|--------|------------|
| **Nome:** | Adriano Macedo dos Santos Junior |
| **Matrícula:** | 20210091688 |
| **Link do Repositório:** | x |

---

## 📋 Visão Geral

O AgroSoil é dividido em dois módulos principais:

### Back-end
Responsável pelas regras de negócio, autenticação, persistência de dados, envio de e-mails e geração de relatórios.

**Principais funcionalidades:**

- Autenticação via JWT
- Controle de acesso por perfis (COORDENADOR e BOLSISTA)
- Gerenciamento de usuários
- Gerenciamento de coletas
- Gerenciamento de amostras de solo
- Recuperação de senha por e-mail
- Exportação de relatórios em PDF

### Front-end
Interface web responsável pela interação dos usuários com o sistema.

**Principais funcionalidades:**

- Login e autenticação
- Controle de acesso baseado em perfil
- Cadastro, edição e exclusão de registros
- Listagem de usuários, coletas e amostras
- Recuperação de senha
- Exportação de relatórios

---

## 🏛️ Arquitetura

```text
┌─────────────┐
│  Front-end  │
│ React + Vite│
└──────┬──────┘
       │ HTTP/JSON
       ▼
┌─────────────┐
│   API REST  │
│ Spring Boot │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ PostgreSQL  │
└─────────────┘
```

---

## 🛠️ Tecnologias Utilizadas

### Back-end

- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Spring Validation
- Spring Mail
- JWT
- PostgreSQL
- OpenPDF
- Lombok
- Maven

### Front-end

- React
- Vite
- JavaScript
- React Router
- Bootstrap
- Bootstrap Icons
- Lucide React

---

## ✅ Pré-requisitos

Antes de executar o projeto, instale:

| Ferramenta | Versão |
|------------|---------|
| Java JDK | 21 |
| PostgreSQL | 13+ |
| Node.js | 18+ |
| Git | Qualquer versão |

---

## 🚀 Como Executar o Projeto

### 1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd AgroSoil
```

---

## 🗄️ Configuração do Banco de Dados

Crie um banco PostgreSQL:

```sql
CREATE DATABASE agrosoil;
```

Configure as variáveis de ambiente necessárias para o backend:

```bash
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=agrosoil
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=sua_senha

MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=seu_email@gmail.com
MAIL_PASSWORD=sua_senha_de_app
```

---

## ▶️ Executando o Back-end

Entre na pasta do backend:

```bash
cd backend
```

Linux/macOS:

```bash
./mvnw spring-boot:run
```

Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

A API estará disponível em:

```text
http://localhost:8080
```

---

## ▶️ Executando o Front-end

Abra outro terminal e acesse a pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

O sistema estará disponível em:

```text
http://localhost:5173
```

---

## 🔐 Autenticação

O sistema utiliza autenticação JWT.

Fluxo básico:

1. Criar um usuário.
2. Realizar login.
3. Receber o token JWT.
4. Utilizar o token em requisições protegidas.

Exemplo:

```http
Authorization: Bearer <token>
```

Perfis disponíveis:

| Perfil | Permissões |
|----------|------------|
| COORDENADOR | Acesso completo ao sistema |
| BOLSISTA | Gerenciamento de amostras e visualização de dados |

---

## 📚 Principais Funcionalidades

### Usuários

- Cadastro
- Consulta
- Atualização
- Remoção
- Controle de perfil

### Coletas

- Cadastro
- Consulta
- Atualização
- Exclusão
- Exportação para PDF

### Amostras

- Cadastro
- Consulta
- Atualização
- Exclusão
- Associação com coletas

### Recuperação de Senha

- Solicitação via e-mail
- Redefinição utilizando token temporário

---

## 📄 Relatórios

O sistema disponibiliza exportação de relatórios em PDF contendo:

- Dados das coletas
- Dados das amostras
- Informações consolidadas para acompanhamento das atividades

---

## ⚠️ Observações

- O backend está configurado para utilizar PostgreSQL.
- O envio de e-mails requer configuração SMTP válida.
- A chave JWT utilizada atualmente deve ser movida para variável de ambiente em ambientes de produção.
- Configurações de debug e logs SQL devem ser desativadas em produção.
- O frontend consome a API REST executada localmente na porta 8080.

---

## 📄 Licença

Projeto acadêmico desenvolvido para fins educacionais.

Sem licença definida. 
