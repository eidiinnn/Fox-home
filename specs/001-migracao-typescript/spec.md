# 001: Migração para TypeScript

Status: Cancelada (substituída pela [002](../002-typescript-solid-clean-code/spec.md), que une a migração à refatoração)
Criada em: 2026-12-12

## Problema

O projeto é todo em JavaScript. O estado global é alterado por uma action genérica (`SET_STATE_ITEM`) que aceita qualquer chave e qualquer valor, então um erro de digitação ou de tipo só aparece no navegador. Também não há testes automatizados.

## Objetivo

Todo o código de `src/` em TypeScript com checagem estrita, sem nenhuma mudança perceptível para quem usa a extensão.

## Requisitos

### Migração

- **RNF-01:** Todo arquivo de código em `src/` deve ser `.ts` ou `.tsx`.
- **RNF-02:** O projeto deve compilar com `strict: true`, sem `@ts-ignore`, `@ts-nocheck` nem `any` explícito.
- **RNF-03:** Deve ser erro de compilação despachar `SET_STATE_ITEM` com chave inexistente ou com valor de tipo incompatível com a chave.
- **RNF-04:** Deve existir um comando `npm run typecheck`.

### Comportamento a preservar

- **RF-01 (Dados salvos):** Configurações, imagem e ícones gravados pela versão 0.1.18 devem carregar sem perda. Permanecem iguais: a chave `settings` do `localStorage`, os bancos `fox-home` e `imageDB` e os nomes de campos e tabelas, incluindo `itens`.
- **RF-02 (Padrões):** Sem configurações salvas, devem ser usados e gravados os valores padrão atuais.
- **RF-03 (Salvar e descartar):** Alterações aparecem de imediato. "Save" persiste; o ícone de fechar restaura o que estava salvo.
- **RF-04 (Relógio):** Formato `HH:mm`, ou `hh:mm A` com a opção de 12 horas, no fuso escolhido. Fuso vazio ("Auto") usa o do navegador.
- **RF-05 (Favoritos):** Até 6 links. O ícone segue a prioridade: personalizado, lista conhecida por domínio, primeira letra do domínio. Links vazios não aparecem.
- **RF-06 (Aparência):** Os controles deslizantes e as cores produzem o mesmo visual, inclusive nos extremos. Opacidade 0 escolhida no controle deixa o container transparente, e blur 0 remove o desfoque.
- **RF-07 (Imagem):** O envio redimensiona a imagem para no máximo 1280x720, permite recortar e aplica fundo e recorte.

## Critérios de aceite

- [ ] **CA-01 (RNF-01):** Não há arquivos `.js` ou `.jsx` em `src/`.
- [ ] **CA-02 (RNF-02, RNF-04):** `npm run typecheck` e `npm run build` terminam sem erros, e uma busca não encontra supressões nem `any` explícito.
- [ ] **CA-03 (RNF-03):** Uma chave errada e um valor de tipo errado em `SET_STATE_ITEM` falham no typecheck.
- [ ] **CA-04 (RF-01):** Com dados criados pela 0.1.18 no mesmo perfil e origem, a versão migrada mostra as mesmas configurações, imagem e ícones.
- [ ] **CA-05 (RF-02 a RF-07):** Os testes escritos contra o código JavaScript passam, sem alterar as expectativas, no código migrado.
- [ ] **CA-06:** A pasta `build/` carrega como extensão e substitui a nova aba.

## Fora do escopo

- Trocar Create React App por Vite, atualizar React ou adotar Redux Toolkit.
- Mudar o visual ou adicionar funcionalidades.
- Corrigir os bugs abaixo.

## Bugs conhecidos, para tratar à parte

Identificados por leitura do código, ainda não reproduzidos:

- `bookmark.js`: remover um favorito antes de `customIcons` carregar do IndexedDB lança erro, pois o código espalha um valor nulo.
- `bookmark.js`: ícones personalizados são alterados diretamente no estado do Redux.
- `bookmark.js`: SVG é aceito pelo código, mas não pelo seletor de arquivos nem pela mensagem de erro.
- `imageUpload.js`: cancelar a seleção de arquivo tenta processar uma imagem vazia.

## Perguntas em aberto

Nenhuma. Falta a aprovação do mantenedor.
