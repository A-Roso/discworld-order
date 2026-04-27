import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { DISCWORLD_BOOKS, READING_ORDERS, READING_ORDERS_OF_THE_DISCWORLD } from './data/constants';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  describe('rendering', () => {
    it('creates the component', () => {
      const fixture = TestBed.createComponent(App);
      expect(fixture.componentInstance).toBeTruthy();
    });

    it('renders the page title in an h1', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      const h1 = fixture.nativeElement.querySelector('h1') as HTMLElement;
      expect(h1.textContent?.trim()).toContain(READING_ORDERS_OF_THE_DISCWORLD);
    });

    it('renders the order selector', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('dw-order-selector')).toBeTruthy();
    });

    it('renders the books component', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('dw-books')).toBeTruthy();
    });
  });

  describe('currentOrder', () => {
    it('initialises to the first reading order', () => {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      expect(fixture.componentInstance.currentOrder).toEqual(READING_ORDERS[0]);
    });

    it('shows all books in a single group on first load (chronological order)', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelectorAll('.group-card').length).toBe(1);
    });

    it('renders all books in the chronological group', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelectorAll('dw-book-display').length)
        .toBe(DISCWORLD_BOOKS.length);
    });

    it('updates currentOrder when the order selector emits a change', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      fixture.nativeElement.querySelectorAll('dw-order-selector button')[1].click();
      fixture.detectChanges();
      expect(fixture.componentInstance.currentOrder).toEqual(READING_ORDERS[1]);
    });

    it('shows multiple group cards after switching to the sub-series order', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      fixture.nativeElement.querySelectorAll('dw-order-selector button')[1].click();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.group-card').length).toBeGreaterThan(1);
    });

    it('reverts to a single group card when switching back to chronological', async () => {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      const buttons = fixture.nativeElement.querySelectorAll('dw-order-selector button');
      buttons[1].click();
      fixture.detectChanges();
      buttons[0].click();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.group-card').length).toBe(1);
    });
  });
});
