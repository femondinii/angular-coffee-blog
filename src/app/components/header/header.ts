import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LucideMenu, LucideX } from '@lucide/angular';
import { filter, map } from 'rxjs';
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

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** A listagem e as categorias já têm campo de busca próprio. */
  protected readonly showSearch = computed(
    () => !this.url().startsWith('/artigos') && !this.url().startsWith('/categoria/'),
  );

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
