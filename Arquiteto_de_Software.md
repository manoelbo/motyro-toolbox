Claro. Assumindo o papel de Arquiteto de Software, preparei o documento técnico a seguir. Ele detalha o stack, as práticas de organização e a modelagem de dados evolutiva para o projeto Motyro Toolbox.

-----

# Documento de Arquitetura de Software: Motyro Toolbox

**Projeto:** Plataforma Digital de Ferramentas de Facilitação da Motyro
**Data:** 16 de agosto de 2025
**Autor:** Gemini (Arquiteto de Software)

## 1\. Tech Stack

A arquitetura do projeto será baseada em um stack moderno, performático e desacoplado (Headless), priorizando a experiência do desenvolvedor e a flexibilidade para futuras evoluções.

| Categoria | Tecnologia | Função no Projeto |
| :--- | :--- | :--- |
| **Frontend** | **Astro** | Framework para construção do site estático (SSG), garantindo máxima performance e SEO. Responsável por consumir os dados do backend e renderizar as páginas. |
| | **Tailwind CSS** | Framework CSS utility-first para estilização rápida e consistente, formando a base do nosso Design System. |
| | **Storybook** | Ferramenta para desenvolvimento e visualização isolada dos componentes de UI (`.astro`), garantindo consistência e reutilização. |
| **Backend (CMS)** | **Payload CMS** | CMS Headless "code-first" baseado em Node.js/Express. Gerenciará todo o conteúdo (ferramentas, categorias, etc.) e fornecerá as APIs (REST/GraphQL) para o frontend. |
| **Banco de Dados** | **PostgreSQL (via Supabase)** | Banco de dados relacional que armazenará todo o conteúdo gerenciado pelo Payload. A extensão `pgvector` do Supabase será usada para a busca semântica. |
| **Plataforma de Deploy** | **Render** | Serviço de nuvem para hospedar tanto o backend (Payload, como um serviço Node.js) quanto o frontend (Astro, como um site estático). |
| **Versionamento** | **GitHub** | Plataforma para hospedagem do repositório de código, facilitando a colaboração e a integração contínua (CI/CD) com o Render. |
| **Serviços de IA** | **OpenAI API** | Utilizada para a geração de texto assistida por IA no admin (`FT-05`) e para a criação de embeddings e respostas na busca semântica (`FT-07`). |
| | **RunwayML API** | Utilizada para a geração de imagens assistida por IA diretamente do painel de administração (`FT-06`). |

## 2\. Boas Práticas e Organização

### 2.1. Boas Práticas

1.  **Monorepo:** O projeto será organizado em um único repositório no GitHub. Isso simplifica o gerenciamento de dependências e a consistência entre o frontend e o backend.
2.  **Versionamento com Git:** Adotaremos o fluxo `Gitflow` simplificado:
      * `main`: Branch de produção, reflete o que está no ar.
      * `develop`: Branch de desenvolvimento principal.
      * `feature/...`: Branches para cada nova funcionalidade ou correção. Pull Requests (PRs) são feitos de `feature` para `develop`.
