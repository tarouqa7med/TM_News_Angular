import { Component, computed, effect, inject } from '@angular/core';
import { ApiService } from '../../services/api/api.service';
import { NewsCardsComponent } from '../news-cards/news-cards.component';
import { toSignal } from '@angular/core/rxjs-interop';
import { PaginationComponent } from '../pagination/pagination.component';

@Component({
  imports: [NewsCardsComponent, PaginationComponent],
  selector: 'app-news-list',
  styleUrl: './news-list.component.scss',
  templateUrl: './news-list.component.html',
})
export class NewsListComponent {
        news = inject(ApiService);
        newsArr = computed<any>(() => this.news.postsArr.value());
        total = computed<number>(() => this.news.postsArr.value().length);

}
