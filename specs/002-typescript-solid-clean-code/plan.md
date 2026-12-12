# 002: Plano

Spec: [spec.md](spec.md)

## Abordagem

Quatro fases, nesta ordem:

1. **Proteger:** testes e capturas de tela registram o comportamento e o visual atuais.
2. **Atualizar:** ferramentas, estilos e módulos vão para o padrão atual, ainda em JavaScript.
3. **Converter:** JavaScript vira TypeScript sem mudar a estrutura.
4. **Reestruturar:** o código tipado e testado é reorganizado por funcionalidade, com Redux Toolkit.

Atualizar vem antes de converter para não tipar o código duas vezes. As fases ficam separadas para que uma regressão aponte para uma causa só.

Os testes da fase 1 usam o aplicativo por fora: carregam o ponto de entrada, interagem com a tela e conferem `localStorage` e IndexedDB. Se importassem módulos internos, quebrariam na fase 4 e não provariam nada.

## Entrega

Um PR por fase, com a `main` funcionando e testada após cada um. O fechamento entra no PR da fase 4. Só o mantenedor faz o merge.

## Módulos

Versões consultadas no npm em 2026-12-12. Conferir de novo na instalação.

| Módulo | De | Para | Observação |
| --- | --- | --- | --- |
| `react`, `react-dom` | 17 | 19.3 | `ReactDOM.render` vira `createRoot` |
| `react-scripts` | 5.0.0 | Removido | Vite 8.4 e `@vitejs/plugin-react` 6.3 |
| Jest (via `react-scripts`) | - | Vitest 5.1 e jsdom 31 | `@testing-library/jest-dom` 8 exige Vitest |
| `typescript` | - | 6.0 | **Exceção:** a 7.0 existe, mas `typescript-eslint` 8 só aceita versões abaixo da 6.1 |
| `eslint` | via `react-scripts` | 10.17 | Com `typescript-eslint`, `eslint-plugin-react-hooks` e `eslint-plugin-import-x`; o `eslint-plugin-import` não suporta o ESLint 10 |
| `styled-components` | 5 | Removido | CSS Modules, que o Vite já suporta |
| `redux` | 4 | `@reduxjs/toolkit` 2.16 | Fica no `redux` 5 até a fase 4; ver decisões |
| `react-redux` | 7 | 9.3 | |
| `@mui/material` | 5 | 9.6 | Usado só em `Popover` e `Button` |
| `@emotion/react`, `@emotion/styled` | 11 | 11.14 | Não são importados por nós, mas o MUI os exige |
| `dexie` | 3 | 4.4 | Ver riscos |
| `react-avatar-editor` | 12 | 16.0 | |
| `react-icons` | 4 | 5.7 | Conferir se os ícones usados mantiveram o nome |
| `react-colorful`, `colord` | 5.5, 2.9 | 5.9, 2.14 | |
| `extract-domain` | 2 | Removido | A versão 5 mudou as regras; vira função própria com `psl` 1.15, carregado sob demanda |
| `react-image-file-resizer` | 0.4.7 | 0.4.8 | Última versão, de 2022; não depende do React |
| `gh-pages` | 3 | 6.3 | |
| `@testing-library/react` | 12 | 16.3 | Vai para desenvolvimento, com `@testing-library/dom` |
| `react-live-clock` | 5 | Removido | Não suporta o React 19; vira componente próprio com `Intl.DateTimeFormat` |
| `react-file-base64` | 1.0.3 | Removido | Declara suporte só ao React 15; vira `FileReader` |
| `dexie-react-hooks`, `web-vitals`, `user-event` | 1, 2, 13 | Removidos | Não são usados |

## Estrutura final

```
src/
  index.tsx          cria storage, store e serviço; renderiza o App
  app/               App, HomePanel, SettingsMenu, Preview
  features/
    appearance/      cores e controles deslizantes
    background/      imagem de fundo, envio e recorte
    bookmarks/       lista, ícones e edição de favoritos
    clock/           relógio, formato e fuso
  settings/          slices, store, padrões, serviço e interface de persistência
  storage/           único lugar com Dexie e localStorage
  shared/            botão, controle deslizante, chave, linha de opção, cores base
  testing/           apoio aos testes
  types/             declarações de tipos que faltam
```

Cada arquivo `.module.css` fica ao lado do componente que o usa. Testes também ficam ao lado do código; os da fase 1 ficam em `src/app/`.

Cada funcionalidade tem a exibição e o painel de opções dela. `app/` monta o menu e a tela inicial com essas peças.

### Quem pode importar quem

