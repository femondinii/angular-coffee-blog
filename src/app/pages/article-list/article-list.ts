import { Component, computed, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ArticleGrid } from '../../components/article-grid/article-grid';
import { CategoryList } from '../../components/category-list/category-list';
import { SearchBar } from '../../components/search-bar/search-bar';
import { ArticleService } from '../../services/article.service';
import { SeoService } from '../../services/seo.service';
import { NotFound } from '../not-found/not-found';

/** Listagem geral (`/artigos`) e de uma categoria (`/categoria/:slug`), com busca por `?q=`. */
@Component({
  imports: [ArticleGrid, CategoryList, NotFound, SearchBar],
  selector: 'app-article-list',
  styleUrl: './article-list.scss',
  templateUrl: './article-list.html',
})
export class ArticleList {
  private readonly articleService = inject(ArticleService);
  private readonly router = inject(Router);

  /** Slug da categoria; ausente em `/artigos`. */
  readonly slug = input<string>();
  /** Termo pesquisado, vindo da URL. */
  readonly q = input<string>();

  protected readonly query = computed(() => this.q() ?? '');

  /** Título e artigos da página; `undefined` se a categoria não existe. */
  protected readonly page = computed(() => {
    const slug = this.slug();
    if (!slug) {
      return {
        title: 'Artigos',
        description: 'Todos os conteúdos publicados no blog.',
        articles: this.articleService.getAll(),
      };
    }
    const category = this.articleService.getCategoryBySlug(slug);
    return (
      category && {
        title: category.name,
        description: category.description,
        articles: this.articleService.getByCategory(slug),
      }
    );
  });

  protected readonly results = computed(() =>
    this.articleService.searchByTitle(this.query(), this.page()?.articles),
  );

  protected readonly emptyMessage = computed(() => {
    const term = this.query().trim();
    return term ? `Nenhum artigo encontrado para “${term}”.` : 'Nenhum artigo encontrado.';
  });

  constructor() {
    const seo = inject(SeoService);
    // Categoria inexistente: quem define os metadados é a página 404.
    effect(() => {
      const page = this.page();
      if (page) seo.set({ title: page.title, description: page.description });
    });
  }

  protected search(term: string): void {
    this.router.navigate([], {
      queryParams: { q: term || null },
      replaceUrl: true,
      // Sem isso, a página rolaria para o topo a cada letra digitada.
      scroll: 'manual',
    });
  }
}
