import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderSelector } from './order-selector';
import { READING_ORDERS } from '../data/constants';

describe('OrderSelector', () => {
  let component: OrderSelector;
  let fixture: ComponentFixture<OrderSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [OrderSelector] }).compileComponents();
    fixture = TestBed.createComponent(OrderSelector);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('rendering', () => {
    it('renders the descriptive label', () => {
      const label = fixture.nativeElement.querySelector('label') as HTMLElement;
      expect(label.textContent?.trim()).toBe('What order should the books be sorted in?');
    });

    it('renders one button per reading order', () => {
      expect(fixture.nativeElement.querySelectorAll('button').length).toBe(READING_ORDERS.length);
    });

    it('renders the label of each reading order as button text', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      READING_ORDERS.forEach((order, i) => {
        expect(buttons[i].textContent?.trim()).toBe(order.label);
      });
    });
  });

  describe('currentOrder model', () => {
    it('initialises with the first reading order', () => {
      expect(component.currentOrder()).toEqual(READING_ORDERS[0]);
    });

    it('marks the first option as selected initially', () => {
      const dwButtons = fixture.nativeElement.querySelectorAll('dw-button');
      expect(dwButtons[0].classList.contains('selected')).toBe(true);
    });

    it('updates currentOrder when a different option is clicked', () => {
      fixture.nativeElement.querySelectorAll('button')[1].click();
      fixture.detectChanges();
      expect(component.currentOrder()).toEqual(READING_ORDERS[1]);
    });

    it('moves the selected state to the clicked option', () => {
      fixture.nativeElement.querySelectorAll('button')[1].click();
      fixture.detectChanges();
      const dwButtons = fixture.nativeElement.querySelectorAll('dw-button');
      expect(dwButtons[0].classList.contains('selected')).toBe(false);
      expect(dwButtons[1].classList.contains('selected')).toBe(true);
    });

    it('keeps currentOrder unchanged when the active option is clicked again', () => {
      fixture.nativeElement.querySelectorAll('button')[0].click();
      fixture.detectChanges();
      expect(component.currentOrder()).toEqual(READING_ORDERS[0]);
    });
  });
});
