# 🚀 Gerenciador de Clientes | CRUD Node.js

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/EJS-B85636?style=for-the-badge&logo=html5&logoColor=white" alt="EJS" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap" />
</p>

Este é um projeto de **CRUD (Create, Read, Update, Delete)** simples e didático desenvolvido para a entrega da prova prática do curso técnico. O objetivo principal foi aplicar os conceitos iniciais de manipulação de dados, rotas HTTP e renderização dinâmica no front-end utilizando **Node.js**.

---

## 📱 Telas e Fluxo do Sistema

O projeto atende a todos os requisitos solicitados de visualização e envio de dados através de interfaces dedicadas:

* **`Read` (Consulta e Exibição):** Tela principal (`/`) com uma tabela responsiva listando todos os registros atuais e botões rápidos de ação.
* **`Create` (Formulário de Cadastro):** Tela exclusiva (`/criar`) com inputs validados para envio de novos dados via método `POST`.
* **`Update` (Formulário de Edição):** Tela dinâmica (`/editar/:id`) que carrega os dados prévios do registro escolhido para modificação segura.
* **`Delete` (Exclusão Direta):** Ação acionada por botão com caixa de confirmação nativa do navegador (`confirm`) para evitar cliques acidentais.

---

## 📂 Estrutura de Pastas

Organização linear e padrão para projetos MVC estruturados com template engines:

```text
meu-crud-node/
├── views/           # Camada de Visualização (Front-end)
│   ├── index.ejs    # Painel principal de consulta
│   ├── criar.ejs    # Interface de inserção de dados
│   └── editar.ejs   # Interface de atualização de dados
├── server.js        # Servidor Express, banco em memória e Rotas do CRUD
├── package.json     # Manifesto do projeto e dependências
└── README.md        # Documentação do repositório
