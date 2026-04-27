import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Books } from './books';
import { DISCWORLD_BOOKS, READING_ORDERS } from '../data/constants';

const WATCH_KW: Keyword = { source: 'emporium', label: 'The Watch', keyword: 'emporium-watch' };
const WITCHES_KW: Keyword = { source: 'emporium', label: 'The Witches', keyword: 'emporium-witches' };
const UNKNOWN_KW: Keyword = { source: 'test', label: 'No Books Here', keyword: 'unknown-keyword' };

const watchOrder: ReadingOrder = { id: 'watch-only', label: 'Watch', keywords: [WATCH_KW] };
const multiOrder: ReadingOrder = { id: 'multi', label: 'Multi', keywords: [WATCH_KW, WITCHES_KW] };
const emptyKeywordOrder: ReadingOrder = { id: 'empty-kw', label: 'Empty', keywords: [UNKNOWN_KW] };
const noKeywordsOrder: ReadingOrder = { id: 'all', label: 'All' };

describe('Books', () => {
  let component: Books;
  let fixture: ComponentFixture<Books>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Books],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(Books);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Absorb any pending requests (e.g. from ngOnInit) not explicitly handled by a test
    httpTesting.match(() => true);
  });

  describe('groupedBooks', () => {
    describe('when the order has no keywords', () => {
      beforeEach(() => {
        fixture.componentRef.setInput('currentOrder', noKeywordsOrder);
        fixture.detectChanges();
      });

      it('produces a single group', () => {
        expect(component.groupedBooks().size).toBe(1);
      });

      it('labels the group "All books chronologically"', () => {
        expect(component.groupedBooks().has('All books chronologically')).toBe(true);
      });

      it('includes every book in the single group', () => {
        expect(component.groupedBooks().get('All books chronologically')?.length)
          .toBe(DISCWORLD_BOOKS.length);
      });
    });

    describe('when the order has keywords', () => {
      it('creates one group per keyword', () => {
        fixture.componentRef.setInput('currentOrder', multiOrder);
        fixture.detectChanges();
        expect(component.groupedBooks().size).toBe(2);
      });

      it('names each group after the keyword label', () => {
        fixture.componentRef.setInput('currentOrder', multiOrder);
        fixture.detectChanges();
        expect(component.groupedBooks().has('The Watch')).toBe(true);
        expect(component.groupedBooks().has('The Witches')).toBe(true);
      });

      it('only includes books whose keyword matches the group keyword', () => {
        fixture.componentRef.setInput('currentOrder', watchOrder);
        fixture.detectChanges();
        const watchBooks = component.groupedBooks().get('The Watch')!;
        expect(watchBooks.every(b => b.keywords.some((k: Keyword) => k.keyword === 'emporium-watch'))).toBe(true);
      });

      it('excludes books that do not match the group keyword', () => {
        fixture.componentRef.setInput('currentOrder', watchOrder);
        fixture.detectChanges();
        const watchBooks = component.groupedBooks().get('The Watch')!;
        const witchBook = DISCWORLD_BOOKS.find(b => b.label === 'Wyrd Sisters')!;
        expect(watchBooks).not.toContain(witchBook);
      });

      it('produces an empty array for a keyword that matches no books', () => {
        fixture.componentRef.setInput('currentOrder', emptyKeywordOrder);
        fixture.detectChanges();
        expect(component.groupedBooks().get('No Books Here')?.length).toBe(0);
      });

      it('correctly identifies watch books from the full data set', () => {
        fixture.componentRef.setInput('currentOrder', watchOrder);
        fixture.detectChanges();
        const expected = DISCWORLD_BOOKS.filter(b => b.keywords.some(k => k.keyword === 'emporium-watch'));
        expect(component.groupedBooks().get('The Watch')).toEqual(expected);
      });
    });

    describe('reactivity', () => {
      it('updates from one group to many when switching to a keyword order', () => {
        fixture.componentRef.setInput('currentOrder', READING_ORDERS[0]);
        fixture.detectChanges();
        expect(component.groupedBooks().size).toBe(1);

        fixture.componentRef.setInput('currentOrder', READING_ORDERS[1]);
        fixture.detectChanges();
        expect(component.groupedBooks().size).toBeGreaterThan(1);
      });

      it('reverts to a single group when switching back to the keyword-less order', () => {
        fixture.componentRef.setInput('currentOrder', READING_ORDERS[1]);
        fixture.detectChanges();
        fixture.componentRef.setInput('currentOrder', READING_ORDERS[0]);
        fixture.detectChanges();
        expect(component.groupedBooks().size).toBe(1);
      });

      it('reflects an immediately applied new order with different keywords', () => {
        fixture.componentRef.setInput('currentOrder', watchOrder);
        fixture.detectChanges();
        const watchCount = component.groupedBooks().get('The Watch')?.length ?? 0;

        fixture.componentRef.setInput('currentOrder', multiOrder);
        fixture.detectChanges();
        expect(component.groupedBooks().size).toBe(2);
        expect(component.groupedBooks().get('The Watch')?.length).toBe(watchCount);
      });
    });
  });

  describe('template rendering', () => {
    it('renders one group-card per non-empty group', () => {
      fixture.componentRef.setInput('currentOrder', READING_ORDERS[0]);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.group-card').length).toBe(1);
    });

    it('does not render a card for an empty group', () => {
      fixture.componentRef.setInput('currentOrder', emptyKeywordOrder);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.group-card').length).toBe(0);
    });

    it('renders the group heading inside each card', () => {
      fixture.componentRef.setInput('currentOrder', noKeywordsOrder);
      fixture.detectChanges();
      const heading = fixture.nativeElement.querySelector('.group-heading');
      expect(heading.textContent?.trim()).toBe('All books chronologically');
    });

    it('renders a dw-book-display for every book in the group', () => {
      fixture.componentRef.setInput('currentOrder', READING_ORDERS[0]);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('dw-book-display').length)
        .toBe(DISCWORLD_BOOKS.length);
    });

    it('hides the Bolt-on group because no books are assigned to it', () => {
      fixture.componentRef.setInput('currentOrder', READING_ORDERS[1]);
      fixture.detectChanges();
      const headings = Array.from(
        fixture.nativeElement.querySelectorAll('.group-heading')
      ) as HTMLElement[];
      expect(headings.find(h => h.textContent?.includes('Bolt-on'))).toBeUndefined();
    });

    it('renders the correct number of cards when switching orders', () => {
      fixture.componentRef.setInput('currentOrder', READING_ORDERS[0]);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.group-card').length).toBe(1);

      fixture.componentRef.setInput('currentOrder', READING_ORDERS[1]);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.group-card').length).toBeGreaterThan(1);
    });
  });

  describe('readBooks', () => {
    describe('ngOnInit', () => {
      it('populates readBooks from the API response', () => {
        const bookIds = [DISCWORLD_BOOKS[0].id, DISCWORLD_BOOKS[1].id];
        fixture.componentRef.setInput('currentOrder', noKeywordsOrder);
        fixture.detectChanges();
        httpTesting
          .expectOne('http://localhost:3000/user/1')
          .flush({ id: 1, books: bookIds });

        expect(component.readBooks().has(bookIds[0])).toBe(true);
        expect(component.readBooks().has(bookIds[1])).toBe(true);
      });

      it('leaves readBooks empty when the API returns null', () => {
        fixture.componentRef.setInput('currentOrder', noKeywordsOrder);
        fixture.detectChanges();
        // Exhaust all retries (default 2) so catchError returns null
        for (let i = 0; i < 3; i++) {
          httpTesting
            .expectOne('http://localhost:3000/user/1')
            .flush('error', { status: 500, statusText: 'Server Error' });
        }
        expect(component.readBooks().size).toBe(0);
      });

      it('marks books as read in groupedBooks based on API response', () => {
        const bookId = DISCWORLD_BOOKS[0].id;
        fixture.componentRef.setInput('currentOrder', noKeywordsOrder);
        fixture.detectChanges();
        httpTesting
          .expectOne('http://localhost:3000/user/1')
          .flush({ id: 1, books: [bookId] });

        const allBooks = component.groupedBooks().get('All books chronologically')!;
        expect(allBooks.find(b => b.id === bookId)?.hasBeenRead).toBe(true);
      });

      it('leaves all books marked as unread when the API returns no books', () => {
        fixture.componentRef.setInput('currentOrder', noKeywordsOrder);
        fixture.detectChanges();
        httpTesting
          .expectOne('http://localhost:3000/user/1')
          .flush({ id: 1, books: [] });

        const allBooks = component.groupedBooks().get('All books chronologically')!;
        expect(allBooks.every(b => !b.hasBeenRead)).toBe(true);
      });
    });

    describe('onHasBeenReadChange()', () => {
      beforeEach(() => {
        fixture.componentRef.setInput('currentOrder', noKeywordsOrder);
        fixture.detectChanges();
        httpTesting
          .expectOne('http://localhost:3000/user/1')
          .flush({ id: 1, books: [] });
      });

      it('adds the book id to readBooks when read is true', fakeAsync(() => {
        const book = DISCWORLD_BOOKS[0];
        component.onHasBeenReadChange(book, true);
        httpTesting
          .expectOne(`http://localhost:3000/user/1/${book.id}`)
          .flush({ id: 1, books: [book.id] });
        tick(200);
        expect(component.readBooks().has(book.id)).toBe(true);
      }));

      it('removes the book id from readBooks when read is false', fakeAsync(() => {
        const book = DISCWORLD_BOOKS[0];
        component.readBooks.set(new Set([book.id]));
        component.onHasBeenReadChange(book, false);
        httpTesting
          .expectOne('http://localhost:3000/user/1/')
          .flush({ id: 1, books: [] });
        tick(200);
        expect(component.readBooks().has(book.id)).toBe(false);
      }));

      it('does not update readBooks when the API returns null', () => {
        const book = DISCWORLD_BOOKS[0];
        component.onHasBeenReadChange(book, true);
        // Exhaust all retries; errors bypass debounce so no tick needed
        for (let i = 0; i < 3; i++) {
          httpTesting
            .expectOne(`http://localhost:3000/user/1/${book.id}`)
            .flush('error', { status: 500, statusText: 'Server Error' });
        }
        expect(component.readBooks().has(book.id)).toBe(false);
      });

      it('includes all currently read books in the PUT URL', fakeAsync(() => {
        const firstBook = DISCWORLD_BOOKS[0];
        const secondBook = DISCWORLD_BOOKS[1];
        component.readBooks.set(new Set([firstBook.id]));
        component.onHasBeenReadChange(secondBook, true);
        const req = httpTesting.expectOne(
          r => r.url.startsWith('http://localhost:3000/user/1/'),
        );
        const sentIds = req.request.url
          .replace('http://localhost:3000/user/1/', '')
          .split(',')
          .map(Number);
        expect(sentIds).toContain(firstBook.id);
        expect(sentIds).toContain(secondBook.id);
        req.flush({ id: 1, books: sentIds });
        tick(200);
      }));
    });
  });
});
