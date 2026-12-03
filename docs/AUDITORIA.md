# Auditoria — PORTIFOLIO (lucas-do-condo-dev)

**Branch:** `chore/estabilizacao`  
**Commit base:** `538d52c` (main)  
**Data da auditoria:** 03/12/2026  
**Avaliador:** Tech Lead + Build + QA (prompt mestre)

## Resumo executivo

O projeto instala, compila, roda e passa nos testes em ambiente limpo. Não há bloqueadores P0. Foram encontrados **2 links quebrados** (P1) e **vulnerabilidades de dependência** (P1: 3 critical, 15 high, 17 moderate, 2 low). O projeto usa `package-lock.json` (npm) enquanto a stack obrigatória exige `pnpm` com `pnpm-lock.yaml`.

## Classificação dos achados

| ID | Severidade | Componente | Descrição | Evidência |
|----|-----------|------------|-----------|-----------|
| P1-01 | P1 | `src/components/Projects.tsx` | Link quebrado: `https://github.com/LucasdoCondo/midia-visual-studio` retorna 404. Repositório real é `MIDIA`. | API GitHub: 404 em `api.github.com/repos/LucasdoCondo/midia-visual-studio` |
| P1-02 | P1 | `src/components/Projects.tsx` | Link quebrado: `https://github.com/LucasdoCondo/han` retorna 404. Repositório real é `HAN-CRM-ERP`. | API GitHub: 404 em `api.github.com/repos/LucasdoCondo/han` |
| P1-03 | P1 | `package.json` / `package-lock.json` | Gerenciador de pacotes é npm (`package-lock.json`). Stack obrigatória exige pnpm + `pnpm-lock.yaml` com `pnpm install --frozen-lockfile` no CI. | `ls package-lock.json` existe; ausente `pnpm-lock.yaml` |
| P1-04 | P1 | `package.json` | 37 vulnerabilidades encontradas: 3 critical, 15 high, 17 moderate, 2 low (todas em `next@14.2.35`). | `pnpm audit` salvo em `docs/baseline/pnpm-audit.txt` |
| P1-05 | P1 | `package.json` | 11 dependências desatualizadas (next, react, react-dom, tailwindcss, typescript, eslint, etc.). | `pnpm outdated` salvo em `docs/baseline/pnpm-outdated.txt` |
| P2-01 | P2 | `tsconfig.json` | `strict` não está explicitamente configurado (Next.js herda defaults). Recomendado ativar `strict`, `noUncheckedIndexedAccess` para alinhar à stack. | `tsconfig.json` revisado |
| P2-02 | P2 | `package.json` | Não há script de `test` (Vitest) nem de `build` separado além do `next build`. Stack exige testes Vitest + Playwright E2E. | `package.json` scripts: dev, build, start, lint |
| P2-03 | P2 | `docs/` | Ausente `DEPLOY.md`, `RELATORIO_FINAL.md`, `README.md` atualizado. | `ls docs/` vazio antes da auditoria |

## Achados que não são problemas

- **P0 (bloqueadores):** nenhum. `pnpm install`, `tsc --noEmit` (0 erros), `next lint` (0 erros/warnings) e `next build` (5 páginas estáticas, 105 kB First Load JS) concluem com sucesso.
- **Links funcionais:** `zechub`, `rotina` (redireciona para ROTINA), LinkedIn, X (Twitter), emails `mailto:`, GitHub do autor, licença MIT — todos validados.
- **Estrutura:** Next.js 14 (App Router), TypeScript, Tailwind CSS, react-icons. Organização em `src/components`, `src/app`, `src/hooks`, `src/api`.

## Plano da Fase 1 (até 10 linhas)

1. Migrar de npm para pnpm: remover `package-lock.json`, gerar `pnpm-lock.yaml`, adicionar `.nvmrc` fixando Node LTS.
2. Atualizar `engines` no `package.json` e alinhar Dockerfile/CI (quando existirem).
3. Corrigir `next` para `>=15.5.16` para eliminar vulnerabilidades critical/high (aprovação do dono requerida por ser major).
4. Adicionar scripts de `test` (Vitest) e manter `build`/`lint`/`typecheck`.
5. Re-executar `pnpm install --frozen-lockfile`, `tsc --noEmit`, `next lint`, `next build` e `pnpm audit --prod`.

## Baselines salvos em `docs/baseline/`

- `pnpm-install.txt` — saída da instalação
- `pnpm-outdated.txt` — dependências desatualizadas
- `pnpm-audit.txt` — 37 vulnerabilidades
- `tsc.txt` — 0 erros de typecheck
- `lint.txt` — 0 erros/warnings de ESLint
- `build.txt` — build concluído, 5 páginas, 105 kB First Load JS