| Camada | Pode importar |
| --- | --- |
| `shared` | nada do projeto |
| `settings` | `shared` |
| `storage` | `settings` (só tipos e padrões) |
| `features/x` | `settings`, `shared` e ela mesma |
| `app` | `features`, `settings`, `shared` |
| `index.tsx` | todas |

O lint cobra essa tabela com `import-x/no-restricted-paths`. `settings` fica fora de `features` porque todas as funcionalidades leem as configurações.

## Estado

Dois slices:

```ts
// Valor de <input type="range">: número nos padrões, texto depois que o usuário mexe.
type RangeValue = number | string;

interface Preferences {
  bookmarkLinks: string[];
  AmPmTimerFormat: boolean;
  backgroundColor: string;
  textIconColor: string;
  backgroundColorOpacity: RangeValue;
  backdropFilterBlur: RangeValue;
  blurLevel: RangeValue;
  borderRadius: RangeValue;
  timezone: string;
}

interface Media {
  background: { imageUrl: string; cropUrl: string } | null;
  customIcons: CustomIcon[] | null; // null até o IndexedDB responder
}
```

| Action | Substitui |
| --- | --- |
| `preferencesChanged(Partial<Preferences>)` | `SET_STATE_ITEM` das configurações |
| `preferencesReplaced(Preferences)` | `DISCARD_SETTINGS` |
| `backgroundChanged`, `customIconsChanged` | `SET_STATE_ITEM` de `imagesFromDB` e `customIcons` |

`preferencesChanged({ blurLevel: 3 })` atende ao RNF-03: chave inexistente ou tipo errado não compila.

Os nomes `AmPmTimerFormat` e `CustomIcon.domain` são mantidos porque estão nos dados salvos. `domain` guarda a URL completa do favorito e recebe um comentário.

## Persistência

```ts
// settings/settingsStorage.ts
interface SettingsStorage {
  loadPreferences(): Preferences;
  savePreferences(preferences: Preferences): void;
  loadMedia(): Promise<StoredMedia>;
  saveBackground(files: BackgroundFiles): Promise<void>;
  saveCustomIcons(icons: CustomIcon[]): Promise<void>;
}

// settings/settingsService.ts
interface SettingsService {
  loadMedia(): Promise<void>;
  selectBackground(files: BackgroundFiles): void;
  save(): Promise<void>;
  discard(): Promise<void>;
}
```

- **Abertura:** `index.tsx` chama `loadPreferences()` de forma síncrona e cria o store já com o resultado (RF-08). Depois chama `loadMedia()`.
- **Imagem nova:** `selectBackground` guarda os arquivos no serviço, como pendentes, e envia ao estado só as URLs.
- **Salvar:** grava preferências, ícones e, se houver, os arquivos pendentes.
- **Descartar:** esquece os arquivos pendentes, limpa a mídia e recarrega tudo do que está salvo.
- **Entrega aos componentes:** o `App` recebe o serviço por props e passa a cada componente só a função que ele usa (RNF-07).

`storage/` converte entre esse modelo e o formato atual do `localStorage`, que não muda. O campo antigo `customImage` é ignorado na leitura e deixa de ser gravado.

## Estilos

- Estilos fixos vão para o `.module.css` com as mesmas regras de hoje.
- Valores escolhidos pelo usuário (cores, opacidade, blur, cantos e URLs de imagem) viram variáveis CSS, definidas no `style` do elemento: `border-radius: var(--border-radius)`.
- Variações fixas, como `row` e `small`, viram classes.
- As cores do menu viram variáveis em `:root`, para valerem também no popover do MUI, que é renderizado fora da árvore do menu.
- O CSS global e as fontes ficam em um arquivo `.css` comum.

## De onde para onde

| Hoje | Depois |
| --- | --- |
| `redux/` | `settings/` |
| `indexDB/indexDbFunctions.js` | `storage/` |
| `image/dbFunctions.js` | Removido: ninguém importa |
| `image/getImage.js` | `features/background/`: um hook escolhe a imagem e há um componente para cada uso, sem `switch` |
| `options/image/` | `features/background/` |
| `centralContainer/index.js`, `settingsMenu.js`, `preview.js` | `app/` |
| `clockComponent.js`, `ampmformat.js`, `timezone.js` | `features/clock/`, com os fusos em uma lista |
| `BookmarkList.js`, `iconsList.js`, `options/bookmark.js` | `features/bookmarks/`: regras puras separadas da interface, que se divide em lista, linha e popover |
| `colors.js`, `rangeOptions.js` | `features/appearance/`, com os controles em uma lista |
| `supportMe.js` | `app/` |
| `style/` | `.module.css` junto de cada componente; os comuns em `shared/` |

## Decisões

