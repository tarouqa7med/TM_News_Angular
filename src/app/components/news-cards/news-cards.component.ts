import { DatePipe, SlicePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  imports: [SlicePipe, DatePipe],
  selector: 'app-news-cards',
  styleUrl: './news-cards.component.scss',
  templateUrl: './news-cards.component.html',
})
export class NewsCardsComponent {
        post = input.required<any>();
}
