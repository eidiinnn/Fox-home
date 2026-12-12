# Spec-driven development

A spec é a fonte da verdade: primeiro se decide o comportamento, depois se escreve o código.

## Fluxo

| Etapa | Arquivo | Responde | Avança quando |
| --- | --- | --- | --- |
| 1. Especificar | `spec.md` | O quê e por quê | Não há perguntas em aberto e o mantenedor aprova |
| 2. Planejar | `plan.md` | Como | O plano cobre todos os requisitos e respeita a constituição |
| 3. Dividir | `tasks.md` | Em que ordem | Cada tarefa tem uma forma de verificação |
| 4. Implementar | código | - | Todas as tarefas e critérios de aceite foram verificados |

Para começar, copie `_templates/` para `specs/NNN-nome-curto/`, usando o próximo número livre.

## Quando uma spec é necessária

- **Sim:** funcionalidade nova, mudança de comportamento, mudança no formato dos dados salvos, refatoração ampla, troca de dependência importante.
- **Não:** correção pontual de bug, texto, ajuste visual pequeno, atualização de patch.

## Status

`Rascunho` → `Aprovada` → `Implementada`. Uma spec abandonada vira `Cancelada`, com o motivo.

Specs implementadas ficam como histórico. Se o comportamento mudar depois, crie uma spec nova que referencie a antiga.

## Convenções

- Requisitos têm ID (`RF-01` funcional, `RNF-01` não funcional), e plano e tarefas citam esses IDs.
- Dúvidas são marcadas com `[A DEFINIR: pergunta]`. Uma spec com essa marca não pode ser aprovada.
- `spec.md` descreve comportamento observável. Detalhes de implementação ficam em `plan.md`, exceto quando a mudança é em si técnica.

## Specs

| ID | Título | Status |
| --- | --- | --- |
| [001](001-migracao-typescript/spec.md) | Migração para TypeScript | Cancelada (substituída pela 002) |
| [002](002-typescript-solid-clean-code/spec.md) | TypeScript, SOLID, clean code e atualização dos módulos | Aprovada |
| [003](003-correcao-de-bugs/spec.md) | Correção dos bugs conhecidos | Rascunho |
