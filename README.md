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

## Por que usar containers neste projeto?

A CodeFactory Solutions enfrentava um onboarding lento: cada novo desenvolvedor
perdia tempo configurando manualmente Node.js, PostgreSQL e variáveis de ambiente
na própria máquina, muitas vezes com versões diferentes das usadas pelo resto do
time. O uso de containers resolve exatamente esse tipo de problema:

- **Ambiente consistente e reprodutível** — a aplicação e o banco de dados rodam
  sempre com as mesmas versões, independentemente do sistema operacional ou das
  ferramentas já instaladas na máquina do desenvolvedor.
- **Onboarding rápido** — um novo membro da equipe sobe o ambiente completo (API
  + PostgreSQL) com um único comando (`docker compose up --build`), sem precisar
  instalar e configurar um banco de dados localmente.
- **Isolamento** — a aplicação e o banco rodam em containers separados, evitando
  conflitos com outros serviços já instalados na máquina.
- **Paridade entre desenvolvimento e produção** — a mesma imagem Docker construída
  localmente pode ser usada em outros ambientes (teste, homologação, produção),
  reduzindo o clássico problema de "na minha máquina funciona".
- **Facilidade de integração com CI** — o pipeline de Integração Contínua
  também constrói a imagem Docker a cada push, garantindo que o Dockerfile
  permaneça sempre válido.

Neste projeto, dois containers são utilizados via `docker-compose.yml`:

1. **`app`** — executa a API Node.js/Express, construída a partir do `Dockerfile`.
2. **`db`** — executa o PostgreSQL, já inicializado com a tabela `tasks` a partir
   do script `src/db/init.sql`.

## Licença

Este projeto está licenciado sob os termos da licença MIT. Veja o arquivo
[LICENSE](LICENSE) para mais detalhes.
