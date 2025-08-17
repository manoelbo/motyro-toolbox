
# Plano de Deploy e Estratégia de Ambientes: Motyro Toolbox (v2)

**Autor:** Gemini (DevOps)
**Data:** 16 de agosto de 2025

## Filosofia

Nosso processo de deploy será baseado em CI/CD (Integração Contínua / Entrega Contínua) via GitHub e Render. A filosofia é **automação, consistência e segurança**, começando desde o primeiro dia. Este documento foi atualizado para incluir os comandos oficiais das plataformas e otimizar o fluxo de trabalho para o uso do Cursor IDE e do Supabase CLI.

## 1\. Ferramentas e Workflow do Desenvolvedor Local

Antes do deploy, o ambiente local precisa ser robusto e consistente.

  * **IDE:** **Cursor**, por ter IA integrada, será usado para acelerar a escrita, refatoração e depuração do código.
  * **Banco de Dados Local:** **Supabase CLI** será a ferramenta principal. Ele nos permite rodar todo o ecossistema Supabase (Postgres, Auth, etc.) localmente via Docker com comandos simples. Isso garante que cada desenvolvedor trabalhe em um ambiente de banco de dados idêntico e isolado, sem o risco de afetar o ambiente de Staging.

O fluxo de trabalho local será:

1.  Clone o repositório do GitHub.
2.  Na raiz do projeto, inicie o Supabase localmente: `supabase start`. Isso iniciará os contêineres Docker e fornecerá uma connection string local.
3.  Use essa connection string no arquivo `.env` da pasta `backend`.
4.  Abra o projeto no Cursor IDE e comece a desenvolver o frontend e o backend simultaneamente.

## 2\. Estratégia de Ambientes

(Esta seção permanece a mesma, pois a estratégia de 3 ambientes é uma prática recomendada padrão.)

| Ambiente | Propósito | Infraestrutura | URL Exemplo | Banco de Dados |
| :--- | :--- | :--- | :--- | :--- |
| **Local** | Desenvolvimento diário | Máquina do dev + **Supabase CLI** | `http://localhost:4321` (Astro)\<br\>`http://localhost:3000` (Payload) | **Local** via Supabase CLI |
| **Staging** | Teste de integração, QA | **Render** + **Supabase** | `toolbox-staging.onrender.com` | Instância **Staging** do Supabase |
| **Produção** | Ambiente final, público | **Render** + **Supabase** | `toolbox.motyro.com.br` | Instância **Produção** do Supabase |

## 3\. Estratégia de Branches (Gitflow)

(Esta seção permanece a mesma, pois o fluxo de deploy baseado em branches é o núcleo da nossa automação.)

  * `feature/*` -\> Desenvolvimento **Local**.
  * `develop` -\> Aciona deploy automático para **Staging**.
  * `main` -\> Aciona deploy automático para **Produção**.

-----

## 4\. Configuração da Infraestrutura (Render & Supabase) - Comandos Oficiais

### 4.1. Supabase (Banco de Dados)

(As instruções permanecem as mesmas.)

1.  Crie dois projetos separados: `motyro-toolbox-staging` e `motyro-toolbox-prod`.
2.  Para cada um, vá em `Project Settings > Database` e copie a **Connection String** (URI).
3.  Ative a extensão `pgvector` em ambos.

### 4.2. Render (Hospedale) - Configuração Detalhada

Criaremos 4 serviços a partir do nosso monorepo no GitHub.

#### A. Serviços de **Staging** (Branch: `develop`)

1.  **Backend Staging (Payload):**

      * **Tipo:** Web Service
      * **Root Directory:** `backend`
      * **Build Command:** `npm install && npm run build`
      * **Start Command:** `node build/server.js` (Este é o comando mais direto após o build do Payload)
      * **Health Check Path:** `/api/_health` (Payload oferece este endpoint por padrão)
      * **Variáveis de Ambiente:**
          * `DATABASE_URI`: Connection string do Supabase **Staging**.
          * `PAYLOAD_SECRET`: Gere uma chave segura com `openssl rand -base64 32`.
          * `SERVER_URL`: A URL do serviço que o Render fornecerá (ex: `https://motyro-payload-staging.onrender.com`).
          * `OPENAI_API_KEY`, `RUNWAYML_API_KEY`, etc.

