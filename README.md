# Sistema Acolher — Acompanhamento Escolar de Alunos com TEA

Protótipo funcional desenvolvido em React + Vite + Tailwind CSS v4.

## Como Executar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

# Acolher App

Aplicação web desenvolvida para apoiar o acompanhamento escolar, a gestão de inclusão e a comunicação entre educadores, especialistas e famílias. O sistema centraliza informações pedagógicas, registros diários e protocolos de suporte individualizado.

---

## Funcionalidades Principais

* **Dashboard (`DashboardPage`):** Visão geral dos indicadores, alertas e resumo das atividades recentes de acompanhamento.
* **Prontuário do Aluno (`ProntuarioPage`):** Histórico completo, informações de perfil, observações pedagógicas e dados clínicos/educacionais relevantes.
* **Plano Educacional Individualizado - PEI (`PeiPage`):** Criação, acompanhamento de metas, adaptações curriculares e evolução do estudante.
* **Gestão e Registro de Crises (`CrisesPage`):** Protocolos de atuação, gatilhos identificados e histórico de ocorrências para suporte imediato.
* **Transições (`TransicoesPage`):** Planejamento e acompanhamento de mudanças de rotina, etapas escolares ou ambientes.
* **Portal da Família (`FamiliaPage`):** Canal de alinhamento, devolutivas e acompanhamento compartilhado com os responsáveis.
* **Registro Rápido (`RegistroRapidoPage`):** Lançamento ágil de ocorrências, observações diárias e evoluções em sala de aula.

---

## Tecnologias Utilizadas

* **React** — Biblioteca principal para construção da interface
* **Vite** — Bundler e ambiente de desenvolvimento rápido
* **Tailwind CSS** — Framework CSS utilitário para estilização e design responsivo
* **Lucide React** — Biblioteca de ícones para a interface
* **JavaScript (ES6+)** — Lógica e manipulação de estado da aplicação
* **CSS3** — Estilização e layout responsivo

---

## Estrutura do Projeto

```text
acolher-app/
├── index.html
├── package.json
├── .gitignore
├── vite.config.js
└── src/
    ├── components/
    │   ├── common/          # Componentes reutilizáveis (Logo, Avatar, Toast)
    │   ├── layout/          # Estrutura visual (Header, Sidebar)
    │   └── modals/          # Modais globais do sistema (SystemModals)
    ├── data/
    │   └── mockData.js      # Dados simulados para desenvolvimento e testes
    ├── pages/               # Telas principais da aplicação
    │   ├── CrisesPage.jsx
    │   ├── DashboardPage.jsx
    │   ├── FamiliaPage.jsx
    │   ├── PeiPage.jsx
    │   ├── ProntuarioPage.jsx
    │   ├── RegistroRapidoPage.jsx
    │   └── TransicoesPage.jsx
    ├── App.jsx              # Componente raiz e gerenciamento de navegação
    ├── index.css            # Estilos globais
    └── main.jsx             # Ponto de entrada da aplicação