import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft } from '@lucide/angular';
import { ArticleService } from '../../core/services/article.service';
import { SeoService } from '../../core/services/seo.service';
import { ArticleGrid } from '../../shared/components/article-grid/article-grid';
import { NotFound } from '../not-found/not-found';

@Component({
  imports: [ArticleGrid, DatePipe, LucideArrowLeft, NotFound, RouterLink],
  selector: 'app-article-detail',
  styleUrl: './article-detail.scss',
  templateUrl: './article-detail.html',
})
export class ArticleDetail {
  private readonly articleService = inject(ArticleService);

  readonly slug = input.required<string>();

  protected readonly article = computed(() => this.articleService.getBySlug(this.slug()));

  protected readonly categorySlug = computed(
    () =>
      this.articleService.getCategories().find((c) => c.name === this.article()?.category)?.slug,
  );

  constructor() {
    const seo = inject(SeoService);
    // Artigo inexistente: quem define os metadados é a página 404.
    effect(() => {
      const article = this.article();
      if (article) {
        seo.set({
          title: article.title,
          description: article.excerpt,
          image: article.imageUrl,
          type: 'article',
        });
      }
    });
  }

  protected readonly related = computed(() => {
    const article = this.article();
    return article ? this.articleService.getRelated(article) : [];
  });
}
