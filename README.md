# To-Do List — CodeFactory Solutions

## Descrição

Aplicação web simples de lista de tarefas (To-Do List), desenvolvida como projeto
prático de adoção da Cultura DevOps para a empresa fictícia **CodeFactory Solutions**.
O sistema expõe uma API REST para gerenciar tarefas (criar, listar, concluir e
remover) e um frontend estático simples que consome essa API.

## Objetivo

Aplicar na prática os principais pilares de uma esteira de DevOps completa:
versionamento com Git/GitHub, colaboração via branches e Pull Requests,
containerização com Docker e automação de build/testes com um pipeline de
Integração Contínua.

## Tecnologias utilizadas

- **Node.js** + **Express** — API REST
- **PostgreSQL** — banco de dados relacional
- **HTML/CSS/JavaScript** puro — frontend estático
- **Jest** + **Supertest** — testes automatizados
- **Docker** + **Docker Compose** — containerização
- **GitHub Actions** — Integração Contínua

## Estrutura de pastas

```
devops/
├── src/
│   ├── server.js          # inicialização da aplicação Express
│   ├── routes/tasks.js    # rotas CRUD de tarefas
│   ├── db/
│   │   ├── pool.js        # conexão com o PostgreSQL
│   │   ├── pgStore.js     # persistência de tarefas em PostgreSQL
│   │   ├── memoryStore.js # persistência em memória (usada em testes)
│   │   └── init.sql       # script de criação da tabela tasks
│   └── public/             # frontend estático (HTML/CSS/JS)
├── tests/                  # testes automatizados (Jest + Supertest)
├── .github/workflows/      # pipeline de Integração Contínua
├── docs/                   # conteúdo de apoio para a Wiki do projeto
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Instalação

Pré-requisitos: [Node.js](https://nodejs.org/) 18+ e [Docker](https://www.docker.com/).

```bash
git clone <url-do-repositorio>
cd devops
npm install
```

## Execução

### Localmente (com Node.js)

```bash
npm start
```

A aplicação sobe em `http://localhost:3000` usando um armazenamento em memória
(sem necessidade de banco de dados configurado).

### Com Docker Compose (API + PostgreSQL)

```bash
docker compose up --build
```

A aplicação estará disponível em `http://localhost:3000`, agora persistindo as
tarefas no PostgreSQL.

### Testes automatizados

```bash
npm test
```

## Licença

Este projeto está licenciado sob os termos da licença MIT. Veja o arquivo
[LICENSE](LICENSE) para mais detalhes.
