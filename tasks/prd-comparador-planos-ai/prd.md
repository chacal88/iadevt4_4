# PRD - Comparador de Planos de AI para Devs

## Visão Geral

O "Comparador de Planos de AI para Devs" é uma ferramenta interativa que permite aos desenvolvedores e gestores comparar as ofertas das principais ferramentas de assistência de código baseadas em IA (GitHub Copilot, Cursor, Claude Code e Windsurf). A comparação é filtrada dinamicamente por um orçamento definido pelo usuário através de um slider, exibindo quais planos se encaixam no valor estipulado. O objetivo é simplificar a decisão de investimento em ferramentas de produtividade.

## Objetivos

- **Facilitar a Decisão de Compra**: Permitir que usuários visualizem rapidamente o "poder de compra" de seu orçamento em diferentes ferramentas.
- **Engajamento**: Aumentar o tempo de interação na página através do componente interativo (slider).
- **Clareza de Informação**: Centralizar informações de preços e features de ferramentas concorrentes em uma única visualização comparativa.

## Histórias de Usuário

1.  **Desenvolvedor Individual**: Como um desenvolvedor freelancer, eu quero ajustar um slider para o meu orçamento mensal máximo (ex: $20) para ver quais ferramentas oferecem planos Pro dentro desse limite.
2.  **Tech Lead**: Como um líder técnico, eu quero visualizar os planos "Business" ou "Enterprise" ao aumentar o orçamento para $50+ para avaliar recursos de segurança e gestão de equipe.
3.  **Estudante**: Como estudante, eu quero arrastar o slider para $0 para ver rapidamente quais ferramentas oferecem planos gratuitos e quais são suas limitações.

## Funcionalidades Principais

### 1. Seletor de Orçamento (Slider)
- **O que faz**: Permite ao usuário selecionar um valor monetário entre $0 e $200.
- **Por que é importante**: É o mecanismo principal de interação e filtro da comparação.
- **Como funciona**: Um componente de slider horizontal. O valor selecionado atualiza em tempo real a exibição dos planos abaixo.
- **Requisitos Funcionais**:
    1.  O slider deve ter um intervalo de $0 a $200.
    2.  O valor atual deve ser exibido visualmente próximo ao "thumb" do slider ou em um mostrador dedicado.
    3.  A interação deve ser fluida (arrastar).

### 2. Grid de Comparação de Ferramentas
- **O que faz**: Exibe as 4 ferramentas (Copilot, Cursor, Claude Code, Windsurf) em colunas distintas.
- **Por que é importante**: Permite a comparação lado a lado.
- **Como funciona**: Uma estrutura de grid que mantém as colunas fixas para cada ferramenta, preenchendo-as com cards de planos conforme o filtro.
- **Requisitos Funcionais**:
    1.  Deve exibir sempre 4 colunas (uma para cada ferramenta), mesmo que uma ferramenta não tenha planos no valor selecionado (nesse caso, a coluna fica vazia ou com indicador de "sem planos").
    2.  Em dispositivos móveis, as colunas devem se empilhar verticalmente.

### 3. Exibição Dinâmica de Planos
- **O que faz**: Mostra os cards dos planos que custam **menos ou igual** ao valor selecionado no slider.
- **Por que é importante**: Contextualiza o valor do dinheiro do usuário.
- **Como funciona**: Ao mover o slider, o sistema filtra a lista de planos e exibe/oculta cards. A filtragem é cumulativa (mostra Free + Pro se o valor cobrir o Pro).
- **Requisitos Funcionais**:
    1.  Cada card de plano deve conter: Nome do Plano, Preço, Lista de Features principais e Limites de uso.
    2.  A atualização da visualização deve ser reativa à mudança do slider.

### 4. Gestão de Dados (JSON Externo)
- **O que faz**: Carrega as informações dos planos de um arquivo separado.
- **Por que é importante**: Facilita a manutenção e atualização dos preços sem necessidade de alterar o código do componente.
- **Como funciona**: A aplicação lê um arquivo `plans.json` (ou similar) na inicialização ou tempo de execução.
- **Requisitos Funcionais**:
    1.  Os dados não devem estar "hardcoded" nos componentes React.
    2.  Estrutura do JSON deve suportar múltiplos planos por ferramenta.

## User Experience

- **Desktop**: 4-column layout side by side. User has a panoramic view.
- **Mobile**: Single column layout (stacked). User scrolls vertically to see different tools.
- **Feedback**: Card transitions (appearing/disappearing) should be smooth if possible, but slider response must be immediate.
- **Design System**: Use components from existing library (Shadcn/UI) to maintain visual consistency (buttons, cards, sliders, typography).

## High-Level Technical Constraints

- **Frontend**: React implementation.
- **Styling**: Tailwind CSS (project standard).
- **Data**: Static JSON file imported locally. No backend or complex database at this time.
- **Components**: Reuse `shadcn/ui` (Slider, Card, etc.) if available in the project.

## Out of Scope

- Payment or direct plan subscription via app.
- Integration with official tool APIs for real-time price fetching (data will be manual in JSON).
- Deep technical comparison (code benchmarks) - focus is on commercial/declared features.
- User authentication to save preferences.

### Data Collection

- Plan details (names, values, features and limits) must be researched on the web from each tool's official pages before updating `plans.json`.
