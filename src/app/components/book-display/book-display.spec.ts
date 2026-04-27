import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookDisplay } from './book-display';

const BASE_BOOK: Book = { id: 1, label: 'The Colour of Magic', keywords: [] };

describe('BookDisplay', () => {
  let fixture: ComponentFixture<BookDisplay>;
  let component: BookDisplay;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [BookDisplay] }).compileComponents();
    fixture = TestBed.createComponent(BookDisplay);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('book', BASE_BOOK);
    fixture.detectChanges();
  });

  describe('title', () => {
    it('renders the book label in the title element', () => {
      expect(fixture.nativeElement.querySelector('.book-title').textContent?.trim())
        .toBe('The Colour of Magic');
    });

    it('updates the title when the book input changes', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, label: 'Mort' });
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.book-title').textContent?.trim()).toBe('Mort');
    });

    it('renders a label containing an apostrophe', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, label: "The Shepherd's Crown" });
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.book-title').textContent?.trim())
        .toBe("The Shepherd's Crown");
    });

    it('renders a label containing exclamation marks', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, label: 'Guards! Guards!' });
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.book-title').textContent?.trim())
        .toBe('Guards! Guards!');
    });

    it('renders an empty string label without error', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, label: '' });
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.book-title').textContent?.trim()).toBe('');
    });
  });

  describe('image', () => {
    it('falls back to default-book.png when imageUrl is absent', () => {
      const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
      expect(img.src).toContain('default-book.png');
    });

    it('uses the provided imageUrl when present', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, imageUrl: 'https://example.com/cover.jpg' });
      fixture.detectChanges();
      const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
      expect(img.src).toBe('https://example.com/cover.jpg');
    });

    it('switches from a custom imageUrl back to the default when imageUrl becomes undefined', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, imageUrl: 'https://example.com/cover.jpg' });
      fixture.detectChanges();
      fixture.componentRef.setInput('book', { ...BASE_BOOK, imageUrl: undefined });
      fixture.detectChanges();
      const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
      expect(img.src).toContain('default-book.png');
    });

    it('uses the book label as the img alt attribute', () => {
      const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
      expect(img.alt).toBe('The Colour of Magic');
    });

    it('updates the alt text when the book label changes', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, label: 'Mort' });
      fixture.detectChanges();
      expect((fixture.nativeElement.querySelector('img') as HTMLImageElement).alt).toBe('Mort');
    });
  });

  describe('book id', () => {
    it('renders in "Book No. {id}" format', () => {
      expect(fixture.nativeElement.querySelector('.book-id').textContent?.trim()).toBe('Book No. 1');
    });

    it('handles id 0 as a boundary value', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, id: 0 });
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.book-id').textContent?.trim()).toBe('Book No. 0');
    });

    it('handles a large id', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, id: 9999 });
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.book-id').textContent?.trim()).toBe('Book No. 9999');
    });

    it('updates when the book id changes', () => {
      fixture.componentRef.setInput('book', { ...BASE_BOOK, id: 41 });
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.book-id').textContent?.trim()).toBe('Book No. 41');
    });
  });

  describe('hasBeenRead', () => {
    it('defaults to false', () => {
      expect(component.hasBeenRead()).toBe(false);
    });

    it('can be set to true via the model input', () => {
      fixture.componentRef.setInput('hasBeenRead', true);
      fixture.detectChanges();
      expect(component.hasBeenRead()).toBe(true);
    });

    it('onClick() toggles hasBeenRead from false to true', () => {
      component.onClick();
      expect(component.hasBeenRead()).toBe(true);
    });

    it('onClick() toggles hasBeenRead from true to false', () => {
      fixture.componentRef.setInput('hasBeenRead', true);
      component.onClick();
      expect(component.hasBeenRead()).toBe(false);
    });

    it('onClick() toggles on each successive call', () => {
      component.onClick();
      expect(component.hasBeenRead()).toBe(true);
      component.onClick();
      expect(component.hasBeenRead()).toBe(false);
      component.onClick();
      expect(component.hasBeenRead()).toBe(true);
    });

    it('renders the read-icon with unread fill color by default', () => {
      const btn: HTMLButtonElement = fixture.nativeElement.querySelector('.read-icon');
      expect(btn.style.fill).toBe('#133040');
    });

    it('renders the read-icon with read fill color when hasBeenRead is true', () => {
      fixture.componentRef.setInput('hasBeenRead', true);
      fixture.detectChanges();
      const btn: HTMLButtonElement = fixture.nativeElement.querySelector('.read-icon');
      expect(btn.style.fill).toBe('#dceef4');
    });

    it('updates the read-icon fill color after onClick()', () => {
      component.onClick();
      fixture.detectChanges();
      const btn: HTMLButtonElement = fixture.nativeElement.querySelector('.read-icon');
      expect(btn.style.fill).toBe('#dceef4');
    });

    it('reverts the read-icon fill color after a second onClick()', () => {
      component.onClick();
      fixture.detectChanges();
      component.onClick();
      fixture.detectChanges();
      const btn: HTMLButtonElement = fixture.nativeElement.querySelector('.read-icon');
      expect(btn.style.fill).toBe('#133040');
    });
  });
});
