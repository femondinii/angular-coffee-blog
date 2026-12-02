# Especificação Técnica — It's Coffee Time

## 1. Visão geral do projeto

**Nome:** It's Coffee Time  
**Tipo:** Blog / Portal de conteúdo  
**Tecnologia principal:** Angular  
**Escopo:** Frontend only (sem backend e sem banco de dados)

### Objetivo

Desenvolver um blog dedicado exclusivamente ao universo do café, compartilhando conteúdos informativos e educativos sobre sua história, curiosidades, variedades de grãos, métodos de preparo, receitas e dicas.

O projeto deve seguir a estrutura tradicional de um blog, com uma interface simples, moderna, intuitiva e visualmente agradável.

O objetivo é construir uma aplicação enxuta, mas bem estruturada, utilizando boas práticas do Angular, componentização, reutilização de código e separação de responsabilidades.

### Público-alvo

- Pessoas que gostam de café.
- Iniciantes que desejam aprender mais sobre a bebida.
- Entusiastas que procuram conhecer novos métodos e técnicas de preparo.
- Pessoas interessadas na cultura e história do café.

### Identidade do projeto

**Nome exibido:** It's Coffee Time

**Descrição:** Um espaço para explorar o universo do café, conhecer sua história, descobrir métodos de preparo e aprender a apreciar cada xícara.

---

## 2. Identidade visual

A identidade visual deve transmitir uma sensação acolhedora, remetendo a cafeterias modernas, cafés especiais e revistas editoriais.

### 2.1 Paleta de cores

Utilizar uma paleta baseada em tons terrosos:

| Cor | Código | Aplicação |
|---|---|---|
| Marrom escuro | `#3B261C` | Títulos e elementos principais |
| Café | `#76513B` | Elementos de destaque |
| Caramelo | `#C49A6C` | Detalhes e botões |
| Creme | `#E9DDC9` | Elementos secundários |
| Fundo | `#FAF8F3` | Background principal |

### 2.2 Tipografia

Sugestão de combinação:

- **Títulos:** Playfair Display.
- **Textos:** Inter.
- **Elementos auxiliares:** Inter, utilizando diferentes pesos.

### 2.3 Diretrizes visuais

- Layout minimalista e editorial.
- Bastante espaço em branco.
- Cards com imagens em destaque.
- Bordas discretas e cantos levemente arredondados.
- Animações sutis em botões e cards.
- Navegação intuitiva.
- Design responsivo.
- Tema claro como padrão.
- Fotografias relacionadas ao universo do café.

Evitar uma interface excessivamente carregada ou com aparência de dashboard administrativo.

A experiência deve se assemelhar a um blog ou revista digital especializada em café.

---

## 3. Escopo funcional

O blog deverá possuir as seguintes funcionalidades:

| Funcionalidade | Descrição |
|---|---|
| Página inicial | Exibição de artigos em destaque e recentes |
| Listagem de artigos | Exibição de todos os conteúdos publicados |
| Categorias | Organização dos artigos por assunto |
| Detalhes do artigo | Página individual com conteúdo completo |
| Busca | Pesquisa de artigos pelo título |
| Navegação | Menu para acessar as principais seções |
| Responsividade | Adaptação para desktop, tablet e celular |

### 3.1 Categorias de conteúdo

O conteúdo será dividido inicialmente nas seguintes categorias:

**Curiosidades sobre café**
- História do café.
- Origem e expansão pelo mundo.
- Cultura cafeeira.
- Fatos interessantes.
- Informações sobre produção.

**Métodos de preparo**
- V60.
- Prensa francesa.
- Aeropress.
- Chemex.
- Espresso.
- Cafeteira italiana.
- Outros métodos de extração.

**Tipos de café**
- Arábica.
- Robusta.
- Variedades de grãos.
- Tipos de torra.
- Moagem.
- Características sensoriais.

**Receitas e dicas**
- Bebidas com café.
- Cappuccino.
- Café gelado.
- Combinações e receitas.
- Dicas de armazenamento.
- Técnicas de preparo para o dia a dia.

As categorias devem ser representadas por dados, evitando criar uma página independente e duplicada para cada categoria.

---

## 4. Estrutura das páginas

A aplicação deverá possuir quatro páginas principais, além de uma página para rotas inexistentes.

### 4.1 Home — Página inicial

A página inicial será a principal porta de entrada do blog.

Elementos:

- Header com logotipo It's Coffee Time.
- Menu de navegação.
- Campo de busca.
- Banner principal com artigo em destaque.
- Seção de artigos recentes.
- Seção de categorias.
- Cards com imagem, título, categoria, resumo e data.
- Footer com informações sobre o blog.

