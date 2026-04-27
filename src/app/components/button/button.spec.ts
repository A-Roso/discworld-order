import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from './button';

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;
  let nativeButton: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Button] }).compileComponents();

    fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Click me');
    component = fixture.componentInstance;
    fixture.detectChanges();
    nativeButton = fixture.nativeElement.querySelector('button');
  });

  describe('label input', () => {
    it('renders the provided label text', () => {
      expect(nativeButton.textContent?.trim()).toBe('Click me');
    });

    it('updates the rendered text when label changes', () => {
      fixture.componentRef.setInput('label', 'Updated');
      fixture.detectChanges();
      expect(nativeButton.textContent?.trim()).toBe('Updated');
    });

    it('renders an empty string label without error', () => {
      fixture.componentRef.setInput('label', '');
      fixture.detectChanges();
      expect(nativeButton.textContent?.trim()).toBe('');
    });

    it('renders labels with special characters', () => {
      fixture.componentRef.setInput('label', 'Guards! Guards!');
      fixture.detectChanges();
      expect(nativeButton.textContent?.trim()).toBe('Guards! Guards!');
    });
  });

  describe('type input', () => {
    it('defaults to type "button" when no type is provided', () => {
      expect(nativeButton.type).toBe('button');
    });

    it('sets the button type to "submit"', () => {
      fixture.componentRef.setInput('type', 'submit');
      fixture.detectChanges();
      expect(nativeButton.type).toBe('submit');
    });

    it('sets the button type to "reset"', () => {
      fixture.componentRef.setInput('type', 'reset');
      fixture.detectChanges();
      expect(nativeButton.type).toBe('reset');
    });

    it('updates the type when the input changes', () => {
      fixture.componentRef.setInput('type', 'submit');
      fixture.detectChanges();
      fixture.componentRef.setInput('type', 'button');
      fixture.detectChanges();
      expect(nativeButton.type).toBe('button');
    });
  });

  describe('pressed input', () => {
    it('omits aria-pressed when pressed is not provided', () => {
      expect(nativeButton.hasAttribute('aria-pressed')).toBe(false);
    });

    it('sets aria-pressed="true" when pressed is true', () => {
      fixture.componentRef.setInput('pressed', true);
      fixture.detectChanges();
      expect(nativeButton.getAttribute('aria-pressed')).toBe('true');
    });

    it('sets aria-pressed="false" when pressed is false', () => {
      fixture.componentRef.setInput('pressed', false);
      fixture.detectChanges();
      expect(nativeButton.getAttribute('aria-pressed')).toBe('false');
    });
  });

  describe('clicked output', () => {
    it('emits once when the button is clicked', () => {
      const spy = vi.fn();
      component.clicked.subscribe(spy);
      nativeButton.click();
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('emits on every subsequent click', () => {
      const spy = vi.fn();
      component.clicked.subscribe(spy);
      nativeButton.click();
      nativeButton.click();
      nativeButton.click();
      expect(spy).toHaveBeenCalledTimes(3);
    });
  });

  describe('handleClick', () => {
    it('appends a ripple element to the button on click', () => {
      nativeButton.click();
      expect(nativeButton.querySelector('.ripple')).toBeTruthy();
    });

    it('sizes the ripple to the button\'s largest dimension', () => {
      nativeButton.click();
      const ripple = nativeButton.querySelector('.ripple') as HTMLElement;
      const rect = nativeButton.getBoundingClientRect();
      const expectedSize = `${Math.max(rect.width, rect.height)}px`;
      expect(ripple.style.width).toBe(expectedSize);
      expect(ripple.style.height).toBe(expectedSize);
    });

    it('removes the ripple after animationend fires', () => {
      nativeButton.click();
      const ripple = nativeButton.querySelector('.ripple') as HTMLElement;
      ripple.dispatchEvent(new Event('animationend'));
      expect(nativeButton.querySelector('.ripple')).toBeNull();
    });

    it('accumulates multiple ripples without removing earlier ones', () => {
      nativeButton.click();
      nativeButton.click();
      expect(nativeButton.querySelectorAll('.ripple').length).toBe(2);
    });

    it('removes only the ripple whose animation ended, leaving others intact', () => {
      nativeButton.click();
      nativeButton.click();
      const ripples = nativeButton.querySelectorAll('.ripple');
      (ripples[0] as HTMLElement).dispatchEvent(new Event('animationend'));
      expect(nativeButton.querySelectorAll('.ripple').length).toBe(1);
    });
  });
});
