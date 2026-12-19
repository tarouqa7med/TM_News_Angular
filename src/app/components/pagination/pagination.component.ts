import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { isActive } from '@angular/router';
import { ApiService } from '../../services/api/api.service';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.component.scss',
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {

        news = inject(ApiService);
        pag = signal([]);
        total = input.required<number>();

        Li = computed<any[]>(() => {
                let r = <any>[];
                let s = Math.ceil(this.total() / this.news.itemsPerPage);

                for (let index = 1; index <= s; index++) {
                        r.push({
                                page: index,
                                isActivee: (this.news.currentPage() == index)
                        })
                }
                return r;
        });
}
