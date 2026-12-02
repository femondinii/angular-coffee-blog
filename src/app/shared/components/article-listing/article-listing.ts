import { Component, computed, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Article } from '../../../core/models/article.model';
import { ArticleService } from '../../../core/services/article.service';
import { SeoService } from '../../../core/services/seo.service';
import { ArticleGrid } from '../article-grid/article-grid';
import { CategoryList } from '../category-list/category-list';
import { SearchBar } from '../search-bar/search-bar';

/** Estrutura comum à listagem geral e às páginas de categoria. */
@Component({
  imports: [ArticleGrid, CategoryList, SearchBar],
  selector: 'app-article-listing',
  styleUrl: './article-listing.scss',
  templateUrl: './article-listing.html',
})
export class ArticleListing {
  private readonly articleService = inject(ArticleService);
  private readonly router = inject(Router);

  readonly heading = input.required<string>();
  readonly description = input('');
  /** Artigos disponíveis antes da busca. */
  readonly articles = input.required<readonly Article[]>();
  /** Termo pesquisado; vem do parâmetro `q` da URL. */
  readonly query = input('');

  protected readonly results = computed(() => {
    const matches = new Set(this.articleService.searchByTitle(this.query()));
    return this.articles().filter((article) => matches.has(article));
  });

  protected readonly emptyMessage = computed(() => {
    const term = this.query().trim();
    return term ? `Nenhum artigo encontrado para “${term}”.` : 'Nenhum artigo encontrado.';
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.set({ title: this.heading(), description: this.description() }));
  }

  protected search(term: string): void {
    this.router.navigate([], {
      queryParams: { q: term || null },
      replaceUrl: true,
      // Sem isso, a página rolaria e o campo perderia o foco a cada letra.
      scroll: 'manual',
      focusReset: 'manual',
    });
  }
}