| Decisão | Motivo | Alternativa descartada |
| --- | --- | --- |
| Vite | O React descontinuou o Create React App e indica o Vite; o `react-scripts` só aceita TypeScript até a versão 4 | Manter o Create React App |
| Sem framework e sem WXT | É uma página só, local, sem rotas nem servidor | Next.js, WXT |
| Redux Toolkit | É a forma oficial de usar Redux | `createStore`, marcado como obsoleto |
| Redux Toolkit só na fase 4 | Em desenvolvimento ele acusa alteração direta do estado e `Blob` no estado, e o código atual faz as duas coisas | Adotar na fase 2 |
| CSS Modules | Padrão difundido que reaproveita o CSS atual; o mantenedor do styled-components não o recomenda para projetos novos | Tailwind, que exigiria reescrever os estilos |
| Trocar os estilos antes de atualizar o React | Evita adaptar o código ao styled-components 6 para depois descartá-lo | Atualizar e trocar depois |
| Relógio e leitura de arquivo próprios | Os pacotes atuais não suportam o React 19, e o navegador já oferece o necessário | Procurar outros pacotes |
| Uma interface de persistência, passada por parâmetro | Resolve o ciclo e permite testar com um objeto falso | Contêiner de injeção |
| Manter `number \| string` nos controles | Preserva o caso do zero; ver riscos | Converter para `number` |

## Riscos

| Risco | Mitigação |
| --- | --- |
| Converter os controles para `number` quebra o zero: a string `"0"` é verdadeira, mas o número `0` daria fundo opaco e blur de 10px | Manter `number \| string` e testar `"0"` (RF-06) |
| A troca para CSS Modules alterar o visual, pela ordem das regras ou por seletor esquecido | Comparar capturas de tela logo após a troca (CA-12), incluindo `hover` e o popover |
| O Dexie 4 não ler os dados gravados pelo Dexie 3 | Manter nomes e versões dos bancos e conferir com dados reais logo após a atualização |
| Muitas versões principais mudarem de uma vez | Um commit por grupo de módulos, com testes e build após cada um |
| O relógio próprio exibir algo diferente | Testar os dois formatos, incluindo meia-noite e meio-dia. Os 592 fusos foram aceitos por `Intl` no Node 26; repetir no Chrome |
| O HTML gerado pelo Vite não funcionar como extensão | Carregar `build/` no Chrome logo após a troca |
| Salvar passar a ser assíncrono e falhar em silêncio | Gravar as preferências primeiro, de forma síncrona, e registrar no console os erros do IndexedDB |
| `jsdom` não ter canvas nem `URL.createObjectURL` | Simular só essas APIs e cobrir o fluxo real no teste manual |
| Exagerar nas camadas em um projeto de cerca de 2.500 linhas | RNF-13, conferido na revisão final |
| `react-scripts` 5.0.0 não funcionar no Node instalado (v26) | T01 valida antes de tudo; se falhar, usar uma versão antiga do Node só na fase 1 |

## Impacto

- **Dependências:** as da tabela, mais `fake-indexeddb`, `@types/react`, `@types/react-dom` e `@types/node` para desenvolvimento, e `psl` em produção, que antes vinha por dependência indireta.
- **Build:** `index.html` sai de `public/` para a raiz, sem `%PUBLIC_URL%`. O Vite usa `base: "./"`, `outDir: "build"` e a porta 3000.
- **Dados salvos:** nenhum campo muda de nome ou formato.

## Verificação

| Critérios | Como |
| --- | --- |
| CA-01, CA-03, CA-04, CA-06, CA-11 | `typecheck`, `lint`, `test` e `build`. Regras: `import-x/no-cycle`, `import-x/no-restricted-paths`, `no-restricted-imports`, `no-restricted-globals`, `max-lines` e `complexity` |
| CA-02 | Teste de tipos com `@ts-expect-error`, única supressão permitida |
| CA-05 | Revisão final registrada em `tasks.md` |
| CA-07, CA-08 | Manual, no Chrome, com os dois builds servidos na mesma origem, já que os dados salvos são separados por origem |
| CA-09, CA-10 | `npm outdated`, `npm ci`, `npm audit --omit=dev` e soma dos arquivos `.js` do build com gzip |
| CA-12 | Capturas no Chrome em 800, 1000, 1300, 1600 e 1920 px, que cobrem os pontos de quebra 900, 1144, 1403 e 1750 |

## Conformidade com a constituição

Os fusos corrigidos pela T06 mudam a hora exibida em 22 regiões. É consequência de usar os dados atuais do navegador, e reproduzir a tabela antiga manteria horas erradas.

Uma exceção ao princípio 5: a alteração direta do estado em `bookmark.js` é corrigida aqui, porque o Redux Toolkit não a permite. Não se espera efeito visível.
