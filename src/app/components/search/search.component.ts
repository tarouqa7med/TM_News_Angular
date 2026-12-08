import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api/api.service';

@Component({
  imports: [FormsModule],
  selector: 'app-search',
  styleUrl: './search.component.scss',
  templateUrl: './search.component.html',
})
export class SearchComponent {

        articles = inject(ApiService);
        total = computed(() => this.articles.postsArr.value().length);

        fire(e: Event, Category: HTMLSelectElement, Search:HTMLInputElement) {
                e.preventDefault();
                this.articles.searchFilter(Category.value, Search.value);
        }
}
