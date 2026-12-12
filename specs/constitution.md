# Constituição

Princípios que valem para todas as specs. Uma exceção precisa ser justificada no `plan.md`.

1. **Dados do usuário são preservados.** Configurações (`localStorage`) e imagens e ícones (IndexedDB) de versões anteriores continuam funcionando após uma atualização. Mudança de formato exige migração.
2. **Tudo é local.** Nenhum dado do usuário sai do navegador, e a extensão não pede permissões sem uma spec que as justifique.
3. **Abrir uma aba é instantâneo.** Esta página aparece a cada nova aba; dependências novas precisam justificar seu peso.
4. **Configurar é reversível.** Mudanças aparecem na hora na pré-visualização e só persistem ao salvar; fechar descarta.
5. **Refatoração não muda comportamento.** Bugs encontrados no caminho são registrados e corrigidos à parte.
6. **Simplicidade primeiro.** Nada de abstração para necessidades hipotéticas.
