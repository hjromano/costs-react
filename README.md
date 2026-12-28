# 📊 Costs — Gerenciador de Projetos e Orçamentos

Aplicação web desenvolvida em **React** para criação, acompanhamento e controle financeiro de projetos, permitindo gerenciar orçamentos totais e adicionar serviços de forma dinâmica.

---

### 🎯 Funcionalidades

* **Criação e Edição de Projetos:** Cadastro de novos projetos com definição de nome, orçamento total e categoria.
* **Controle de Orçamento e Custos:** Cálculo automático do valor utilizado conforme novos serviços são adicionados ou removidos.
* **Gestão de Serviços:** Adição e exclusão de serviços vinculados a cada projeto com atualização em tempo real.
* **Navegação SPA (Single Page Application):** Transição fluida entre páginas sem recarregamento utilizando roteamento dinâmico.
* **Feedback Visual:** Exibição de mensagens de alerta para confirmação de ações e validação de limite de orçamento.

---

### 🛠️ Tecnologias Utilizadas

* **React** — Construção da interface baseada em componentes reutilizáveis e gerenciamento de estado (`Hooks`)
* **React Router** — Roteamento e navegação dinâmica entre as páginas da aplicação
* **JavaScript (ES6+)** — Lógica de negócio, consumo de API e manipulação de dados
* **CSS Modules** — Estilização isolada por componente e responsividade
* **JSON Server** — Simulação de API REST para persistência de projetos e serviços

---

### 🏗️ Arquitetura e Decisões Técnicas

Para manter o código organizado e facilitar a evolução do projeto, a estrutura foi dividida em três responsabilidades:

* **Camada Visual (`src/components/pages` e `src/components/layout`):** Componentes focados exclusivamente na renderização da interface, formulários reutilizáveis e navegação via `React Router`.
* **Gerenciamento de Estado:** Uso de React Hooks (`useState`, `useEffect`) para controlar o ciclo de vida dos dados, alternância de formulários e atualização reativa da tela.
* **Regras de Negócio e Cálculo (`src/utils/budgetCalculations.js`):** Isolamento da lógica matemática de soma, subtração e validação de limite de orçamento fora dos componentes de interface, facilitando testes e manutenção.