O artigo em destaque deverá ser identificado pelo campo `featured` do modelo de dados.

### 4.2 Artigos — Listagem

Página responsável por apresentar todos os artigos disponíveis.

Elementos:

- Título da página.
- Campo de pesquisa.
- Filtro por categoria.
- Listagem de artigos em formato de cards.
- Paginação simples ou botão "Carregar mais", caso necessário.

A pesquisa e os filtros devem funcionar utilizando os dados locais da aplicação.

### 4.3 Categorias

A navegação por categorias deverá utilizar a mesma estrutura visual da listagem de artigos, alterando apenas o filtro aplicado.

Exemplo de URL:

`/categoria/metodos-de-preparo`

Ao acessar uma categoria, serão apresentados somente os artigos relacionados a ela.

### 4.4 Detalhes do artigo

Página individual de cada publicação.

Elementos:

- Categoria do artigo.
- Título.
- Subtítulo ou descrição.
- Imagem principal.
- Autor e data de publicação.
- Tempo estimado de leitura.
- Conteúdo completo.
- Imagens complementares, quando necessário.
- Link para voltar aos artigos.
- Sugestões de artigos relacionados.

O acesso aos artigos deverá ser realizado através de um slug amigável.

Exemplo:

`/artigo/historia-do-cafe`

### 4.5 Página 404

Criar uma página simples para apresentar quando o usuário acessar uma rota inexistente ou um artigo não encontrado.

Deve possuir um botão para retornar à página inicial.

---

## 5. Arquitetura técnica

O projeto será desenvolvido exclusivamente com Angular, sem backend e sem banco de dados.

Os dados dos artigos serão inicialmente mantidos em arquivos TypeScript, simulando uma pequena base de dados local.

### 5.1 Stack tecnológica

| Tecnologia | Utilização |
|---|---|
| Angular | Framework principal |
| TypeScript | Linguagem de programação |
| Angular Router | Navegação entre páginas |
| HTML | Estrutura dos componentes |
| CSS / SCSS | Estilização |
| Angular Signals | Gerenciamento simples de estado local |
| RxJS | Recursos reativos quando necessários |
| Lucide Angular | Ícones da interface |

### 5.2 Diretrizes de desenvolvimento

- Utilizar Standalone Components.
- Utilizar Angular Router para as rotas.
- Utilizar interfaces TypeScript para tipagem dos dados.
- Separar componentes, páginas, modelos e serviços.
- Priorizar componentes reutilizáveis.
- Utilizar Signals para estados simples, como busca e filtros.
- Não utilizar NgRx ou outras bibliotecas complexas de gerenciamento de estado.
- Não utilizar bibliotecas de UI completas.
- Manter o controle visual através de CSS/SCSS.
- Evitar abstrações desnecessárias para o tamanho do projeto.

---

## 6. Estrutura de pastas

Sugestão de organização:

```text
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   └── article.model.ts
│   │   ├── data/
│   │   │   └── articles.data.ts
│   │   └── services/
│   │       └── article.service.ts
│   │
│   ├── shared/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   ├── footer/
│   │   │   ├── article-card/
│   │   │   ├── featured-article/
│   │   │   ├── category-list/
│   │   │   ├── search-bar/
│   │   │   ├── article-grid/
│   │   │   └── empty-state/
│   │   └── pipes/
│   │
│   ├── pages/
│   │   ├── home/
│   │   ├── articles/
│   │   ├── article-detail/
│   │   ├── category/
│   │   └── not-found/
│   │
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── app.config.ts
│
├── assets/
│   └── images/
│
├── styles/
│   ├── _variables.scss
│   └── _global.scss
│
├── index.html
└── styles.scss
```

A estrutura é uma referência inicial e poderá ser adaptada à versão do Angular e à organização padrão gerada pelo Angular CLI.

Não criar módulos tradicionais caso a aplicação utilize Standalone Components.

---

## 7. Modelo de dados

O artigo será a principal entidade do projeto.

### 7.1 Interface Article

```typescript
export interface Article {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  tags: string[];
}
```

### 7.2 Exemplo de artigo

```typescript
{
  id: 1,
  slug: 'historia-do-cafe',
  title: 'A história do café',
  subtitle: 'Como uma pequena fruta conquistou o mundo',
  content: 'Conteúdo completo do artigo...',
  excerpt: 'Conheça a história de uma das bebidas mais consumidas do mundo.',
  imageUrl: 'assets/images/historia-cafe.jpg',
  category: 'Curiosidades',
  author: "It's Coffee Time",
  publishedAt: '2026-12-02',
  readingTime: 5,
  featured: true,
  tags: ['história', 'origem', 'café']
}
```

O campo `slug` será utilizado para identificar os artigos nas URLs, tornando a navegação mais amigável.

