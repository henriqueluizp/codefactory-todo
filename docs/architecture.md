# Arquitetura

Este documento descreve a arquitetura da aplicação To-Do List da CodeFactory
Solutions. O conteúdo abaixo deve ser copiado para a página **Architecture** da
Wiki do repositório no GitHub.

## Visão geral

```
[Browser] --HTTP--> [Express API (container app)] --SQL--> [PostgreSQL (container db)]
```

- O frontend estático (`src/public`) é servido diretamente pelo Express.
- A API expõe rotas REST em `/api/tasks` para criar, listar, atualizar e remover
  tarefas.
- A camada de persistência é abstraída em "stores" (`memoryStore` e `pgStore`),
  que implementam a mesma interface (`list`, `create`, `update`, `remove`),
  permitindo trocar o backend de dados sem alterar as rotas.
- Em ambiente local sem PostgreSQL configurado (`PGHOST` ausente), a aplicação
  usa `memoryStore`. Ao rodar via `docker-compose.yml`, `PGHOST=db` é definido e
  a aplicação passa a usar `pgStore`, persistindo os dados no PostgreSQL.

## Componentes

| Componente        | Responsabilidade                                    |
|-------------------|------------------------------------------------------|
| `src/server.js`   | Inicialização do Express, injeção do store de dados  |
| `src/routes/tasks.js` | Rotas HTTP para o recurso `tasks`                |
| `src/db/pgStore.js`   | Persistência em PostgreSQL                       |
| `src/db/memoryStore.js` | Persistência em memória (usada em testes/local) |
| `src/public/`     | Frontend estático (HTML/CSS/JS)                      |
| `tests/`          | Testes automatizados (Jest + Supertest)              |

## Pipeline de CI/CD

O workflow `.github/workflows/ci.yml` roda a cada push/PR para `main` e
`desenvolvimento`: instala dependências, executa os testes automatizados e
constrói a imagem Docker da aplicação, garantindo que o código e o `Dockerfile`
permaneçam sempre íntegros.