3.  **Conventional Commits:** Todos os commits seguirão a especificação de [Conventional Commits](https://www.conventionalcommits.org/) (ex: `feat:`, `fix:`, `docs:`) para um histórico claro e automatização de changelogs.
4.  **Variáveis de Ambiente:** Nenhuma chave de API, senha de banco de dados ou outro segredo será commitado. Todos os dados sensíveis serão gerenciados através de arquivos `.env` localmente e configurados como "Environment Variables" no Render.
5.  **Tipagem de ponta a ponta:** Usaremos TypeScript tanto no backend (Payload) quanto no frontend (Astro) para garantir a segurança de tipos e reduzir bugs. Será possível compartilhar tipos (interfaces) entre os dois projetos.
6.  **Desenvolvimento Orientado a Componentes (CDD):** Os componentes de UI do Astro serão desenvolvidos e testados visualmente no Storybook antes de serem integrados às páginas principais.

### 2.2. Arquitetura de Pastas

O projeto será estruturado em um monorepo com duas pastas principais, uma para o backend e outra para o frontend.

```bash
motyro-toolbox/
├── .github/              # Configurações de CI/CD (GitHub Actions)
├── .vscode/              # Configurações do editor (opcional)
├── backend/              # Projeto Payload CMS (Backend)
│   ├── src/
│   │   ├── collections/  # Definição das nossas coleções (Tools, Categories, etc.)
│   │   │   ├── Users.ts
│   │   │   └── Tools.ts
│   │   ├── components/   # Componentes React customizados para o Admin UI
│   │   ├── endpoints/    # Endpoints customizados para as integrações de IA
│   │   └── payload.config.ts # Arquivo de configuração principal do Payload
│   ├── .env.example
│   └── package.json
├── frontend/             # Projeto Astro (Frontend)
│   ├── src/
│   │   ├── assets/       # Imagens, fontes, etc.
│   │   ├── components/   # Componentes Astro/React reutilizáveis (Card.astro, Button.astro)
│   │   ├── layouts/      # Estrutura base das páginas (Layout.astro)
│   │   └── pages/        # Rotas e páginas do site (index.astro, [slug].astro)
│   ├── .storybook/       # Configuração do Storybook
│   ├── .env.example
│   └── package.json
└── README.md
```

## 3\. Modelagem do Banco de Dados

A modelagem de dados evoluirá junto com as fases do projeto. As "Collections" abaixo são definidas no código do Payload e se tornam tabelas no banco de dados PostgreSQL.

-----

### **Fase 1: `v1.0 - Foundation`**

Nesta fase, o foco é ter a estrutura básica para as ferramentas.

**Tabelas (Collections):** `Users`, `Media`, `Tools`

**Diagrama ERD:**

```mermaid
erDiagram
    Users {
        string email
        string password
        string role
    }
    Media {
        string url
        string filename
        string mimeType
    }
    Tools {
        string title
        string slug
        json description
        json objective
        json whenToUse
        string timeEstimate
        int featuredImageId
    }
    Tools }o--|| Media : "featuredImage"
```

**Definição da Collection `Tools`:**

| Campo | Tipo no Payload | Descrição |
| :--- | :--- | :--- |
| `title` | `text` | Título da ferramenta. |
| `slug` | `text` (index: unique) | URL amigável, gerado a partir do título. |
| `description` | `richText` | Descrição completa e instruções. |
| `objective` | `richText` | Objetivo principal da atividade. |
| `whenToUse` | `richText` | Sugestões de quando a ferramenta é mais eficaz. |
| `featuredImage`| `relationship` to `Media` | Imagem de destaque para o card. |
| `timeEstimate` | `select` | Opções de tempo (ex: "10-15m", "15-30m"). |

-----

### **Fase 2: `v1.1 - Discovery`**

Adicionamos taxonomia para permitir a filtragem.

**Novas Collections:** `Categories`, `Tags`
**Collections Modificadas:** `Tools`

**Diagrama ERD:**

```mermaid
erDiagram
    Media {
        string url
    }
    Categories {
        string name
    }
    Tags {
        string name
    }
    Tools {
        string title
        string slug
        int featuredImageId
    }
    Tools }o--|| Media : "featuredImage"
    Tools }|--|{ Categories : "categories"
    Tools }|--|{ Tags : "tags"
```

**Modificações na Collection `Tools`:**

| Campo | Tipo no Payload | Descrição |
| :--- | :--- | :--- |
| `categories` | `relationship` to `Categories` (many) | Associa a ferramenta a uma ou mais categorias. |
| `tags` | `relationship` to `Tags` (many) | Associa a ferramenta a uma ou mais tags. |

-----

### **Fase 3: `v1.2 - AI Assistant`**

Adicionamos uma forma de versionar as imagens geradas por IA.

**Novas Collections:** `GeneratedImages`
**Collections Modificadas:** `Tools`

**Diagrama ERD:**

```mermaid
erDiagram
    Media { string url }
    Categories { string name }
    Tags { string name }
    GeneratedImages {
        string prompt
        int imageId
    }
    Tools {
        string title
        int featuredImageId
    }
    Tools }o--|| Media : "featuredImage"
    Tools }|--|{ Categories : "categories"
    Tools }|--|{ Tags : "tags"
    Tools }o--o{ GeneratedImages : "aiImageVersions"
    GeneratedImages }o--|| Media : "image"
```

**Nova Collection `GeneratedImages`:**

| Campo | Tipo no Payload | Descrição |
| :--- | :--- | :--- |
| `prompt` | `textarea` | O prompt usado para gerar a imagem. |
| `image` | `relationship` to `Media` | A imagem gerada e salva. |
| `parentTool` | `relationship` to `Tools` | Link para a ferramenta de origem. |

-----

### **Fase 4: `v1.3 - AI Concierge`**

A principal mudança não é uma nova coleção, mas a adição de um campo de vetor para busca semântica, que não será visível na UI do Admin.

**Collections Modificadas:** `Tools`

**Diagrama ERD:**
*O diagrama visual não muda em relação à Fase 3, pois o campo de vetor é um atributo da tabela `Tools` que não possui relação visual com outras tabelas.*

**Modificações na Collection `Tools` (no nível do Banco de Dados):**

| Campo | Tipo no Banco de Dados | Descrição |
| :--- | :--- | :--- |
| `contentVector` | `vector` | Um vetor de embeddings gerado a partir do conteúdo textual da ferramenta (título, descrição, objetivo). Este campo é populado por um `hook` do Payload e utilizado pela extensão `pgvector` para buscas de similaridade. |