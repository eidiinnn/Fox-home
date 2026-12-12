# 001: Tarefas

Plano: [plan.md](plan.md)

Marque uma tarefa somente depois de verificá-la. A partir da T04, cada tarefa termina com `npm run typecheck`, `npm test` e `npm run build` passando.

## Base

- [ ] **T01:** Instalar dependências e validar o ponto de partida. Verificar: `npm run build` passa sem alterações; guardar esse build fora do repositório para a T11.
- [ ] **T02 (RF-01 a RF-07):** Escrever testes de caracterização contra o JavaScript atual: padrões, salvar e descartar, gravação no IndexedDB, relógio, ícones dos favoritos, controles em `"0"` e fluxo da imagem. Verificar: `npm test` passa.
- [ ] **T03 (RNF-04):** Instalar TypeScript e tipos, criar `tsconfig.json` (`strict`, `allowJs`), `src/react-app-env.d.ts`, declarações em `src/types/` e o script `typecheck`. Verificar: `npm run typecheck`, `npm test` e `npm run build` passam.

## Conversão

- [ ] **T04 (RNF-03):** Criar os tipos do estado e das actions, com o teste de tipos. Verificar: chave e valor inválidos são rejeitados.
- [ ] **T05 (RF-01, RF-02, RF-03):** Converter `src/redux/` e `src/indexDB/`; remover `src/image/dbFunctions.js`.
- [ ] **T06 (RF-06):** Converter `src/style/`, tipando as props dos componentes.
- [ ] **T07 (RF-04, RF-05, RF-06):** Converter `src/image/getImage.js` e `src/components/centralContainer/`.
- [ ] **T08 (RF-03 a RF-07):** Converter `src/components/settings/`.
- [ ] **T09 (RNF-01):** Converter `src/index.js`.

## Fechamento

- [ ] **T10 (RNF-01, RNF-02):** Remover `allowJs`. Verificar: CA-01, CA-02 e CA-03.
- [ ] **T11 (RF-01):** Comparar com o build da T01 no Chrome, usando os mesmos dados. Verificar: CA-04 e CA-06.
- [ ] **T12:** Atualizar `CLAUDE.md` e `README.md` com o novo comando e mudar a spec para `Implementada`.
