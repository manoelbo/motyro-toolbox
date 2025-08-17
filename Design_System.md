# Documento do Design System: Motyro Toolbox

**Data:** 16 de agosto de 2025
**Princípios:** Consistência, Clareza, Acessibilidade e Eficiência.

## 1. Fundamentos (Tokens de Design)

Antes dos componentes, definimos os blocos de construção elementares da nossa identidade visual. Estes valores serão configurados no `tailwind.config.ts`.

* **Cores:** A paleta de cores deve refletir a identidade da Motyro.
    * `primary`: A cor principal para ações e links (ex: azul Motyro).
    * `secondary`: Para ações secundárias e elementos de suporte (ex: cinza escuro).
    * `neutral`: Uma escala de cinzas para fundos, bordas e textos (`neutral-100` a `neutral-900`).
    * `accent`: Para alertas, notificações ou destaques especiais.
    * `success`, `warning`, `error`: Cores semânticas para feedback ao usuário.

* **Tipografia:**
    * **Fonte para Títulos (Headings):** Uma fonte serifada ou sans-serif com personalidade (ex: 'Montserrat').
    * **Fonte para Corpo de Texto (Body):** Uma fonte sans-serif de alta legibilidade (ex: 'Inter').
    * **Escala de Tamanhos:** Uma escala tipográfica consistente (ex: `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, etc.) para manter a hierarquia visual.

* **Espaçamento:** Usaremos uma escala de espaçamento baseada em `rem` (a padrão do Tailwind) para garantir que `padding`, `margin` e `gaps` sejam consistentes e escaláveis com o tamanho da fonte do usuário.

## 2. Componentes (Atoms)

Os menores blocos de construção da nossa UI.

| Código | Componente | Variações e Estados |
| :--- | :--- | :--- |
| **C-01** | **Botão (Button)** | **Variações:** `primary`, `secondary`, `outline`, `link`. **Estados:** `default`, `hover`, `focus-visible`, `disabled`. |
| **C-02** | **Tag/Pill** | **Variações:** `default` (para tags), `subtle` (para tempo/grupo). Cores podem ser aplicadas para categorias. |
| **C-03** | **Ícone (Icon)** | Ícones básicos do sistema (ex: filtro, busca, fechar, setas). Usaremos uma biblioteca como `Tabler Icons`. |
| **C-04** | **Campo de Texto (Input)** | Usado para a busca. **Estados:** `default`, `focus`, `disabled`, `com-erro`. |
| **C-05** | **Logo** | O logo da Motyro como um componente SVG reutilizável. |
| **C-06** | **Elementos de Texto** | Componentes para `Título (H1-H4)`, `Parágrafo` e `Lista`, com estilos pré-definidos pela tipografia. |

## 3. Grupos de Componentes (Molecules)

Combinações de componentes que formam unidades funcionais.

| Código | Grupo de Componente | Componentes Utilizados |
| :--- | :--- | :--- |
| **GC-01**| **Card de Ferramenta**| Imagem de Destaque, `Título (C-06)`, `Parágrafo (C-06)`, `Tags (C-02)` para tempo, categoria, etc. |
| **GC-02**| **Campo de Busca** | `Campo de Texto (C-04)`, `Botão (C-01)` ou `Ícone (C-03)`. |
| **GC-03**| **Controle de Filtro**| Rótulo (Texto), e um `select` dropdown ou grupo de `checkboxes`. |
| **GC-04**| **Bloco de Instrução** | `Título (C-06)` (ex: "Passo 1"), `Parágrafo (C-06)`. |

## 4. Sessões (Organisms)

Seções maiores e reutilizáveis da interface, compostas por grupos de componentes.

| Código | Sessão | Componentes e Grupos Utilizados |
| :--- | :--- | :--- |
| **S-01** | **Cabeçalho (Header)** | `Logo (C-05)`, Links de Navegação (que podem usar o `Botão (C-01)` na variação `link`). |
| **S-02** | **Rodapé (Footer)** | `Logo (C-05)`, listas de links, ícones de redes sociais. |
| **S-03** | **Grid de Ferramentas** | Um contêiner que organiza múltiplos `Cards de Ferramenta (GC-01)` em um grid responsivo. |
| **S-04** | **Barra de Filtros** | Agrupa múltiplos `Controles de Filtro (GC-03)` em uma barra horizontal ou vertical. |
| **S-05** | **Interface de Busca IA** | `Título (C-06)`, `Parágrafo (C-06)` explicativo, `Campo de Busca (GC-02)`. |
| **S-06** | **Conteúdo da Ferramenta**| Agrupa o título principal da ferramenta, a descrição e uma lista de `Blocos de Instrução (GC-04)`. |

## 5. Páginas (Templates)

A composição final das sessões para formar as telas do nosso site.

| Código | Página | Sessões Utilizadas |
| :--- | :--- | :--- |
| **P-01** | **Homepage** | `Cabeçalho (S-01)`, `Interface de Busca IA (S-05)`, `Barra de Filtros (S-04)`, `Grid de Ferramentas (S-03)`, `Rodapé (S-02)`. |
| **P-02** | **Página de Detalhe** | `Cabeçalho (S-01)`, `Conteúdo da Ferramenta (S-06)`, `Rodapé (S-02)`. |

---

## 6. Diretrizes de Acessibilidade (A11y) e Experiência do Usuário (UX)

Estes são requisitos não-negociáveis e devem ser considerados em cada componente desenvolvido.

### 6.1. Acessibilidade (A11y)

* **HTML Semântico:** Utilizar as tags HTML corretas para a estrutura (`<main>`, `<nav>`, `<aside>`, `<header>`, `<footer>`, `<button>`). Isso é fundamental para leitores de tela.
* **Contraste de Cores:** Todas as combinações de cor de texto e fundo devem passar, no mínimo, pelo critério AA da WCAG. Ferramentas como o "Stark" ou "WebAIM Contrast Checker" devem ser usadas.
* **Navegação por Teclado:** Todos os elementos interativos (links, botões, inputs, filtros) devem ser completamente acessíveis e operáveis usando apenas o teclado.
* **Foco Visível:** Elementos em foco devem ter um indicador claro e visível (`:focus-visible`), não apenas o padrão do navegador.
* **Textos Alternativos (`alt`):** Toda imagem que transmite informação deve ter um `alt text` descritivo. Imagens puramente decorativas devem ter `alt=""`.
* **ARIA Roles:** Utilizar atributos ARIA (Accessible Rich Internet Applications) quando necessário para dar contexto a componentes dinâmicos, como a atualização dos resultados do grid após aplicar um filtro.

### 6.2. Experiência do Usuário (UX)

* **Performance Primeiro:** O site deve ser extremamente rápido. O uso de Astro já nos dá uma grande vantagem. Todas as imagens devem ser otimizadas (compressão e formatos modernos como `.webp`).
* **Responsividade Total:** O design deve ser fluido e funcional em todos os tamanhos de tela, de um celular pequeno a um monitor wide-screen.
* **Feedback Imediato:** O usuário deve sempre saber o que está acontecendo.
    * **Estados:** `Hover`, `focus` e `active` devem ser claros em todos os elementos interativos.
    * **Carregamento:** Ao filtrar ou buscar, um indicador de carregamento (spinner ou skeleton) deve ser exibido para indicar que o sistema está processando.
* **Consistência Visual:** O princípio fundamental deste Design System. Um botão deve ser sempre um botão. Um card deve seguir sempre a mesma estrutura. Isso reduz a carga cognitiva do usuário.
* **Clareza e Simplicidade:** A interface deve ser limpa, com uma hierarquia visual clara. Devemos evitar sobrecarregar o usuário com informações, guiando-o de forma intuitiva até a ferramenta que ele procura.