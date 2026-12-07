# It's Coffee Time

Um espaço para explorar o universo do café, conhecer sua história, descobrir métodos de preparo e
aprender a apreciar cada xícara.

Blog feito em Angular 22, somente frontend: componentes standalone, Signals e SCSS, com os artigos em
arquivos TypeScript. A especificação está em [spec.md](spec.md).

## Como rodar

Requer Node `^22.22.3`, `^24.15.0` ou `>=26`.

```bash
npm install
npm start      # http://localhost:4200
npm test
npm run build  # saída em dist/angular-coffee-blog/browser
```

## Rotas

| Rota | Página |
|---|---|
| `/` | Home |
| `/artigos` | Todos os artigos (`?q=` pesquisa pelo título) |
| `/artigo/:slug` | Leitura do artigo |
| `/categoria/:slug` | Artigos de uma categoria |
| `/creditos` | Créditos das fotos |
| qualquer outra | Página não encontrada |

## Estrutura

```text
src/app/
├── models.ts   interfaces Article e Category
├── data/       artigos, categorias e créditos das fotos
├── services/   ArticleService (consultas) e SeoService (título e descrição)
├── components/ componentes reutilizáveis
└── pages/      uma pasta por página
src/styles/     tokens de design e estilos globais
public/assets/  imagens
```

## Como adicionar um artigo

1. Coloque a imagem em `public/assets/images/`.
2. Inclua um item em `src/app/data/articles.data.ts`, com `slug` único e `category` apontando para
   uma das categorias de `categories.data.ts` (ex.: `CATEGORY.curiosidades`). `content` é HTML
   simples.
3. O destaque da Home é o artigo mais recente com `featured: true`.
4. Registre o autor e a licença da foto em `src/app/data/credits.data.ts` (aparece em `/creditos`).

Alguns testes conferem a quantidade de artigos e precisam ser atualizados junto.

## Publicação

- O servidor deve devolver `index.html` para qualquer rota (fallback de SPA).
- Sem renderização no servidor, os metadados só existem após o JavaScript rodar, e o 404 não retorna
  status HTTP 404.

## Créditos

As fotos têm licenças próprias, listadas em [`src/app/data/credits.data.ts`](src/app/data/credits.data.ts)
e na página `/creditos`.
