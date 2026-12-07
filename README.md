# 💳 PayFlow API — Sistema de Gerenciamento de Pagamentos

A **PayFlow API** é uma aplicação desenvolvida para demonstrar a criação, o armazenamento e a consulta de transações de pagamento, utilizando uma API REST construída com Node.js e Express.

O projeto conta com persistência de dados em banco SQLite por meio do Prisma ORM, documentação interativa com Swagger e uma interface web para realizar testes e acompanhar as transações.

## 🚀 Tecnologias utilizadas

- **Node.js** — Ambiente de execução.
- **Express** — Framework para construção da API.
- **SQLite** — Banco de dados.
- **Prisma ORM** — Gerenciamento e persistência dos dados.
- **Swagger** — Documentação interativa da API.
- **Juntos Se Faz — Sandbox** — Ambiente de testes para solicitação de pagamentos.
- **HTML5** — Estrutura da interface web.
- **CSS3** — Estilização da interface.
- **JavaScript** — Funcionalidades e comunicação com a API.

## ⚙️ Funcionalidades

- Cadastro de transações de pagamento.
- Consulta de pagamentos cadastrados.
- Armazenamento das transações no banco SQLite.
- Integração com gateway de pagamento em ambiente Sandbox.
- Validação dos dados enviados.
- Cálculo do valor total das transações.
- Documentação interativa com Swagger.
- Interface web para acompanhamento e testes.

## 📁 Estrutura do projeto

```text
Desafio/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── public/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── server.js
│   ├── swagger.json
│   └── juntossefaz.js
├── package.json
├── package-lock.json
└── README.md
```

## 📥 Instalação e execução

1. Abra o terminal na pasta do projeto.
2. Instale as dependências:

```powershell
npm install
```

3. Configure o banco de dados:

```powershell
npx prisma migrate dev
npx prisma generate
```

4. Inicie a aplicação:

```powershell
npm start
```

5. Acesse a aplicação pelo navegador.

**Observação:** mantenha o terminal aberto enquanto utilizar a aplicação.

## 🌐 Acessos da aplicação

| Recurso | Endereço |
|---|---|
| Interface Web | http://localhost:3000 |
| Documentação Swagger | http://localhost:3000/api-docs |
| API de pagamentos | http://localhost:3000/api/payments |

## 🔗 Endpoints disponíveis

### GET `/api/payments`

Lista as transações de pagamento cadastradas.

### POST `/api/payments`

Recebe os dados necessários para criar uma nova transação de pagamento.

## 🧰 Ferramentas utilizadas e etapas do processamento

1. **POST `/api/payments`**  
   Recebe os dados do pagamento enviados à PayFlow API.

2. **Juntos Se Faz — Sandbox**  
   Envia a solicitação de pagamento ao ambiente de testes do gateway.

3. **Prisma ORM + SQLite**  
   Armazena os dados da transação, incluindo o identificador e a resposta do gateway.

4. **Resposta JSON da PayFlow API**  
   Retorna os dados do pagamento registrado pela aplicação.

**Fluxo resumido:** recebimento da solicitação → envio ao gateway → armazenamento no banco de dados → retorno da resposta JSON.

## 🛠️ Como localizar o arquivo da consulta de pagamentos

Caso ocorra algum erro ao acessar os pagamentos:

1. Abra a pasta do projeto no Visual Studio Code.
2. Utilize o atalho `Ctrl + Shift + F`.
3. Pesquise pelo endereço da rota `/api/payments`.
4. Localize o arquivo JavaScript responsável pela consulta.
5. Abra o arquivo e verifique a implementação da rota.
6. Confira se a rota está conectada corretamente ao servidor e ao banco de dados.

**Observação:** o nome e a localização do arquivo dependem da organização do projeto.

## 🗄️ Banco de dados

O projeto utiliza SQLite para armazenar as transações, com gerenciamento realizado pelo Prisma ORM.

Os registros de pagamento podem conter informações como:

- Identificador da transação.
- Valor do pagamento.
- Moeda.
- Referência do pedido.
- Método de pagamento.
- Status da transação.
- Data de criação.

## 📚 Documentação da API

A documentação foi desenvolvida com Swagger UI, permitindo visualizar os endpoints, consultar os parâmetros e realizar requisições diretamente pelo navegador.

**Acesso:** http://localhost:3000/api-docs

**GitHub:** https://github.com/Rodrigo1685

**Repositório do projeto:** https://github.com/Rodrigo1685/Desafio

---

*PayFlow API — Sistema de Gerenciamento de Pagamentos.*
