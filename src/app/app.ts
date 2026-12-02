import { Component, signal } from '@angular/core';
import { MenuBar } from './components/menu-bar/menu-bar';


@Component({
  imports: [MenuBar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-coffee-blog');
}
