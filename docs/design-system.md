# Green UI — Design System (Boilerplate)

Design system oficial para todos os novos projetos criados a partir deste boilerplate.

## Objetivo

- Consistência visual entre projetos
- Velocidade de implementação
- Escalabilidade com `ui/` (wrappers) e `patterns/` (compostos)
- Base para evolução futura (tokens portáveis)

## Direção visual

- Minimalista
- Premium
- Técnico
- Dark-first

## Princípios

- Menos é mais
- Espaço é valor
- Cor é destaque, não decoração
- Consistência acima de criatividade isolada

## Tokens base (dark-first)

Referência aplicada em `src/index.css`:

- `--background: #09090b`
- `--card: #18181b`
- `--border: #27272a`
- `--foreground: #fafafa`
- `--muted-foreground: #a1a1aa`
- `--primary: #22c55e`
- `--destructive: #ef4444`
- `--radius: 0.625rem` (10px)

Tipografia:

- UI: `Inter`
- Técnico/código: `JetBrains Mono`

## Arquitetura

```txt
src/
  components/
    ui/         # wrappers de primitives
    patterns/   # blocos compostos de página
  app/
  pages/
  lib/
  store/
```

## Regras de implementação

- Não usar components base diretamente fora de `components/ui`
- Sempre preferir wrappers internos em `components/ui`
- Evitar excesso de cor e sombra
- Priorizar contraste, borda e espaçamento
- Reusar patterns antes de criar variações locais

## Componentes padrão do boilerplate

### UI (`components/ui`)

- `button`, `input`, `label`, `textarea`, `card`, `dialog`, `dropdown-menu`, `sonner`

### Patterns (`components/patterns`)

- `page-shell`
- `page-header`
- `app-footer`

## Checklist para novos projetos

Antes de começar features:

1. Manter tokens de `src/index.css` (não trocar paleta base sem necessidade real)
2. Criar layout inicial com `PageShell` + `PageHeader`
3. Usar wrappers de `components/ui` em toda nova tela
4. Evitar adicionar libs de UI sem necessidade clara
5. Validar `build`, `lint` e `test` no setup inicial

## Baseline de acessibilidade

- Contraste visual dos estados principais (normal/hover/focus/destructive)
- Foco visível em todos os controles interativos
- Navegação por teclado nas telas do playground
- Semântica mínima: `label` associado em campos de formulário

## Evolução

Quando o design system evoluir:

- atualizar este arquivo primeiro
- depois atualizar o boilerplate
- só então aplicar em projetos existentes
