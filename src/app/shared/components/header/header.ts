import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LucideMenu, LucideX } from '@lucide/angular';
import { filter, map } from 'rxjs';
import { ArticleService } from '../../../core/services/article.service';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  imports: [LucideMenu, LucideX, RouterLink, RouterLinkActive, SearchBar],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
  host: { '(keydown.escape)': 'dismissMenu()' },
})
export class Header {
  private readonly router = inject(Router);
  protected readonly menuOpen = signal(false);
  protected readonly query = signal('');
  private readonly articleService = inject(ArticleService);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** A listagem e as categorias já têm campo de busca próprio. */
  protected readonly showSearch = computed(() => {
    const [, section, slug] = this.url().split(/[?#]/)[0].split('/');
    if (section === 'artigos') return false;
    return !(section === 'categoria' && this.articleService.getCategoryBySlug(slug));
  });

  private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');

  /** Fecha pelo teclado e devolve o foco ao botão, para ele não se perder. */
  protected dismissMenu(): void {
    if (!this.menuOpen()) return;
    this.closeMenu();
    this.toggle().nativeElement.focus();
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected search(term: string): void {
    this.closeMenu();
    this.query.set('');
    this.router.navigate(['/artigos'], { queryParams: { q: term || null } });
  }
}
