# Fox Home

Página de nova aba para navegadores (extensão Chrome, Manifest V3), feita em React 19 + Vite.

## Spec-driven development

Este repositório segue o fluxo descrito em `specs/README.md`. Antes de mexer no código:

1. Leia `specs/constitution.md` e a spec da mudança em `specs/NNN-nome/`.
2. Se a mudança exige spec e ela não existe, crie-a a partir de `specs/_templates/` e pare para aprovação.
3. Só implemente specs com `Status: Aprovada`. Só o mantenedor aprova; nunca mude esse status por conta própria.
4. Execute `tasks.md` em ordem e marque cada tarefa somente depois de verificá-la.
5. Se o código contradisser a spec, pare e proponha uma alteração na spec, em vez de divergir em silêncio.

## Comandos

- `npm start`: desenvolvimento em http://localhost:3000
- `npm run build`: gera `build/`, que também é o conteúdo da extensão
- `npm test`: testes (Vitest); `npm test -- run` roda uma vez e sai
- `npm run typecheck`: checagem de tipos
- `npm run lint`: ESLint, incluindo as regras de quem pode importar quem

## Estrutura de `src/`

- `app/`: monta a tela inicial e o menu com as peças das funcionalidades
- `features/`: `appearance`, `background`, `bookmarks` e `clock`; uma não importa a outra
- `settings/`: estado (Redux Toolkit), serviço de salvar e descartar, e a interface de persistência
- `storage/`: único lugar com Dexie e `localStorage`; o formato salvo não pode mudar sem migração
- `shared/`: controles comuns, sem conhecer o resto do projeto
- `testing/`: apoio aos testes; `appPage.ts` é o único que sabe onde as coisas estão na página

Os estilos são CSS Modules ao lado do componente. Valores escolhidos pelo usuário entram como variáveis CSS.
