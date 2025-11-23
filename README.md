# React Stock 📦

Um sistema de gerenciamento de estoque completo (SPA) desenvolvido como projeto final do curso de **Fundamentos do React**.

![Screenshot do projeto](./public/screenshotProject.png)

## 🎯 Objetivo

Este projeto foi desenvolvido com o propósito de **aplicar na prática** todos os conceitos fundamentais do React. O objetivo foi sair da teoria e construir uma aplicação funcional que resolvesse um problema real (gestão de inventário), consolidando conhecimentos sobre:

* **Componentização:** Criação e reutilização de componentes (como `Header`, `Footer`, `DeleteButton`).
* **Gestão de Estado (`useState`):** Controle de inputs de formulário e dados dinâmicos.
* **Efeitos Colaterais (`useEffect`):** Sincronização de dados ao carregar componentes de edição.
* **Rotas (SPA):** Navegação fluida entre páginas usando `react-router-dom` sem recarregar o navegador.
* **Parâmetros de URL:** Uso de rotas dinâmicas para visualizar e editar itens específicos (`/items/:id`).
* **Persistência:** Salvamento de dados no navegador usando `LocalStorage`.

## 🚀 Evolução e Arquitetura

Além do escopo inicial do exercício, este projeto passou por uma **refatoração avançada** para adotar padrões de arquitetura profissional:

1.  **Context API:** Migração de *Prop Drilling* e Hooks isolados para um **Gerenciamento de Estado Global** (`StockContext`), garantindo que o Dashboard e a Lista de Itens estejam sempre sincronizados.
2.  **Entidades:** Implementação de classes (`StockItem`) para centralizar regras de negócio, geração de IDs e datas.
3.  **Performance:** Uso de `useMemo` para otimizar cálculos pesados no Dashboard.
4.  **Organização:** Estrutura de pastas escalável separando responsabilidades (Contexts, Hooks, Entities, Pages, Components).

## ✨ Funcionalidades

-   **Dashboard Geral:** Visão rápida com métricas de diversidade, inventário total, itens recentes e itens com baixo estoque.
-   **Cadastro de Itens:** Formulário com validação para adicionar novos produtos.
-   **Listagem Completa:** Tabela com todos os itens, permitindo ações rápidas.
-   **Visualização Detalhada:** Página individual para cada item com dados de criação e atualização.
-   **Edição de Dados:** Reutilização do formulário para atualizar informações de itens existentes.
-   **Exclusão Segura:** Botão de exclusão com confirmação e redirecionamento automático.

## 🛠️ Tecnologias

-   [React](https://reactjs.org/)
-   [Vite](https://vitejs.dev/)
-   [React Router DOM](https://reactrouter.com/)
-   CSS Modules
-   JavaScript (ES6+)

## Como rodar o projeto

1. Clone o repositório:
```bash
git clone https://github.com/joelfeitosadev/ReactStock.git
```

2. Entre na pasta do projeto:
```bash
cd ReactStock
```

3. Instale as dependências:
```bash
npm install
```

4. Rode o projeto:
```bash
npm run dev
```

5. Acesse no navegador: O projeto estará rodando geralmente em http://localhost:5173

Desenvolvido por Joel Feitosa da Silva como parte da jornada de aprendizado em desenvolvimento Front-end.