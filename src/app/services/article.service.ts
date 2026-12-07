import { Injectable } from '@angular/core';
import { ARTICLES } from '../data/articles.data';
import { CATEGORIES } from '../data/categories.data';
import { Article, Category } from '../models';

/** Minúsculas e sem acentos, para comparar textos digitados pelo leitor. */
const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

@Injectable({ providedIn: 'root' })
export class ArticleService {
  /** Do mais recente para o mais antigo. */
  private readonly articles = [...ARTICLES].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  getAll(): readonly Article[] {
    return this.articles;
  }

  /** O artigo em destaque mais recente. */
  getFeatured(): Article | undefined {
    return this.articles.find((article) => article.featured);
  }

  getBySlug(slug: string): Article | undefined {
    return this.articles.find((article) => article.slug === slug);
  }

  getByCategory(categorySlug: string): Article[] {
    return this.articles.filter((article) => article.category.slug === categorySlug);
  }

  /** Filtra `articles` (todos, por padrão) pelo título. */
  searchByTitle(term: string, articles: readonly Article[] = this.articles): Article[] {
    const query = normalize(term);
    return articles.filter((article) => normalize(article.title).includes(query));
  }

  /** Mesma categoria primeiro; depois, quem tem mais tags em comum. */
  getRelated(article: Article, limit = 3): Article[] {
    const sameCategory = (other: Article) => Number(other.category === article.category);
    const sharedTags = (other: Article) =>
      other.tags.filter((tag) => article.tags.includes(tag)).length;

    return this.articles
      .filter((other) => other !== article && (sameCategory(other) || sharedTags(other)))
      .sort((a, b) => sameCategory(b) - sameCategory(a) || sharedTags(b) - sharedTags(a))
      .slice(0, limit);
  }

  getCategories(): readonly Category[] {
    return CATEGORIES;
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return CATEGORIES.find((category) => category.slug === slug);
  }
}
