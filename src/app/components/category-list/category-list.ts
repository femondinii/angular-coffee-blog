import { Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ArticleService } from '../../services/article.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-category-list',
  styleUrl: './category-list.scss',
  templateUrl: './category-list.html',
})
export class CategoryList {
  readonly query = input('');
  protected readonly categories = inject(ArticleService).getCategories();
}