Os campos `readingTime` e `featured` serão utilizados para apresentação e organização dos conteúdos.

---

## 8. Serviço de artigos

Criar um `ArticleService` responsável por centralizar o acesso aos artigos.

Inicialmente, os dados serão importados do arquivo estático:

`src/app/core/data/articles.data.ts`

Responsabilidades do serviço:

- Retornar todos os artigos.
- Retornar artigos em destaque.
- Retornar os artigos mais recentes.
- Buscar artigo pelo slug.
- Filtrar artigos por categoria.
- Pesquisar artigos por título.
- Retornar artigos relacionados.

Não será necessário realizar requisições HTTP.

O serviço deve manter a lógica de acesso aos dados separada dos componentes de apresentação.

Essa decisão permitirá futuramente substituir a origem dos dados por uma API ou CMS sem precisar reestruturar todas as páginas.

---

## 9. Rotas da aplicação

Configurar as seguintes rotas utilizando Angular Router:

| Rota | Página | Descrição |
|---|---|---|
| `/` | Home | Página inicial |
| `/artigos` | Articles | Todos os artigos |
| `/artigo/:slug` | Article Detail | Leitura do artigo |
| `/categoria/:slug` | Category | Artigos de uma categoria |
| `**` | Not Found | Página não encontrada |

Exemplos:

- `/`
- `/artigos`
- `/artigo/historia-do-cafe`
- `/categoria/metodos-de-preparo`

---

## 10. Componentes reutilizáveis

Para evitar duplicação de código, alguns elementos devem ser desenvolvidos como componentes independentes.

| Componente | Responsabilidade |
|---|---|
| HeaderComponent | Cabeçalho e menu |
| FooterComponent | Rodapé |
| ArticleCardComponent | Card de artigo |
| FeaturedArticleComponent | Destaque principal |
| CategoryListComponent | Navegação por categorias |
| SearchBarComponent | Pesquisa de conteúdo |
| ArticleGridComponent | Grade de artigos |
| EmptyStateComponent | Estado sem resultados |

As páginas devem organizar esses componentes e controlar a apresentação dos dados.

Evitar criar componentes para elementos excessivamente simples quando isso não trouxer benefícios reais de reutilização ou organização.

---

## 11. Requisitos funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF01 | Exibir artigos em destaque na Home | Alta |
| RF02 | Exibir artigos recentes | Alta |
| RF03 | Listar todos os artigos | Alta |
| RF04 | Permitir visualizar um artigo completo | Alta |
| RF05 | Permitir navegar por categorias | Alta |
| RF06 | Permitir pesquisar artigos pelo título | Média |
| RF07 | Exibir artigos relacionados | Média |
| RF08 | Exibir página 404 para rotas inválidas | Média |
| RF09 | Permitir navegação responsiva | Alta |

---

## 12. Requisitos não funcionais

- **RNF01:** A aplicação deve ser responsiva.
- **RNF02:** O código deve seguir boas práticas do Angular.
- **RNF03:** Os componentes devem ser reutilizáveis sempre que fizer sentido.
- **RNF04:** A aplicação deve apresentar boa performance de carregamento.
- **RNF05:** Os elementos devem possuir semântica HTML adequada.
- **RNF06:** As imagens devem possuir textos alternativos (`alt`).
- **RNF07:** As páginas de artigos devem possuir metadados básicos para SEO.
- **RNF08:** A navegação deve ser acessível por teclado.
- **RNF09:** A aplicação não deve depender de backend para funcionar.
- **RNF10:** Os dados devem possuir tipagem adequada através do TypeScript.

---

## 13. Conteúdo inicial do blog

Criar inicialmente 8 artigos para alimentar a aplicação.

| Artigo | Categoria |
|---|---|
| A história do café: da Etiópia ao mundo | Curiosidades |
| Arábica vs. Robusta: quais são as diferenças? | Tipos de café |
| Como preparar café na prensa francesa | Métodos de preparo |
| Guia completo do método V60 | Métodos de preparo |
| O que é café especial? | Curiosidades |
| Como escolher a moagem ideal para seu café | Receitas e dicas |
| Como fazer um bom cappuccino em casa | Receitas e dicas |
| Torra clara, média e escura: entenda as diferenças | Tipos de café |

Os artigos devem conter títulos, descrições, imagens e conteúdos coerentes com suas respectivas categorias.

Evitar utilizar textos genéricos ou repetidos. O objetivo é apresentar um blog que pareça possuir conteúdo editorial real.

---

## 14. Fora do escopo do MVP

Para manter o projeto simples, as seguintes funcionalidades não serão implementadas inicialmente:

