import { Component, inject, input } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { ArticleListing } from '../../components/article-listing/article-listing';

@Component({
  imports: [ArticleListing],
  selector: 'app-articles',
  templateUrl: './articles.html',
})
export class Articles {
  readonly q = input<string>();
  protected readonly articles = inject(ArticleService).getAll();
}
