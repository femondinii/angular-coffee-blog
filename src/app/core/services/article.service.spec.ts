import { TestBed } from '@angular/core/testing';
import { ArticleService } from './article.service';

describe('ArticleService', () => {
  let service: ArticleService;

  beforeEach(() => (service = TestBed.inject(ArticleService)));

  it('retorna os 8 artigos, do mais recente ao mais antigo', () => {
    const dates = service.getAll().map((a) => a.publishedAt);
    expect(dates).toHaveLength(8);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(service.getRecent(3).map((a) => a.publishedAt)).toEqual(dates.slice(0, 3));
  });

  it('tem slugs únicos e categorias cadastradas', () => {
    const articles = service.getAll();
    const names = service.getCategories().map((c) => c.name);
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
    expect(articles.every((a) => names.includes(a.category))).toBe(true);
  });

  it('retorna os destaques', () => {
    expect(service.getFeatured().map((a) => a.slug)).toEqual(['historia-do-cafe']);
  });

  it('busca por slug', () => {
    expect(service.getBySlug('historia-do-cafe')?.id).toBe(1);
    expect(service.getBySlug('nao-existe')).toBeUndefined();
  });

  it('filtra por slug de categoria', () => {
    const result = service.getByCategory('metodos-de-preparo');
    expect(result.map((a) => a.id).sort()).toEqual([3, 4]);
    expect(service.getByCategory('nao-existe')).toEqual([]);
  });

  it('pesquisa no título ignorando maiúsculas e acentos', () => {
    expect(service.searchByTitle('  ARABICA ').map((a) => a.id)).toEqual([2]);
    expect(service.searchByTitle('')).toHaveLength(8);
    expect(service.searchByTitle('chá verde')).toEqual([]);
  });

  it('sugere relacionados priorizando a categoria, sem repetir o artigo', () => {
    const article = service.getBySlug('cafe-na-prensa-francesa')!;
    const related = service.getRelated(article);
    expect(related.map((a) => a.slug)).toEqual(['guia-do-metodo-v60', 'como-escolher-a-moagem']);
    expect(related).not.toContain(article);
  });
});
