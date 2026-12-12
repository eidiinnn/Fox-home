# 003: Correção dos bugs conhecidos

Status: Rascunho
Criada em: 2026-12-12
Depende de: [002](../002-typescript-solid-clean-code/spec.md) implementada

## Problema

A leitura do código original mostrou quatro possíveis bugs, ainda não reproduzidos. Um quinto (RF-05) apareceu em teste durante a 002. O erro do RF-01 já não ocorre desde a T15 da 002, mas falta conferir se o ícone do favorito removido também é apagado.

A 002 reescreve os trechos onde eles estão, então alguns podem deixar de existir.

Sobre o SVG: o seletor do ícone personalizado não filtra formatos, porque o pacote usado antes ignorava o filtro. A validação aceita PNG, JPG e SVG, mas a mensagem de erro só cita PNG e JPG.

## Objetivo

Cada bug da lista está corrigido e coberto por teste, ou descartado com a comprovação de que não ocorre mais.

## Requisitos

- **RNF-01:** Antes de corrigir, cada bug deve ser verificado no código resultante da 002. Se não ocorrer mais, o requisito é encerrado com essa comprovação.
- **RF-01 (Remover favorito):** Quando o usuário remove um favorito antes de os ícones personalizados carregarem, o sistema deve remover o favorito sem erro.
- **RF-02 (SVG):** O seletor de arquivos, a validação e a mensagem de erro do ícone personalizado devem aceitar e informar os mesmos formatos: PNG, JPG e SVG.
- **RF-03 (Cancelar imagem):** Quando o usuário cancela a escolha da imagem de fundo, o sistema deve manter tudo como estava, sem erro.
- **RF-04 (Memória):** URLs temporárias de imagens devem ser liberadas quando deixam de ser usadas.
- **RF-05 (Ícone escolhido cedo):** Quando o usuário escolhe um ícone personalizado antes de o IndexedDB terminar de carregar, o sistema deve manter a escolha, em vez de sobrescrevê-la com os dados carregados.

## Critérios de aceite

- [ ] **CA-01 (RNF-01):** Cada requisito RF tem registrado se o bug foi reproduzido após a 002.
- [ ] **CA-02 (RF-01):** Dado que os ícones ainda não carregaram, quando um favorito é removido, então ele some da lista e nenhum erro é lançado.
- [ ] **CA-03 (RF-02):** O seletor oferece PNG, JPG e SVG, os três são aceitos e a mensagem de erro lista exatamente esses formatos.
- [ ] **CA-04 (RF-03):** Dado o seletor de imagem aberto, quando o usuário cancela, então a imagem atual permanece e o recorte não abre.
- [ ] **CA-05 (RF-04):** Ao trocar ou descartar uma imagem, as URLs anteriores são liberadas e a imagem em uso continua visível.
- [ ] **CA-06 (RF-05):** Dado que os ícones ainda não carregaram, quando um ícone é escolhido e salvo, então ele está gravado após reabrir.

## Fora do escopo

- Bugs novos encontrados durante a 002, que entram aqui só por alteração desta spec.

## Perguntas em aberto

Nenhuma. Falta a aprovação do mantenedor.
