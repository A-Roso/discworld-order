import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SegmentedButton } from './segmented-button';

type Item = { id: string; label: string };

const ITEMS: Item[] = [
  { id: 'a', label: 'Option A' },
  { id: 'b', label: 'Option B' },
  { id: 'c', label: 'Option C' },
];

describe('SegmentedButton', () => {
  let component: SegmentedButton<Item>;
  let fixture: ComponentFixture<SegmentedButton<Item>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SegmentedButton] }).compileComponents();
    fixture = TestBed.createComponent(SegmentedButton) as ComponentFixture<SegmentedButton<Item>>;
    component = fixture.componentInstance;
  });

  describe('items input', () => {
    it('renders one button per item', () => {
      fixture.componentRef.setInput('items', ITEMS);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('button').length).toBe(ITEMS.length);
    });

    it('renders the label of each item as button text', () => {
      fixture.componentRef.setInput('items', ITEMS);
      fixture.detectChanges();
      const buttons = fixture.nativeElement.querySelectorAll('button');
      ITEMS.forEach((item, i) => expect(buttons[i].textContent?.trim()).toBe(item.label));
    });

    it('renders no buttons for an empty items array', () => {
      fixture.componentRef.setInput('items', []);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('button').length).toBe(0);
    });

    it('renders exactly one button for a single-item array', () => {
      fixture.componentRef.setInput('items', [{ id: 'only', label: 'Only Option' }]);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('button').length).toBe(1);
    });
  });

  describe('ngOnInit', () => {
    it('selects items[0] when currentValue is not provided', () => {
      fixture.componentRef.setInput('items', ITEMS);
      fixture.detectChanges();
      expect(component.currentValue()).toEqual(ITEMS[0]);
    });

    it('does not override currentValue when it is already set', () => {
      fixture.componentRef.setInput('items', ITEMS);
      fixture.componentRef.setInput('currentValue', ITEMS[1]);
      fixture.detectChanges();
      expect(component.currentValue()).toEqual(ITEMS[1]);
    });

    it('leaves currentValue undefined when items is an empty array', () => {
      fixture.componentRef.setInput('items', []);
      fixture.detectChanges();
      expect(component.currentValue()).toBeUndefined();
    });
  });

  describe('currentValue model', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('items', ITEMS);
      fixture.detectChanges();
    });

    it('applies the "selected" class to the current item host element', () => {
      const dwButtons = fixture.nativeElement.querySelectorAll('dw-button');
      expect(dwButtons[0].classList.contains('selected')).toBe(true);
      expect(dwButtons[1].classList.contains('selected')).toBe(false);
      expect(dwButtons[2].classList.contains('selected')).toBe(false);
    });

    it('updates currentValue when a different item is clicked', () => {
      fixture.nativeElement.querySelectorAll('button')[1].click();
      fixture.detectChanges();
      expect(component.currentValue()).toEqual(ITEMS[1]);
    });

    it('moves the "selected" class to the newly clicked item', () => {
      fixture.nativeElement.querySelectorAll('button')[2].click();
      fixture.detectChanges();
      const dwButtons = fixture.nativeElement.querySelectorAll('dw-button');
      expect(dwButtons[0].classList.contains('selected')).toBe(false);
      expect(dwButtons[2].classList.contains('selected')).toBe(true);
    });

    it('keeps currentValue unchanged when the active item is clicked again', () => {
      fixture.nativeElement.querySelectorAll('button')[0].click();
      fixture.detectChanges();
      expect(component.currentValue()).toEqual(ITEMS[0]);
    });

    it('applies no "selected" class when currentValue is not in items', () => {
      fixture.componentRef.setInput('currentValue', { id: 'unknown', label: 'Ghost' });
      fixture.detectChanges();
      const dwButtons = fixture.nativeElement.querySelectorAll('dw-button');
      dwButtons.forEach((el: Element) => expect(el.classList.contains('selected')).toBe(false));
    });

    it('selects the last item correctly', () => {
      const lastIndex = ITEMS.length - 1;
      fixture.nativeElement.querySelectorAll('button')[lastIndex].click();
      fixture.detectChanges();
      expect(component.currentValue()).toEqual(ITEMS[lastIndex]);
    });
  });
});