- Cadastro e autenticação de usuários.
- Painel administrativo.
- Cadastro e edição de artigos pela interface.
- Banco de dados.
- Backend ou API.
- Comentários dos leitores.
- Sistema de curtidas.
- Integração com redes sociais.
- Newsletter.
- Sistema de gerenciamento de conteúdo (CMS).

Os artigos serão adicionados diretamente nos arquivos de dados do Angular.

---

## 15. Organização do desenvolvimento

Dividir a implementação em etapas para facilitar o desenvolvimento e evitar começar muitas funcionalidades simultaneamente.

### Etapa 1 — Configuração do projeto

- Criar projeto Angular.
- Configurar estrutura de pastas.
- Configurar rotas.
- Definir identidade visual.
- Criar estilos globais.
- Configurar tipografia e paleta de cores.

### Etapa 2 — Componentes compartilhados

- Header.
- Footer.
- Cards de artigos.
- Barra de pesquisa.
- Componentes de categorias.
- Grade de artigos.

### Etapa 3 — Página inicial

- Banner de destaque.
- Artigos recentes.
- Categorias.
- Organização visual da página.

### Etapa 4 — Listagem e filtros

- Listagem completa.
- Pesquisa de artigos.
- Filtro por categoria.
- Estado sem resultados.

### Etapa 5 — Detalhes dos artigos

- Página individual.
- Exibição do conteúdo.
- Tempo de leitura.
- Artigos relacionados.

### Etapa 6 — Finalização

- Responsividade.
- Página 404.
- SEO básico.
- Testes de navegação.
- Revisão visual.

---

## 16. Critérios de aceite

O MVP será considerado concluído quando:

- [ ] A Home apresentar os artigos em destaque e recentes.
- [ ] O usuário conseguir visualizar todos os artigos.
- [ ] O usuário conseguir acessar um artigo individual.
- [ ] A navegação por categorias funcionar corretamente.
- [ ] A pesquisa retornar os artigos correspondentes.
- [ ] Os componentes compartilhados forem reutilizados.
- [ ] Todas as páginas funcionarem em dispositivos móveis.
- [ ] Rotas inexistentes apresentarem uma página 404.
- [ ] Não existirem erros relevantes no console do navegador.
- [ ] O projeto estiver organizado e com tipagem adequada.

---

## 17. Orientações para implementação com Claude Code

Utilize esta especificação como referência principal para o desenvolvimento do projeto.

### Diretrizes importantes

1. Antes de implementar qualquer funcionalidade, analise a estrutura atual do projeto.
2. Respeite a versão do Angular instalada e suas convenções.
3. Não implemente funcionalidades que não estejam previstas nesta especificação sem antes apresentar a necessidade.
4. Priorize simplicidade e legibilidade.
5. Não crie abstrações ou camadas desnecessárias.
6. Mantenha a separação entre apresentação, dados e lógica de negócio.
7. Utilize os recursos nativos do Angular sempre que possível.
8. Garanta que a aplicação funcione corretamente em diferentes tamanhos de tela.
9. Não avance para a próxima etapa sem validar a etapa atual.
10. Ao concluir cada etapa, apresente um resumo das alterações e os arquivos criados ou modificados.

### Estratégia de desenvolvimento

Trabalhe de forma incremental, implementando uma etapa por vez.

Antes de escrever código:

- Analise os requisitos da etapa.
- Identifique os componentes e arquivos necessários.
- Apresente um pequeno plano de implementação.
- Aguarde a aprovação antes de executar alterações estruturais relevantes.

Após a implementação:

- Verifique possíveis erros.
- Execute os testes disponíveis.
- Valide a navegação e o comportamento implementado.
- Informe o que foi concluído e o que ainda está pendente.

**Importante:** Não tente desenvolver toda a aplicação em uma única execução. O foco é construir um projeto organizado, funcional e de qualidade, evoluindo gradualmente.

---

## 18. Resultado esperado

O resultado será um blog leve, com identidade visual própria e estrutura editorial bem definida.

A experiência principal será:

1. O visitante acessa o blog.
2. Encontra conteúdos em destaque.
3. Explora artigos recentes ou escolhe uma categoria.
4. Encontra um assunto de interesse.
5. Acessa o artigo e realiza a leitura.

O projeto deve priorizar:

- Angular e TypeScript bem utilizados.
- Componentização e reutilização.
- Separação de responsabilidades.
- Rotas e navegação.
- Manipulação de listas e filtros.
- Organização e tipagem dos dados.
- Responsividade e experiência do usuário.

**Nome do projeto:** `its-coffee-time`

**Nome exibido:** It's Coffee Time

**Descrição:** Um espaço para explorar o universo do café, conhecer sua história, descobrir métodos de preparo e aprender a apreciar cada xícara.
