import { httpResource } from '@angular/common/http';
import { Service, signal } from '@angular/core';

@Service()
export class ApiService {

        searchInput = signal("");
        category = signal("business");
        currentPage = signal<number>(1);

        postsArr = httpResource<any>(
                () => ({
                        url: "https://newsapi.org/v2/top-headlines?",
                        params: {
                                q: this.searchInput(),
                                category: this.category(),
                                apiKey: "949a57d32a5a4921919bfbca115627af",
                                pageSize: 30,
                                page: this.currentPage()
                        }
                }),
                {
                        defaultValue: [],
                        parse: (data: any) => (data.articles)
                }
        );

        page(page: number) {
                this.currentPage.set(page);
                console.log(this.postsArr.value());
        }

        searchFilter(category: string, search: string) {
                this.category.set(category);
                this.searchInput.set(search);
                this.currentPage.set(1);
        }
}
