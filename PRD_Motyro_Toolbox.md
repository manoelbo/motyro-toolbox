
# PRD: Motyro Toolbox

**Produto:** Plataforma Digital de Ferramentas de Facilitação da Motyro
**Data:** 16 de agosto de 2025
**Autor:** Gemini (com base na visão do projeto)

## 1. Propósito e Visão Geral

### 1.1. Visão do Produto
A Motyro Toolbox será a plataforma digital de referência para as metodologias e ferramentas de facilitação da Motyro. Ela servirá como um recurso valioso e de fácil acesso para nossa equipe interna, nossos clientes e a comunidade de profissionais de desenvolvimento humano e organizacional, consolidando a Motyro como uma autoridade no setor.

### 1.2. O Problema
Atualmente, o conhecimento sobre as ferramentas e atividades da Motyro está descentralizado, existindo em documentos internos, apresentações e na experiência individual dos facilitadores. Isso dificulta o compartilhamento consistente com clientes, o treinamento de novos membros da equipe e o aproveitamento desse valioso ativo intelectual como ferramenta de marketing e educação.

### 1.3. A Solução
Criaremos um site público, rápido e otimizado para SEO, que funcionará como uma "caixa de ferramentas" (Toolbox). A plataforma terá um painel administrativo (CMS) robusto e intuitivo, que permitirá à equipe da Motyro catalogar, gerenciar e enriquecer o conteúdo das ferramentas, com o auxílio de inteligência artificial para otimizar a criação de conteúdo.

### 1.4. Público-Alvo
* **Administradores (Equipe Motyro):** Facilitadores que precisam adicionar, editar e organizar o conteúdo das ferramentas.
* **Usuários Finais (Visitantes):** Clientes da Motyro, líderes de equipe, profissionais de RH e qualquer pessoa buscando atividades para workshops, reuniões e teambuilding.

---

## 2. Escopo do Projeto

### 2.1. O que será incluído (In-Scope)
* Website público com listagem de ferramentas e páginas de detalhe.
* Painel administrativo para gerenciamento completo (CRUD) de ferramentas, categorias e tags.
* Sistema de filtros na página principal (homepage).
* Integração com IA para assistir os administradores na criação de texto e imagens.
* Funcionalidade de busca semântica (baseada em IA) para os usuários finais.
* Design responsivo (desktop e mobile).

### 2.2. O que NÃO será incluído (Out-of-Scope para o lançamento inicial)
* Área de login ou contas de usuário para o público geral.
* Sistema de comentários ou avaliações nas ferramentas.
* Funcionalidades de e-commerce ou venda de conteúdo.
* Criação de "jornadas" ou "sessões" pelo usuário (previsto para o futuro).
* Tradução para outros idiomas (previsto para o futuro).

---

## 3. Versões e Features (Roadmap de Lançamento)

O projeto será desenvolvido em fases incrementais, permitindo a entrega de valor contínua.

### Fase 1: O Catálogo Fundamental (MVP)
* **Nome da Versão:** `v1.0 - Foundation`
* **Objetivo:** Lançar a plataforma com as funcionalidades essenciais para catalogar e visualizar as ferramentas.

| Código | Feature | Descrição |
| :--- | :--- | :--- |
| `FT-01` | **Admin: Gerenciamento de Ferramentas** | O admin pode criar, editar e apagar ferramentas. Campos incluem: título, descrição, objetivo, quando usar, imagem de destaque e tempo (seleção de opções). |
| `FT-02` | **Frontend: Listagem e Detalhes** | O site exibe todas as ferramentas em formato de cards na homepage. Ao clicar em um card, o usuário é levado para uma página com todos os detalhes da ferramenta. |

### Fase 2: A Descoberta Inteligente
* **Nome da Versão:** `v1.1 - Discovery`
* **Objetivo:** Permitir que os usuários encontrem ferramentas de forma mais rápida e intuitiva.

