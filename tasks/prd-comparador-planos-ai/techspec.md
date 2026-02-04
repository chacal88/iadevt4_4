## Resumo Executivo

Implementaremos uma SPA em React + Vite + TypeScript com Tailwind inspirando-se no design do GitHub. Usaremos Context API para estado global do orçamento e dados dos planos, carregados via `GET /plans` a partir de um JSON estático. A UI usa componentes do shadcn/ui (Slider, Card) para manter consistência. O fluxo principal: carregar planos, armazenar em contexto, renderizar grid responsiva (4 colunas desktop, empilhado no mobile) e filtrar em tempo real conforme o slider.

## Arquitetura do Sistema

### Visão Geral dos Componentes

- `PlansProvider` (Context): busca `/plans`, guarda lista e status (loading/error), expõe `plans` e `budget`.
- `BudgetSlider`: controla `budget` (0-200), exibe valor atual em USD e dispara atualização no contexto.
- `PlanGrid`: orquestra layout responsivo com 4 colunas fixas (Copilot, Cursor, Claude Code, Windsurf).
- `PlanColumn`: recebe ferramenta e planos filtrados, exibe placeholder quando vazio.
- `PlanCard`: mostra nome, preço, features e limites.
- `PlansPage`: compõe slider + grid e lida com estados globais (loading/error/empty).
- `plans.json`: fonte única de dados, servida via endpoint `/plans`.
- Vite dev server middleware / express-lite handler: expõe `/plans` lendo `plans.json` para evitar acoplamento do frontend à origem dos dados.

Fluxo de dados: `PlansProvider` faz fetch em `/plans` → normaliza para modelos → contexto distribui → `BudgetSlider` altera budget → `PlanGrid` filtra (`plan.price <= budget`) → UI reativa.

## Design de Implementação

### Interfaces Principais

```typescript
// src/types/plan.ts
export interface Plan {
  id: string;
  tool: "copilot" | "cursor" | "claude-code" | "windsurf";
  name: string;
  priceUsd: number;
  billingPeriod: "monthly" | "annual";
  features: string[];
  limits?: string;
}
```

```typescript
// src/context/plans-context.tsx
interface PlansContextValue {
  plans: Plan[];
  budget: number;
  isLoading: boolean;
  error?: string;
  setBudget: (value: number[]) => void; // compatível com shadcn Slider
  refetch: () => Promise<void>;
}
```

### Modelos de Dados

- `Plan` (entidade de domínio): id, tool, name, priceUsd (number), billingPeriod, features[], limits?.
- Retorne os objetos do tipo `Plan` dentro de um array.
- JSON (`plans.json`): `Plan[]`.

### Endpoints de API

- `GET /plans`
  - Retorna `Plan[]`.
  - Fonte: arquivo `plans.json` lido no servidor/middleware.
  - Erros: `500` em caso de leitura inválida (frontend exibe estado de erro e botão de retry).

## Pontos de Integração

- Sem integrações externas. O endpoint `/plans` é interno e lê arquivo local.
- Tratamento de erro: fallback UI com mensagem e retry; log em console para debugar.

## Abordagem de Testes

### Testes Unitários

- `BudgetSlider` renderiza range 0-200, exibe valor formatado em USD e dispara `setBudget`.
- `PlanGrid` aplica filtro `priceUsd <= budget` e mantém quatro colunas.
- `PlanColumn` mostra placeholder quando lista vazia.
- Utilizar vitest + @testing-library/react; mocks de contexto para isolamento.

### Testes de Integração

- Fluxo completo em `PlansPage`: mock de fetch `/plans`, render, aguarda dados, move slider e verifica filtragem cumulativa (Free + Pro quando orçamento cobre).
- Erro no fetch: renderiza estado de erro e permite retry disparando nova chamada mockada.
- Responsividade básica: verificar empilhamento via classes utilitárias (snapshot de classes).

## Sequenciamento de Desenvolvimento

### Ordem de Construção

1. Infra de dependências: instalar shadcn/ui, Tailwind (se já configurado, validar), vitest + testing-library.
2. Criar `plans.json` e middleware/handler `/plans` no Vite server (ou servidor express para build) lendo esse arquivo.
3. Definir tipos (`Plan`) e `PlansProvider` com fetch + estado.
4. Implementar `BudgetSlider` (shadcn Slider) com display USD.
5. Implementar `PlanCard`, `PlanColumn`, `PlanGrid`, `PlansPage`.
6. Testes unitários e de integração, cobrindo fluxos de sucesso/erro e filtragem.
7. Revisão de acessibilidade (aria-label no slider, headings na grid) e refinamento visual inspirado no GitHub.

### Dependências Técnicas

- Disponibilidade do middleware/handler `/plans` no ambiente alvo (dev/prod) lendo `plans.json`.
- Tailwind configurado e shadcn/ui instalado.

## Monitoramento e Observabilidade

- Frontend: logs de erro centralizados no contexto (`console.error` com rotulagem).

## Technical Considerations

### Data Collection

- Plan details (names, values, features and limits) must be researched on the web from each tool's official pages before updating `plans.json`.

### Main Decisions

- **Context API** for budget and data state: avoids additional dependency and fulfills user preference.
- **`/plans` endpoint** reading `plans.json`: abstracts data origin and allows future switch to real API without changing frontend.
- **shadcn/ui + Tailwind**: accelerates consistent UI adherent to GitHub design; reduces custom CSS.
- **Client-side filtering** by `priceUsd <= budget`: simple, reactive, no extra round-trips.
- **Fixed USD**: formatting via `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })`.
- **Vite**: keeps stack lightweight; middleware for `/plans` ensures route available in dev and build (when served by Node/Express).

### Known Risks

- Serving `/plans` in production requires hosting that supports middleware/route (not just static file). Mitigation: provide `server.ts` script (express-lite) that reads `plans.json` and serves build + endpoint.
- Outdated data if `plans.json` is not maintained; mitigation: `generatedAt` date displayed small in UI and easy update via single file.
- shadcn/ui not installed: add automated setup and check version compatibility with Tailwind.

### Standards Compliance

- `.cursor/rules/code-standards.md`: English names, avoid magic numbers (constants for slider limits), early returns, verbal functions.
- `.cursor/rules/react.md`: functional components in TSX, Context API allowed, Tailwind for styles, avoid props spread, hooks named `use...`, components <300 lines.
- `.cursor/rules/tests.md`: vitest/testing-library aligned with Jest style (describe/it/expect), AAA, independent tests, broad coverage.

### Relevant Files

- `tasks/prd-comparador-planos-ai/prd.md`
- `tasks/prd-comparador-planos-ai/techspec.md` (this one)
- `template/techspec-template.md`
- `src/context/plans-context.tsx`
- `src/components/budget-slider.tsx`
- `src/components/plan-grid.tsx`
- `src/components/plan-column.tsx`
- `src/components/plan-card.tsx`
- `src/pages/plans-page.tsx`
- `src/types/plan.ts`
- `public/data/plans.json`
- `server/plans-handler.ts` (`/plans` route reading `plans.json`)

