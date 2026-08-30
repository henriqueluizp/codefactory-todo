# Configuração dos recursos do GitHub

Este documento traz o conteúdo pronto para configurar Issues, Milestones,
Labels, Projects e Wiki no repositório remoto — recursos usados para o
critério "Otimização do repositório remoto e uso de recursos". Tudo aqui é
feito pela interface web do GitHub (não há automação via linha de comando).

## Labels

Crie (ou ajuste) as seguintes labels em **Issues → Labels**:

| Nome     | Cor sugerida | Descrição                                  |
|----------|--------------|---------------------------------------------|
| `feature`| `#0e8a16`    | Nova funcionalidade                          |
| `bug`    | `#d73a4a`    | Algo não está funcionando como esperado      |
| `docs`   | `#0075ca`    | Documentação (README, Wiki, comentários)     |
| `chore`  | `#cfd3d7`    | Manutenção, configuração, dependências       |
| `ci`     | `#5319e7`    | Pipeline de Integração Contínua              |
| `docker` | `#1d76db`    | Containerização e infraestrutura local       |

## Milestones

Crie em **Issues → Milestones**:

1. **MVP** — descrição: "Versão mínima funcional: API de tarefas + frontend
   simples rodando localmente." Prazo sugerido: hoje + 1 semana.
2. **v1.0** — descrição: "Ambiente completo com Docker, CI e documentação
   publicada (Wiki, Issues, Projects)." Prazo sugerido: hoje + 2 semanas.

## Issues sugeridas

Crie estas Issues (associando labels e milestone indicados). Como o código já
foi desenvolvido, você pode criá-las e fechá-las na sequência, referenciando o
commit/PR correspondente na descrição — isso comprova o uso do recurso e
mantém o histórico coerente com o que foi entregue.

1. **Implementar API REST de tarefas (CRUD)**
   Labels: `feature`. Milestone: `MVP`.
   Descrição: Criar rotas para criar, listar, atualizar e remover tarefas,
   com armazenamento em memória inicialmente. Referência: branch
   `feature/todo-api`.

2. **Adicionar persistência em PostgreSQL**
   Labels: `feature`. Milestone: `MVP`.
   Descrição: Substituir/complementar o armazenamento em memória por
   PostgreSQL, com script de criação de tabela. Referência: commit
   "feat: add PostgreSQL-backed store for tasks".

3. **Criar frontend estático para gerenciar tarefas**
   Labels: `feature`. Milestone: `MVP`.
   Descrição: Interface simples em HTML/CSS/JS consumindo a API REST.
   Referência: branch `feature/frontend`.

4. **Containerizar aplicação e banco de dados**
   Labels: `docker`. Milestone: `v1.0`.
   Descrição: Criar Dockerfile da API e docker-compose com PostgreSQL, para
   padronizar o ambiente de desenvolvimento e reduzir o tempo de onboarding.
   Referência: branch `feature/docker`.

5. **Configurar pipeline de Integração Contínua**
   Labels: `ci`. Milestone: `v1.0`.
   Descrição: Automatizar build e testes a cada push/PR via GitHub Actions.
   Referência: branch `feature/ci`.

6. **Escrever documentação completa do projeto**
   Labels: `docs`. Milestone: `v1.0`.
   Descrição: README com descrição, tecnologias, instalação, execução e
   licença; conteúdo inicial da Wiki (arquitetura e guia de contribuição).
   Referência: branch `feature/docs-license`.

7. **(bug de exemplo) Corrigir conflito de conteúdo no README**
   Labels: `bug`, `docs`. Milestone: `MVP`.
   Descrição: Durante a integração de duas branches de documentação, houve um
   conflito de merge no parágrafo "Objetivo" do README. Resolvido manualmente
   unificando as duas versões. Referência: commit "merge: resolve conflict in
   README objective paragraph".

## GitHub Projects (quadro Kanban)

Crie um Project (tipo *Board*) chamado **CodeFactory To-Do — Roadmap** com as
colunas:

- **Backlog**
- **Em andamento**
- **Em revisão**
- **Concluído**

Adicione as 7 Issues acima ao board e mova-as para **Concluído**, já que o
código correspondente já foi implementado — isso demonstra o uso do recurso
para acompanhar o progresso do projeto.

## Wiki

Crie as páginas da Wiki usando o conteúdo já preparado neste repositório:

- **Home** — breve descrição do projeto e link para as demais páginas.
- **Architecture** — copie o conteúdo de [`docs/architecture.md`](architecture.md).
- **Contributing** — copie o conteúdo de [`docs/contributing.md`](contributing.md).

## Insights

Depois de dar push de todas as branches e commits, tire um print de
**Insights → Contributors** (ou **Pulse**), mostrando o histórico de commits e
atividade no repositório, para anexar ao relatório final.
