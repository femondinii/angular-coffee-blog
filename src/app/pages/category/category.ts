import { Component, computed, inject, input } from '@angular/core';
import { ArticleService } from '../../core/services/article.service';
import { ArticleListing } from '../../shared/components/article-listing/article-listing';
import { NotFound } from '../not-found/not-found';

@Component({
  imports: [ArticleListing, NotFound],
  selector: 'app-category',
  templateUrl: './category.html',
})
export class Category {
  private readonly articleService = inject(ArticleService);

  readonly slug = input.required<string>();
  readonly q = input<string>();

  protected readonly category = computed(() => this.articleService.getCategoryBySlug(this.slug()));
  protected readonly articles = computed(() => this.articleService.getByCategory(this.slug()));
}