| Código | Feature | Descrição |
| :--- | :--- | :--- |
| `FT-03` | **Admin: Taxonomia (Categorias e Tags)** | O admin pode criar categorias (ex: "Quebra-gelo", "Energizers") e tags (ex: "Comunicação", "Confiança"), e associá-las às ferramentas. |
| `FT-04` | **Frontend: Filtros Avançados** | A homepage exibe um menu de filtros que permite ao usuário refinar a lista de ferramentas por Categoria, Tag, Tempo e Número de Pessoas. |

### Fase 3: O Assistente de Criação
* **Nome da Versão:** `v1.2 - AI Assistant`
* **Objetivo:** Acelerar drasticamente o processo de criação de conteúdo para a equipe Motyro usando IA.

| Código | Feature | Descrição |
| :--- | :--- | :--- |
| `FT-05` | **Admin AI: Assistente de Geração de Texto** | O admin terá a opção de iniciar a criação de uma ferramenta a partir de um prompt. A IA irá sugerir o preenchimento de todos os campos de texto (título, objetivo, etc.). |
| `FT-06` | **Admin AI: Assistente de Geração de Imagem** | Na tela de edição da ferramenta, um botão permitirá gerar uma imagem de destaque via IA (usando a API da RunwayML) com base no conteúdo da ferramenta. |

### Fase 4: O Concierge de Ferramentas
* **Nome da Versão:** `v1.3 - AI Concierge`
* **Objetivo:** Transformar a busca de ferramentas em uma experiência conversacional e personalizada para o usuário.

| Código | Feature | Descrição |
| :--- | :--- | :--- |
| `FT-07` | **Frontend AI: Busca Semântica via Chat** | Na homepage, o usuário terá uma caixa de chat para descrever seu desafio (ex: "preciso de uma atividade para aumentar a confiança da equipe"). A IA responderá com uma sugestão de texto e destacará as ferramentas mais relevantes. |

---

## 4. User Stories (Histórias de Usuário)

### 4.1. Perspectiva do Administrador (Facilitador Motyro)

* **Como um facilitador da Motyro,** eu quero poder adicionar uma nova ferramenta com todos os seus detalhes (título, descrição, instruções, imagem), **para que** nosso conhecimento seja centralizado e compartilhado. `[FT-01]`
* **Como um facilitador da Motyro,** eu quero poder criar categorias e tags e associá-las às ferramentas, **para que** o conteúdo seja bem organizado e fácil de encontrar. `[FT-03]`
* **Como um facilitador da Motyro,** eu quero ter a opção de usar IA para gerar um rascunho completo de uma nova ferramenta a partir de uma ideia simples, **para que** eu possa economizar tempo na criação de conteúdo. `[FT-05]`
* **Como um facilitador da Motyro,** eu quero poder gerar uma imagem única para uma ferramenta diretamente do painel administrativo, **para que** eu não precise procurar ou criar imagens externamente. `[FT-06]`

### 4.2. Perspectiva do Usuário Final (Visitante)

* **Como um líder de equipe,** eu quero ver todas as ferramentas disponíveis em um só lugar, **para que** eu possa ter uma visão geral das opções. `[FT-02]`
* **Como um profissional de RH,** eu quero clicar em uma ferramenta e ver todas as suas instruções detalhadas, **para que** eu possa entender como aplicá-la com meu time. `[FT-02]`
* **Como um visitante,** eu quero poder filtrar as ferramentas por categoria (ex: "quebra-gelo") e tempo de duração, **para que** eu possa encontrar rapidamente uma atividade que se encaixe na minha necessidade imediata. `[FT-04]`
* **Como um líder de equipe com um desafio específico,** eu quero poder descrever meu problema (ex: "minha equipe não está se comunicando bem") e receber uma recomendação de quais ferramentas usar, **para que** eu possa obter uma solução direcionada sem ter que navegar por todas as opções. `[FT-07]`