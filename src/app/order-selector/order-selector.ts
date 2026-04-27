import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import { SegmentedButton } from '../components/segmented-button/segmented-button';
import { READING_ORDERS } from '../data/constants';

@Component({
  selector: 'dw-order-selector',
  imports: [SegmentedButton],
  templateUrl: './order-selector.html',
  styleUrl: './order-selector.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSelector {
  readingOrders = READING_ORDERS;
  currentOrder = model(READING_ORDERS[0]);
}
