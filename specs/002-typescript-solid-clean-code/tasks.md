# 002: Tarefas

Plano: [plan.md](plan.md)

Marque uma tarefa somente depois de verificá-la. A partir da T03, toda tarefa termina com `test` e `build` passando; a partir da T11, também `typecheck`; a partir da T16, também `lint`. Cada tarefa é pelo menos um commit.

## Fase 1: proteger (PR 1)

- [x] **T01:** Instalar as dependências atuais e validar o ponto de partida. Verificar: `npm run build` passa sem alterações; guardar esse build fora do repositório e anotar abaixo o tamanho do JavaScript com gzip.
- [x] **T02 (RF-01 a RF-08):** Escrever testes de comportamento contra o JavaScript atual, usando o aplicativo por fora. Verificar: `npm test` passa.
- [x] **T03 (RF-06):** Capturar as telas de referência do build da T01, com dados e hora fixos, nas larguras do plano. Verificar: repetir a captura dá o mesmo resultado.

## Fase 2: atualizar (PR 2)

- [x] **T04 (RNF-15):** Remover `dexie-react-hooks` e `web-vitals`; passar os pacotes de teste para desenvolvimento.
- [x] **T05 (RNF-18):** Trocar `react-scripts` por Vite e Vitest, ainda com React 17 e com pacotes de teste compatíveis com ele. Verificar: os testes da T02 passam com as mesmas expectativas e `build/` carrega como extensão.
- [x] **T06 (RF-04, RF-05):** Substituir `react-live-clock` e `react-file-base64` por código próprio. Verificar: 12 e 24 horas, meia-noite, meio-dia e os 592 fusos no Chrome.
- [x] **T07 (RNF-20, RF-06):** Trocar styled-components por CSS Modules, uma tela por commit: global e tela inicial, depois configurações. Verificar: CA-12.
- [x] **T08 (RNF-14):** Atualizar React, React Redux, Redux, MUI, Emotion e Testing Library.
- [x] **T09 (RNF-14, RF-01):** Atualizar o Dexie. Verificar: dados gravados pelo build da T01 carregam na mesma origem.
- [x] **T10 (RNF-14, RF-07):** Atualizar os módulos restantes. Verificar: envio e recorte de imagem no Chrome; CA-09, exceto pelo `redux`, que sai na T18.

## Fase 3: converter (PR 3)

- [x] **T11 (RNF-04):** Instalar TypeScript e tipos; criar `tsconfig.json` (`strict`, `allowJs`), declarações em `src/types/` e o script `typecheck`.
- [x] **T12 (RNF-02):** Criar os tipos das configurações e da mídia, e aplicá-los ao estado atual.
- [x] **T13:** Converter `redux/` e `indexDB/`; remover `image/dbFunctions.js`.
- [x] **T14:** Converter `image/` e `components/centralContainer/`.
- [x] **T15 (RNF-01, RNF-02):** Converter `components/settings/`, `index.js` e os testes; remover `allowJs`. Verificar: não há `.js` em `src/`, supressões proibidas nem `any` explícito.

## Fase 4: reestruturar (PR 4)

- [x] **T16 (RNF-04, RNF-11):** Configurar o ESLint e o script `lint` com as regras do plano. As que o código ainda viola entram como aviso.
- [x] **T17 (RNF-08, RF-01):** Criar a interface `SettingsStorage` e `storage/`. Verificar: testes leem e gravam o formato exato da 0.1.18.
- [x] **T18 (RNF-03, RNF-05, RNF-19, RF-03, RF-08):** Criar os slices, o `settingsService` e o store com Redux Toolkit; conectar tudo em `index.tsx`; remover `redux` das dependências diretas. Verificar: CA-02; slices e serviço testados com persistência falsa; nenhum aviso de serialização ou de alteração do estado.
- [x] **T19 (RNF-10, RNF-21):** Criar `shared/` com os controles comuns e as cores base.
- [x] **T20 (RNF-05, RNF-06, RNF-09, RF-05):** Criar `features/bookmarks/`: regras puras com testes unitários, ícones conhecidos em lista e interface dividida em lista, linha e popover.
- [x] **T21 (RNF-09, RF-07):** Criar `features/background/`: escolha da imagem em um só lugar e constantes nomeadas no envio.
- [x] **T22 (RNF-06, RF-04):** Criar `features/clock/`. Verificar: as mesmas 592 opções de fuso, na mesma ordem.
- [x] **T23 (RNF-06, RF-06):** Criar `features/appearance/`, com os controles deslizantes em lista.
- [x] **T24 (RNF-07, RNF-21):** Montar `app/` e remover as pastas antigas.

## Fechamento (PR 4)

