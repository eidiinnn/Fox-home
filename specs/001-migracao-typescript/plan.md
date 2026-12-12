# 001: Plano

Spec: [spec.md](spec.md)

## Abordagem

Migração incremental, das folhas para a raiz. O Create React App aceita `.js` e `.ts` juntos, então o projeto continua compilando a cada etapa. Antes de converter, testes de caracterização registram o comportamento atual.

## Decisões

| Decisão | Motivo | Alternativa descartada |
| --- | --- | --- |
| Manter `react-scripts` 5.0.0 | Separa a migração de linguagem da troca de ferramenta | Migrar para Vite junto |
| TypeScript 4.9 | `react-scripts` 5 declara suporte a `^3.2.1 \|\| ^4` | TypeScript 5 ou superior |
| `allowJs` durante a migração, removido no fim | Permite etapas pequenas | Converter tudo de uma vez |
| Manter a action `SET_STATE_ITEM`, tipada por união discriminada gerada de `SettingsState` | Atende ao RNF-03 sem reescrever o Redux | Redux Toolkit |
| Campos dos controles deslizantes tipados como `number \| string` | É o que o código grava hoje; ver o primeiro risco | Converter para `number` |

### Estado

```ts
type RangeValue = number | string;

interface SettingsState {
  bookmarkLinks: string[];
  AmPmTimerFormat: boolean;
  backgroundColor: string;
  textIconColor: string;
  backgroundColorOpacity: RangeValue;
  backdropFilterBlur: RangeValue;
  blurLevel: RangeValue;
  borderRadius: RangeValue;
  timezone: string;
  imagesFromDB: ImagesFromDB | null;
  customIcons?: CustomIcon[] | null;
  customImage?: boolean;
}

type SetStateItem = {
  [K in keyof SettingsState]-?: {
    type: "SET_STATE_ITEM";
    item: K;
    value: SettingsState[K];
  };
}[keyof SettingsState];
```

`CustomIcon.domain` guarda a URL completa do favorito, não o domínio. O nome do campo fica, porque é a chave primária no IndexedDB.

## Impacto

- **Novas dependências de desenvolvimento:** `typescript@4.9`, `@types/react@17`, `@types/react-dom@17`, `@types/react-redux@7`, `@types/styled-components@5`, `@types/react-avatar-editor@12`, `@types/jest`, `@types/node` e `fake-indexeddb` (testes).
- **Sem tipos publicados no pacote:** `react-file-base64` e `extract-domain` recebem declarações mínimas em `src/types/`.
- **Código morto:** `src/image/dbFunctions.js` não é importado por ninguém e será removido em vez de convertido.
- **Dados salvos:** nenhuma mudança de formato.

## Riscos

| Risco | Mitigação |
| --- | --- |
| Converter os controles para `number` quebra o zero: hoje o valor é a string `"0"`, que é verdadeira. Com o número `0`, `getRgbaOrHex` devolveria fundo opaco e o blur do container voltaria para 10px | Manter `number \| string` e testar o valor `"0"` (RF-06) |
| Importação circular entre `store`, `initialState` e `indexDbFunctions` | Manter a ordem de carregamento e usar `import type` para tipos |
| Componentes passam funções como props de estilo (`backgroundColor={getRgbaOrHex}`, `backgroundImage={getTheImage}`), que o styled-components executa | Passar o valor já calculado, com teste do visual resultante |
| Tipos de `@types/node` recentes podem não compilar com TypeScript 4.9 | Fixar uma versão compatível se o typecheck acusar |
| `react-scripts` 5.0.0 pode não funcionar no Node instalado (v26) | T01 valida isso antes de qualquer mudança; se falhar, fixar uma versão do Node |

## Verificação

- CA-01 a CA-03: comandos e busca no código; o CA-03 usa um arquivo de teste de tipos com `@ts-expect-error`, única supressão permitida.
- CA-05: `npm test`.
- CA-04 e CA-06: teste manual no Chrome. Para o CA-04, servir os dois builds na mesma origem, já que os dados salvos são separados por origem.

## Conformidade com a constituição

Nenhuma exceção.
