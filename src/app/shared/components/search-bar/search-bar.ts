import { Component, model, output } from '@angular/core';
import { LucideSearch } from '@lucide/angular';

@Component({
  imports: [LucideSearch],
  selector: 'app-search-bar',
  styleUrl: './search-bar.scss',
  templateUrl: './search-bar.html',
})
export class SearchBar {
  readonly query = model('');
  readonly searched = output<string>();

  protected submit(event: Event): void {
    event.preventDefault();
    this.searched.emit(this.query().trim());
  }
}
