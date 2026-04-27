import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'dw-book-display',
  imports: [],
  templateUrl: './book-display.html',
  styleUrl: './book-display.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookDisplay {
  book = input.required<Book>();

}
