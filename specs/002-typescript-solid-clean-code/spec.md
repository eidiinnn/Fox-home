# 002: TypeScript, SOLID, clean code e atualização dos módulos

Status: Aprovada
Criada em: 2026-12-12
Substitui: [001](../001-migracao-typescript/spec.md)

## Problema

O código é difícil de alterar com segurança:

- **Sem tipos nem testes.** `SET_STATE_ITEM` aceita qualquer chave e valor; erros só aparecem no navegador.
- **Responsabilidades misturadas.** O reducer grava no `localStorage` e no IndexedDB. `bookmark.js` reúne interface, validação, regras de ícones e leitura de arquivo.
- **Dependências circulares.** `store`, `initialState` e `indexDbFunctions` importam uns aos outros, então não dá para testar o estado sem o banco.
- **Duplicação.** A escolha entre imagem do usuário e imagem padrão existe em `getImage.js` e `preview.js`; a busca de ícone personalizado se repete em quatro pontos.
- **Intenção escondida.** Há valores soltos (`6`, `1280`, `"noIcon"`), nomes enganosos (o componente de `rangeOptions.js` se chama `BorderRadius`) e 592 opções de fuso escritas como JSX.
- **Módulos defasados.** As dependências são de 2022. O `react-scripts` limita o projeto ao TypeScript 4 e não acompanha as ferramentas atuais. Alguns pacotes instalados nem são usados.

## Objetivo

Todo o código de `src/` em TypeScript estrito e sobre módulos atuais, com responsabilidades separadas e regras de negócio testáveis sem navegador, sem nenhuma mudança perceptível para quem usa a extensão.

## Requisitos

### TypeScript

- **RNF-01:** Todo arquivo de código em `src/` deve ser `.ts` ou `.tsx`.
- **RNF-02:** O projeto deve compilar com `strict: true`, sem `@ts-ignore`, `@ts-nocheck` nem `any` explícito.
- **RNF-03:** Deve ser erro de compilação alterar uma configuração com chave inexistente ou valor de tipo incompatível.
- **RNF-04:** Devem existir os comandos `npm run typecheck` e `npm run lint`.

### Módulos

- **RNF-14:** Toda dependência direta deve estar na versão estável mais recente compatível com as demais. Cada exceção é registrada no `plan.md` com o motivo.
- **RNF-15:** Não deve haver dependência direta sem uso, nem conflito de `peerDependencies` contornado com `--force`, `--legacy-peer-deps` ou `overrides`.
- **RNF-16:** `npm audit --omit=dev` não deve apontar vulnerabilidade alta ou crítica.
- **RNF-17:** O tamanho do JavaScript do build final, com gzip, deve ser medido e comparado com o do build original. É informativo e não impede a entrega.
- **RNF-18:** O build continua saindo em `build/`, com caminhos relativos, e os comandos `npm start`, `npm run build`, `npm test` e `npm run deploy` continuam existindo.

### Padrões da indústria

- **RNF-19:** O estado global deve usar Redux Toolkit e guardar só valores serializáveis. Arquivos de imagem (`Blob`) ficam fora dele.
- **RNF-20:** Os estilos devem usar CSS Modules, sem biblioteca de CSS em tempo de execução no código próprio.
- **RNF-21:** O código deve ser organizado por funcionalidade. Uma funcionalidade não importa outra; só a camada `app` as reúne.

### SOLID

- **RNF-05 (Responsabilidade única):** O reducer deve ser puro: sem acesso a armazenamento, sem disparar actions e sem alterar o estado recebido. Componentes React só exibem dados e repassam eventos; regras e persistência ficam fora deles.
- **RNF-06 (Aberto/fechado):** Adicionar um controle deslizante simples, um ícone conhecido ou um fuso deve exigir apenas uma nova entrada em uma lista de dados.
- **RNF-07 (Segregação de interfaces):** Cada módulo e componente deve receber só os dados que usa.
- **RNF-08 (Inversão de dependência):** Estado e regras não devem importar Dexie nem acessar `localStorage`. A persistência é recebida por uma interface e conectada no ponto de entrada. Não pode haver importação circular.

O princípio de substituição de Liskov não gera requisito, porque o projeto não usa herança.

### Clean code

- **RNF-09:** Cada regra deve existir em um só lugar, incluindo a escolha da imagem e a busca de ícone personalizado.
- **RNF-10:** Valores com significado devem ser constantes nomeadas, e nomes devem dizer o que a coisa faz.
- **RNF-11:** Arquivos têm no máximo 200 linhas e funções têm complexidade ciclomática de no máximo 10. Listas de dados são isentas do limite de linhas.
- **RNF-12:** Não deve haver código sem uso.
- **RNF-13:** Uma abstração só entra se resolver um problema citado nesta spec.

