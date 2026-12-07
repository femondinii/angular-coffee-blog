import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

@Component({
  imports: [Footer, Header, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    // Ao trocar de página, leva o foco ao conteúdo, como faria um site comum.
    // Não vale para a primeira página nem para mudanças só na busca (?q=).
    let previousPath: string | undefined;
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (!(event instanceof NavigationEnd)) return;
        const path = event.urlAfterRedirects.split('?')[0];
        if (previousPath && path !== previousPath) this.focusContent({ preventScroll: true });
        previousPath = path;
      });
  }

  protected focusContent(options?: FocusOptions): void {
    this.main().nativeElement.focus(options);
  }
}
