import { ChangeDetectionStrategy, Component, input, linkedSignal } from '@angular/core';
import { DISCWORLD_BOOKS } from '../data/constants';
import { BookDisplay } from '../components/book-display/book-display';

@Component({
  selector: 'dw-books',
  imports: [BookDisplay],
  templateUrl: './books.html',
  styleUrl: './books.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Books {
  currentOrder = input.required<ReadingOrder>();
  books = DISCWORLD_BOOKS;
  groupedBooks = linkedSignal<Map<string, Book[]>>(() =>
    this.createNewGroupedBooks(this.currentOrder()),
  );

  private createNewGroupedBooks(readingOrder: ReadingOrder): Map<string, Book[]> {
    const groups = new Map<string, Book[]>();
    if (!readingOrder.keywords) {
      groups.set('All books chronologically', this.books);
    } else {
      readingOrder.keywords.forEach((orderKw) =>
        groups.set(
          orderKw.label,
          this.books.filter((book) => book.keywords.some((bookKw) => bookKw.keyword === orderKw.keyword)),
        ),
      );
    }
    return groups;
  }
}