### Comportamento a preservar

- **RF-01 (Dados salvos):** Configurações, imagem e ícones gravados pela versão 0.1.18 devem carregar sem perda. Permanecem iguais: a chave `settings` do `localStorage`, os bancos `fox-home` e `imageDB` e os nomes de campos e tabelas, incluindo `itens`.
- **RF-02 (Padrões):** Sem configurações salvas, devem ser usados e gravados os valores padrão atuais.
- **RF-03 (Salvar e descartar):** Alterações aparecem de imediato. "Save" persiste; o ícone de fechar restaura o que estava salvo.
- **RF-04 (Relógio):** Formato `HH:mm`, ou `hh:mm A` com a opção de 12 horas, no fuso escolhido. Fuso vazio ("Auto") usa o do navegador. A lista de fusos permanece a mesma.
- **RF-05 (Favoritos):** Até 6 links. O ícone segue a prioridade: personalizado, lista conhecida por domínio, primeira letra do domínio. Links vazios não aparecem.
- **RF-06 (Aparência):** Controles deslizantes e cores produzem o mesmo visual, inclusive nos extremos. Opacidade 0 escolhida no controle deixa o container transparente, e blur 0 remove o desfoque.
- **RF-07 (Imagem):** O envio redimensiona a imagem para no máximo 1280x720, permite recortar e aplica fundo e recorte.
- **RF-08 (Abertura):** As configurações salvas já valem na primeira renderização, sem piscar os valores padrão.

## Critérios de aceite

- [ ] **CA-01 (RNF-01, RNF-02, RNF-04):** Não há `.js` ou `.jsx` em `src/`; `typecheck`, `lint` e `build` terminam sem erros; uma busca não encontra supressões proibidas nem `any` explícito.
- [ ] **CA-02 (RNF-03):** Um teste de tipos comprova que chave e valor inválidos são rejeitados.
- [ ] **CA-03 (RNF-05, RNF-08):** Os testes do reducer e das regras rodam sem IndexedDB nem `localStorage`. O lint falha se houver importação circular ou uso de Dexie ou `localStorage` fora da camada de persistência.
- [ ] **CA-04 (RNF-11):** O lint aplica os limites de linhas e de complexidade.
- [ ] **CA-05 (RNF-06, RNF-07, RNF-09, RNF-10, RNF-12, RNF-13):** A revisão final percorre estes requisitos e registra o resultado de cada um em `tasks.md`.
- [ ] **CA-06 (RF-02 a RF-08):** Os testes escritos contra o JavaScript original passam no código final sem alterar as expectativas.
- [ ] **CA-07 (RF-01):** Com dados criados pela 0.1.18 no mesmo perfil e origem, a versão final mostra as mesmas configurações, imagem e ícones.
- [ ] **CA-08 (RNF-18):** A pasta `build/` carrega como extensão e substitui a nova aba.
- [ ] **CA-09 (RNF-14, RNF-15):** `npm outdated` só lista as exceções registradas no plano; `npm ci` termina sem conflito e sem opções de contorno.
- [ ] **CA-10 (RNF-16, RNF-17):** `npm audit --omit=dev` atende ao limite, e a comparação de tamanho com o build original está registrada em `tasks.md`.
- [ ] **CA-11 (RNF-19 a RNF-21):** A verificação de serialização do Redux Toolkit não emite avisos; `styled-components` não está no `package.json`; o lint falha se uma funcionalidade importar outra.
- [ ] **CA-12 (RF-06):** Capturas de tela do build original e do final, com os mesmos dados e a mesma hora, não têm diferença visível na tela inicial e nas configurações, em larguras acima e abaixo de cada ponto de quebra.

## Fora do escopo

- Trocar o MUI por outra biblioteca.
- Adotar um framework como Next.js, ou o WXT para a extensão.
- Mudar o visual ou adicionar funcionalidades.
- Corrigir os bugs abaixo, exceto o marcado como incluído. Os demais estão na [003](../003-correcao-de-bugs/spec.md).

## Bugs conhecidos

Identificados por leitura do código, ainda não reproduzidos:

- **Incluído:** ícones personalizados são alterados diretamente no estado do Redux (`bookmark.js`). O RNF-05 exige corrigir.
- Remover um favorito antes de `customIcons` carregar lança erro, pois o código espalha um valor nulo (`bookmark.js`).
- SVG é aceito pelo código, mas não pelo seletor de arquivos nem pela mensagem de erro (`bookmark.js`).
- Cancelar a seleção de arquivo tenta processar uma imagem vazia (`imageUpload.js`).
- URLs temporárias de imagens são criadas e nunca liberadas (`imageUpload.js`, `indexDbFunctions.js`).

## Perguntas em aberto

Nenhuma.
