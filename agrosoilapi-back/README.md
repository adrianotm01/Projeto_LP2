# 🌱 AgroSoil API

API REST do sistema **AgroSoil**, responsável pelo gerenciamento de **usuários**, **coletas** e **amostras de solo**, com autenticação via **JWT**, controle de acesso por perfil (Coordenador / Bolsista), **exportação de relatórios em PDF** e **recuperação de senha por e-mail**.

---

## 👤 Autor

| | |
|---|---|
| **Nome** | Adriano Macedo dos Santos Junior |
| **Matrícula** | 20210091688 |

---

## 🛠️ Tecnologias

- Java 21
- Spring Boot 4.0.3 (Web, Data JPA, Security, Validation, Mail)
- PostgreSQL
- JWT (jjwt 0.11.5)
- OpenPDF (geração de PDF)
- Lombok
- Maven (Maven Wrapper incluso)

---

## ✅ Pré-requisitos

Antes de começar, tenha instalado:

| Ferramenta | Versão | Observação |
|---|---|---|
| [JDK](https://adoptium.net/) | **21** | Necessário para compilar e executar |
| [PostgreSQL](https://www.postgresql.org/download/) | 13+ | Banco de dados da aplicação |
| [Git](https://git-scm.com/) | qualquer | Para clonar o repositório |
| Conta de e-mail com SMTP | — | Usada na recuperação de senha (ex.: Gmail com *senha de app*) |

> O Maven **não** precisa estar instalado: o projeto inclui o Maven Wrapper (`mvnw` / `mvnw.cmd`).

---

## 🚀 Como rodar a aplicação

### 1. Clonar o repositório

```bash
cd Back-AgroSoil
```

### 2. Criar o banco de dados

No PostgreSQL, crie um banco vazio para a aplicação:

```sql
CREATE DATABASE agrosoil;
```

> ⚠️ A aplicação está configurada com `spring.jpa.hibernate.ddl-auto: none`, ou seja, **ela não cria as tabelas automaticamente**. O schema precisa existir no banco antes da execução. As tabelas esperadas são: `tb_usuario`, `tb_coleta`, `tb_amostra` e `token_recuperacao`. Veja a seção [Banco de dados](#-banco-de-dados).

### 3. Configurar as variáveis de ambiente

A aplicação lê suas configurações (`src/main/resources/application.yml`) de variáveis de ambiente:

| Variável | Descrição | Exemplo |
|---|---|---|
| `DATABASE_HOST` | Host do PostgreSQL | `localhost` |
| `DATABASE_PORT` | Porta do PostgreSQL | `5432` |
| `DATABASE_NAME` | Nome do banco | `agrosoil` |
| `DATABASE_USERNAME` | Usuário do banco | `postgres` |
| `DATABASE_PASSWORD` | Senha do banco | `minha_senha` |
| `MAIL_HOST` | Servidor SMTP | `smtp.gmail.com` |
| `MAIL_PORT` | Porta SMTP (STARTTLS) | `587` |
| `MAIL_USERNAME` | Usuário/e-mail SMTP | `seuemail@gmail.com` |
| `MAIL_PASSWORD` | Senha SMTP (no Gmail, use *senha de app*) | `xxxx xxxx xxxx xxxx` |

**Linux / macOS (bash/zsh):**

```bash
export DATABASE_HOST=localhost
export DATABASE_PORT=5432
export DATABASE_NAME=agrosoil
export DATABASE_USERNAME=postgres
export DATABASE_PASSWORD=minha_senha
export MAIL_HOST=smtp.gmail.com
export MAIL_PORT=587
export MAIL_USERNAME=seuemail@gmail.com
export MAIL_PASSWORD=sua_senha_de_app
```

**Windows (PowerShell):**

```powershell
$env:DATABASE_HOST="localhost"
$env:DATABASE_PORT="5432"
$env:DATABASE_NAME="agrosoil"
$env:DATABASE_USERNAME="postgres"
$env:DATABASE_PASSWORD="minha_senha"
$env:MAIL_HOST="smtp.gmail.com"
$env:MAIL_PORT="587"
$env:MAIL_USERNAME="seuemail@gmail.com"
$env:MAIL_PASSWORD="sua_senha_de_app"
```

> 💡 Usando **IntelliJ IDEA**: em *Run → Edit Configurations → Environment variables*, adicione as variáveis acima à configuração da classe `AgrosoilapiApplication`.

### 4. Executar

**Linux / macOS:**

```bash
./mvnw spring-boot:run
```

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

A API ficará disponível em **http://localhost:8080**.

### 5. (Opcional) Gerar o `.jar` e executar

```bash
./mvnw clean package -DskipTests
java -jar target/agrosoilapi-0.0.1-SNAPSHOT.jar
```

### 6. (Opcional) Executar os testes

```bash
./mvnw test
```

---

## 🗄️ Banco de dados

O repositório **não inclui scripts SQL** de criação do schema. Estrutura das entidades mapeadas:

| Tabela | Entidade | Principais campos |
|---|---|---|
| `tb_usuario` | `Usuario` | `idUsuario`, `Login` (único), `Senha` (BCrypt), `Tipo de usuário` (`COORDENADOR` \| `BOLSISTA`), `nome`, `E-mail` (único), `Matrícula` (único, até 11 caracteres), `curso`, `Status`, `roles` (`varchar[]`) |
| `tb_coleta` | `Coleta` | `idColeta`, `local`, `data`, `coordenador`, `status` (`ABERTA` \| `FINALIZADA` \| `CANCELADA`), `idUsuario` (FK) |
| `tb_amostra` | `Amostra` | `idAmostra`, `responsavel`, `profundidade`, `tratamento`, `talhao`, `parcela`, `vertice`, `observacao`, `idColeta` (FK), `idUsuario` (FK) |
| `token_recuperacao` | `TokenRecuperacao` | `id`, `token`, `dataExpiracao`, `usuario_id` (FK) |

---

## 🔐 Autenticação e perfis

A API usa **JWT** (validade de 24 horas). Fluxo básico:

1. Cadastre um usuário em `POST /usuario`.
2. Faça login em `POST /auth/login` e copie o `token` retornado.
3. Envie o token nas demais requisições:

```
Authorization: Bearer <token>
```

**Exemplo — cadastro de coordenador:**

```json
POST /usuario
{
  "login": "adriano",
  "senha": "Senha@123",
  "tipo": "COORDENADOR",
  "nome": "Adriano Macedo dos Santos Junior",
  "email": "adriano@email.com",
  "matricula": "20210091688",
  "status": true
}
```

> A senha deve ter no mínimo 8 caracteres, com letra maiúscula, minúscula, número e caractere especial (`@$!%*?&.#_-`). Para o perfil `BOLSISTA`, o campo `curso` é obrigatório.

**Exemplo — login:**

```json
POST /auth/login
{
  "login": "adriano",
  "senha": "Senha@123"
}
```

Resposta:

```json
{ "token": "eyJhbGciOiJIUzI1NiJ9..." }
```

---

## 📚 Endpoints

| Método | Rota | Descrição | Acesso |
|---|---|---|---|
| `POST` | `/auth/login` | Autenticação (retorna o JWT) | Público |
| `DELETE` | `/auth/delete?login=` | Exclui conta pelo login | Público |
| `POST` | `/recuperacao/solicitar?email=` | Envia e-mail de recuperação de senha | Público |
| `POST` | `/recuperacao/redefinir?token=&novaSenha=` | Redefine a senha com o token recebido | Público |
| `POST` | `/usuario` | Cadastra usuário | Público |
| `GET` | `/usuario` | Lista usuários | Coordenador |
| `GET` | `/usuario/{id}` | Busca usuário por id | Coordenador |
| `PUT` | `/usuario/{id}` | Atualiza usuário | Coordenador |
| `DELETE` | `/usuario/{id}` | Exclui usuário | Coordenador |
| `GET` | `/coleta` | Lista coletas | Coordenador, Bolsista |
| `GET` | `/coleta/{id}` | Busca coleta por id | Coordenador, Bolsista |
| `GET` | `/coleta/exportar/pdf-completo` | Exporta coletas e amostras em PDF | Coordenador, Bolsista |
| `POST` | `/coleta` | Cadastra coleta | Coordenador |
| `PUT` | `/coleta/{id}` | Atualiza coleta | Coordenador |
| `DELETE` | `/coleta/{id}` | Exclui coleta | Coordenador |
| `GET` | `/amostra` | Lista amostras | Coordenador, Bolsista |
| `GET` | `/amostra/{id}` | Busca amostra por id | Coordenador, Bolsista |
| `GET` | `/amostra/coleta/{id}` | Lista amostras de uma coleta | Coordenador, Bolsista |
| `POST` | `/amostra` | Cadastra amostra | Coordenador, Bolsista |
| `PUT` | `/amostra/{id}` | Atualiza amostra | Coordenador, Bolsista |
| `DELETE` | `/amostra/{id}` | Exclui amostra | Coordenador, Bolsista |

---

## 🗂️ Estrutura do projeto

```
src/main/java/io/github/adriano/agrosoilapi
├── config/         # Configuração do Spring Security
├── controllers/    # Endpoints REST e tratamento de exceções
├── dtos/           # Records de entrada/saída
├── models/         # Entidades JPA e enums
├── repositories/   # Repositórios Spring Data
├── security/       # JWT (serviço e filtro) e usuário logado
└── services/       # Regras de negócio, e-mail e geração de PDF
```

---

## ⚠️ Observações

- **CORS / Front-end:** os controllers liberam qualquer origem (`@CrossOrigin("*")`). O link de recuperação de senha enviado por e-mail aponta para `http://localhost:5173/resetarsenha?token=...` (front-end em desenvolvimento).
- **Remetente de e-mail:** o endereço de origem está fixo em `EmailService`; ajuste-o para o seu e-mail/SMTP, se necessário.
- **Segredo do JWT:** a chave está definida no código (`JwtService`). Para uso em produção, mova-a para uma variável de ambiente.
- **Logs:** `show-sql` e o log de debug do Spring Security estão habilitados em `application.yml` — desative em produção.

---

## 📄 Licença

Projeto acadêmico, sem licença definida.
