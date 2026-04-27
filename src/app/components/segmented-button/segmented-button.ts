import { ChangeDetectionStrategy, Component, OnInit, input, model } from '@angular/core';
import { Button } from '../button/button';

@Component({
  selector: 'dw-segmented-button',
  imports: [Button],
  templateUrl: './segmented-button.html',
  styleUrl: './segmented-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SegmentedButton<T extends { id: string; label: string }> implements OnInit {
  items = input.required<T[]>();
  currentValue = model<T>();

  ngOnInit() {
    if (this.currentValue() === undefined) {
      this.currentValue.set(this.items()[0]);
    }
  }
}
