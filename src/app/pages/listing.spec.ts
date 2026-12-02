import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';

describe('Listagem e categorias', () => {
  let harness: RouterTestingHarness;

  // A primeira carga das páginas é lenta no ambiente de teste; não conta no limite de cada teste.
  beforeAll(async () => {
    await Promise.all([import('./articles/articles'), import('./category/category')]);
  }, 30_000);

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    harness = await RouterTestingHarness.create();
  });

  const page = () => harness.routeNativeElement!;
  const titles = () => [...page().querySelectorAll('h3')].map((h) => h.textContent!.trim());

  it('lista todos os artigos', async () => {
    await harness.navigateByUrl('/artigos');
    expect(titles()).toHaveLength(8);
  });

  it('pesquisa a partir da URL e mostra o estado vazio', async () => {
    await harness.navigateByUrl('/artigos?q=v60');
    expect(titles()).toEqual(['Guia completo do método V60']);

    await harness.navigateByUrl('/artigos?q=xyz');
    expect(titles()).toEqual([]);
    expect(page().querySelector('app-empty-state')?.textContent).toContain('“xyz”');
  });

  it('atualiza a URL e os resultados ao digitar', async () => {
    await harness.navigateByUrl('/artigos');
    const field = page().querySelector('input')!;
    field.value = 'torra';
    field.dispatchEvent(new Event('input'));
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/artigos?q=torra');
    expect(titles()).toHaveLength(1);
  });

  it('filtra por categoria, combinando com a busca', async () => {
    await harness.navigateByUrl('/categoria/metodos-de-preparo');
    expect(titles()).toHaveLength(2);

    await harness.navigateByUrl('/categoria/metodos-de-preparo?q=prensa');
    expect(titles()).toEqual(['Como preparar café na prensa francesa']);
    const links = [...page().querySelectorAll('app-category-list a')];
    expect(links.every((a) => a.getAttribute('href')!.endsWith('?q=prensa'))).toBe(true);
  });

  it('mostra o 404 para categoria inexistente', async () => {
    await harness.navigateByUrl('/categoria/nao-existe');
    expect(page().querySelector('app-not-found')).not.toBeNull();
  });
});
