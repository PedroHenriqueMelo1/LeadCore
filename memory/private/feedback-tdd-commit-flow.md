---
name: TDD Commit Flow
description: TDD cycle with separate commits: test file first, then implementation
type: feedback
---

## Regra: Commits para novos testes unitários

**Quando criar novo teste unitário, seguir este fluxo:**

1. **VERMELHO** → Escreve teste → falha
2. **AMARELO** → Implementação mínima só pra passar → teste passa
3. **VERDE** → Commit separado do arquivo de teste (`test:`)
4. **VERDE** → Commit geral com mudança completa (`feat:`, `fix:`, etc.)

**Formato de commit:**

```bash
# Commit 1: apenas o teste
git add src/services/users/register/service.test.ts
git commit -m "test: ensure register service returns InvalidEmailError"

# Commit 2: implementação completa — mesma mensagem, só muda o prefixo
git add .
git commit -m "feat: ensure register service returns InvalidEmailError"
```

**Por que:**
- Histórico limpo: teste e implementação separados
- Código review mais fácil: reviewer vê teste antes da implementação
- Conventional Commits: `test:` para testes, `feat:` para features
- Mensagem idêntica: apenas o prefixo muda entre commits para facilitar busca e revisão

**Quando aplicar:**
- Apenas para **novos** testes unitários
- Correções de bugs existentes: commit normal direto
- Refatoração sem mudança de comportamento: `refactor:`

**Como aplicar:**
- Verificar `git status` antes de cada commit
- Sempre fazer commit do teste primeiro (antes da implementação)
- Conventional Commits: `test:`, `feat:`, `fix:`, `refactor:`, `docs:`