- [ ] **T25 (RNF-05 a RNF-21):** Transformar os avisos de lint em erros e fazer a revisão final. Verificar: CA-01 a CA-06 e CA-09 a CA-12, com o resultado do CA-05 registrado abaixo.
- [x] **T26 (RF-01):** Comparar com o build da T01 no Chrome, usando os mesmos dados. Verificar: CA-07 e CA-08.
- [ ] **T27:** Atualizar `CLAUDE.md` e `README.md` com as ferramentas, os comandos e a estrutura; mudar a spec para `Implementada`.

## Referência da versão 0.1.18

Fica fora do repositório, em `Documents/fox-home-referencia/`:

- `build-0.1.18/`: build original.
- `capturas-0.1.18/`: 56 capturas de tela.
- `capturas-fase-2/`: as mesmas telas ao fim da fase 2. As fases 3 e 4 devem ser idênticas a elas.
- `migracao.mjs`, `fusos.mjs`, `contorno.mjs`, `extensao.mjs`: dados da 0.1.18 no build novo, os 592 fusos, validação dos favoritos e carregamento como extensão.
- `verificar.mjs`: abre um build no Edge, confere RF-06 (valores zero) e RF-07 (envio e recorte), que o jsdom não consegue testar, e compara as capturas. Uso: `node verificar.mjs <build> <saída> capturas-0.1.18`.

O recorte é salvo na resolução da imagem, com a proporção de 300x350, e não em 300x350 pixels.

## Diferenças encontradas

- **Fusos (T06):** o `react-live-clock` trazia uma tabela de fusos de 2021. Com `Intl`, 22 fusos que mudaram de regra desde então passam a mostrar a hora certa, como Cidade do México, Cairo e Teerã. `US/Pacific-New` não existia na tabela antiga e agora funciona.
- **Seletor de cores (T10):** o `react-colorful` 5.9 arredonda a posição do marcador de outro jeito, com deslocamento de cerca de 1 pixel em 36 capturas do menu. As demais são idênticas.
- **`extract-domain` (T10):** a versão 5 devolve uma Promise e aceita endereços que a 2 recusava, então o contorno do campo ficaria sempre verde. Foi substituída por `bookmarkUrl.js`, que usa o `psl` e dá as mesmas respostas da 0.1.18.
- **Endereço inválido (T14):** na 0.1.18, digitar só `/` em um favorito derruba a página, porque o código lê um resultado nulo. O TypeScript obriga a tratar esse caso, e o favorito passa a ficar oculto.
- **Remover favorito cedo (T15):** pelo mesmo motivo, remover um favorito antes de os ícones carregarem não lança mais erro. A 003 ainda precisa conferir se o ícone dele é apagado.
- **Testes e navegador (T05):** pacotes antigos podem funcionar no Vitest e falhar no build do Vite. Toda troca de módulo é conferida também com `verificar.mjs`.

## Tamanho do JavaScript (gzip)

- Original: 269.734 bytes (963.295 sem compressão), medido com `gzip -9`.
- Fim da fase 2: 186,6 kB, mais 44,3 kB do `psl`, carregados só ao editar um favorito.
- Final: 190,2 kB, mais 44,0 kB do `psl` sob demanda. A abertura carrega 29% menos JavaScript que a 0.1.18.

## Revisão final (CA-05)

| Requisito | Resultado |
| --- | --- |
| RNF-06 | Controles, ícones e fusos são listas: `rangeControls.ts`, `knownIcons.ts` e `timezones.ts` |
| RNF-07 | Componentes recebem só o que usam; `SettingsMenu` recebe três funções, e não o serviço |
| RNF-09 | Escolha da imagem só em `useBackground.ts`; ícones personalizados só em `customIcons.ts` |
| RNF-10 | Valores nomeados (`MAX_BOOKMARKS`, `MAX_WIDTH`, `REMOVED_ICON`); componentes com nome do que fazem |
| RNF-12 | Nenhum export nem classe CSS sem uso |
| RNF-13 | Uma única interface, `SettingsStorage`, que resolve o ciclo de importação e permite testar sem navegador |

**Pendente (CA-04, RNF-11):** `src/app/app.test.ts` tem 275 linhas, acima do limite de 200. Por isso `max-lines` ainda é aviso, e não erro. Todos os outros arquivos respeitam o limite. Falta dividir o arquivo por assunto, sem mudar expectativas, ou isentar os testes do limite.

### Correções após revisão independente

Uma revisão da fase 4 encontrou três regressões, corrigidas com testes:

- **Salvar:** imagem e ícones são gravados de forma independente, e descartar espera a gravação em andamento. Se a gravação falhar, o menu reabre com as alterações e mostra um aviso.
- **Fuso desconhecido:** o relógio usa o fuso do navegador, em vez de derrubar a página.
- **Redesenho:** mover um controle não redesenha mais o relógio e os favoritos.

A mesma revisão quebrou o código de 7 formas que os testes não percebiam. `src/app/appearance.test.ts` e `src/app/HomePanel.test.tsx` agora detectam todas.
