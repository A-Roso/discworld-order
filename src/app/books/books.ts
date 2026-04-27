import {
  ChangeDetectionStrategy,
  Component, effect,
  inject,
  input,
  linkedSignal,
  OnInit,
  signal
} from '@angular/core';
import { DISCWORLD_BOOKS } from '../data/constants';
import { BookDisplay } from '../components/book-display/book-display';
import { UserApi } from '../rest-api/user-api';

type BookWithReadStatus = Book & { hasBeenRead: boolean };

@Component({
  selector: 'dw-books',
  imports: [BookDisplay],
  templateUrl: './books.html',
  styleUrl: './books.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Books implements OnInit {
  readonly userApi = inject(UserApi);

  readBooks = signal<Set<number>>(new Set());

  currentOrder = input.required<ReadingOrder>();
  books = DISCWORLD_BOOKS;
  groupedBooks = linkedSignal<Map<string, BookWithReadStatus[]>>(() => {
    const books = this.createNewGroupedBooks(this.currentOrder());
    books.forEach((books) =>
      books.map((book) => (book.hasBeenRead = this.readBooks().has(book.id)),
    ));
    return books;
  });

  test = effect(() => console.log(JSON.stringify(this.readBooks())))

  ngOnInit() {
    this.userApi.findUser(1).subscribe((user) => {
      if (user) {
        this.readBooks.set(new Set(user.books));
      }
    });
  }

  onHasBeenReadChange(book: Book, read: boolean) {
    const newReadBooks = new Set(this.readBooks());
    read ? newReadBooks.add(book.id) : newReadBooks.delete(book.id);
    this.userApi.updateUser(1, [...newReadBooks]).subscribe(user => {
      if (user !== null) {
        this.readBooks.set(newReadBooks);
      }
    });
  }

  private createNewGroupedBooks(readingOrder: ReadingOrder): Map<string, BookWithReadStatus[]> {
    const groups = new Map<string, BookWithReadStatus[]>();
    if (!readingOrder.keywords) {
      groups.set(
        'All books chronologically',
        this.books.map((book) => ({ ...book, hasBeenRead: false })),
      );
    } else {
      readingOrder.keywords.forEach((orderKw) =>
        groups.set(
          orderKw.label,
          this.books
            .filter((book) => book.keywords.some((bookKw) => bookKw.keyword === orderKw.keyword))
            .map((book) => ({ ...book, hasBeenRead: false })),
        ),
      );
    }
    return groups;
  }
}
