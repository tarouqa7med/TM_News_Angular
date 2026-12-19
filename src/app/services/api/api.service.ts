import { httpResource } from '@angular/common/http';
import { Service, signal } from '@angular/core';

@Service()
export class ApiService {

        searchInput = signal("");
        category = signal("business");
        currentPage = signal<number>(1);
        pageSize = signal<number>(100);
        readonly itemsPerPage = 10;

        postsArr = httpResource<any>(
                () => ({
                        url: "https://newsapi.org/v2/top-headlines?",
                        params: {
                                q: this.searchInput(),
                                category: this.category(),
                                apiKey: "64968464080040f2801f4d0d24836f6f",
                                // apiKey: "949a57d32a5a4921919bfbca115627af",
                                pageSize: this.pageSize(),
                                page: 1
                        }
                }),
                {
                        defaultValue: [],
                        parse: (data: any) => (data.articles)
                }
        );

        page(page: number, liii: HTMLLIElement) {
                if (liii.classList.contains("disabled")) {
                        return;
                }
                this.currentPage.set(page);
        }
        pageLi(page: number) {
                this.currentPage.set(page);
        }

        searchFilter(category: string, search: string) {
                this.category.set(category);
                this.searchInput.set(search);
                this.currentPage.set(1);
        }
}
