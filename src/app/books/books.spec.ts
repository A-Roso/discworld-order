import { ComponentFixture, TestBed } from '@angular/core/testing';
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

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Books] }).compileComponents();
    fixture = TestBed.createComponent(Books);
    component = fixture.componentInstance;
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
});
