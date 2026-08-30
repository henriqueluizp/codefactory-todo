# Guia de Contribuição

Este conteúdo deve ser copiado para a página **Contributing** da Wiki do
repositório no GitHub.

## Fluxo de branches

- `main` — código estável, apenas recebe merges vindos de `desenvolvimento`.
- `desenvolvimento` — branch de integração; recebe merges das branches de
  feature após revisão.
- `feature/<nome-da-funcionalidade>` — uma branch por funcionalidade ou correção
  (ex: `feature/todo-api`, `feature/frontend`).

## Passo a passo para contribuir

1. Crie uma branch a partir de `desenvolvimento`:
   ```bash
   git checkout desenvolvimento
   git pull
   git checkout -b feature/nome-da-funcionalidade
   ```
2. Faça commits pequenos e coerentes, seguindo o padrão descrito abaixo.
3. Envie a branch para o GitHub e abra um Pull Request para `desenvolvimento`:
   ```bash
   git push -u origin feature/nome-da-funcionalidade
   ```
4. Após revisão e aprovação, faça o merge do Pull Request.
5. Periodicamente, `desenvolvimento` é mesclada em `main` para gerar uma versão
   estável.

## Padrão de commits

As mensagens de commit seguem o padrão inspirado em Conventional Commits:

- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` alterações de documentação
- `chore:` tarefas de manutenção/configuração
- `test:` adição ou ajuste de testes
- `ci:` alterações no pipeline de integração contínua
- `merge:` mensagens de merge entre branches

## Issues e Projects

- Use as **Issues** do GitHub para reportar bugs ou propor novas funcionalidades,
  aplicando as labels apropriadas (`bug`, `feature`, `docs`, etc.).
- Associe as Issues aos **Milestones** correspondentes (ex: `MVP`, `v1.0`).
- Acompanhe o progresso pelo **Projects** (quadro kanban) do repositório.