2.  **Frontend Staging (Astro):**

      * **Tipo:** Static Site
      * **Root Directory:** `frontend`
      * **Build Command:** `npm install && npm run build` (Render auto-detecta isso para Astro)
      * **Publish Directory:** `dist` (Padrão do Astro, Render também auto-detecta)
      * **Variáveis de Ambiente:**
          * `PUBLIC_PAYLOAD_API_URL`: A URL da API do **Backend Staging** (ex: `https://motyro-payload-staging.onrender.com/api`).

#### B. Serviços de **Produção** (Branch: `main`)

Repita a configuração acima, alterando:

  * **Branch:** `main` para ambos os serviços.
  * **Variáveis de Ambiente:** Use a `DATABASE_URI` do Supabase **Produção** e as URLs de produção correspondentes para `SERVER_URL` e `PUBLIC_PAYLOAD_API_URL`.
  * **Custom Domain:** Adicione seu domínio final (`toolbox.motyro.com.br`) ao serviço de Frontend (Static Site) e siga as instruções de configuração de DNS.

-----

## 5\. O Fluxo de Trabalho de Deploy (CI/CD Otimizado)

1.  **Desenvolvimento Local com Supabase CLI:**

      * O dev cria sua branch: `git checkout -b feature/nova-ferramenta`.
      * Na raiz do projeto, ele inicia o ambiente Supabase local: `supabase start`.
      * Ele desenvolve no **Cursor IDE**, testando contra o backend e o banco de dados que estão rodando 100% em sua máquina, garantindo total isolamento.
      * Ao terminar, ele para o ambiente local: `supabase stop`.

2.  **Revisão de Código:**

      * O dev abre um **Pull Request (PR)** da sua branch para a `develop`. O Cursor IDE pode auxiliar na escrita de uma boa descrição para o PR.

3.  **Deploy para Staging:**

      * Após o merge em `develop`, o **Render automaticamente inicia o build e o deploy** dos serviços de staging.
      * A equipe valida as mudanças em `toolbox-staging.onrender.com`.

4.  **Deploy para Produção:**

      * Após a validação, um PR é aberto de `develop` para `main`.
      * O merge em `main` **inicia o deploy automático para Produção**. A nova funcionalidade está no ar.

-----

## 6\. Alterações no Backend vs. Frontend e Migrations

  * **Fluxo de Alterações:** A estratégia de deploy sequencial para mudanças com dependência (backend primeiro, depois frontend) continua sendo a prática recomendada.

  * **Migrations de Banco de Dados com Supabase CLI:**
    O Supabase CLI melhora o gerenciamento de schema.

    1.  **Desenvolvimento:** Ao alterar uma Collection no Payload (código), o servidor local do Payload tentará sincronizar com o banco de dados local do Supabase.
    2.  **Capturando a Mudança:** Para criar uma migração formal, podemos usar o Supabase CLI para comparar o estado do nosso banco de dados local com o estado anterior: `supabase db diff -f nome-da-migration`. Isso gera um arquivo SQL.
    3.  **Aplicando Migrations:** O Payload também tem seu próprio sistema de migrations. A melhor abordagem aqui é deixar o **Payload gerenciar o schema da aplicação**. O Supabase CLI será usado principalmente para **rodar o ambiente local** e, se necessário, para tarefas de banco de dados mais avançadas que fujam do escopo do Payload. Para o nosso caso, configurar o comando de deploy no Render para incluir a migração do Payload é a abordagem mais direta:
          * **Build Command (Payload):** `npm install && npm run build && npm run payload migrate`