import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { READING_ORDERS, READING_ORDERS_OF_THE_DISCWORLD } from './data/constants';
import { OrderSelector } from './order-selector/order-selector';
import { Books } from './books/books';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, OrderSelector, Books],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly readingOrdersOfTheDiscworld = READING_ORDERS_OF_THE_DISCWORLD;

  currentOrder: ReadingOrder = READING_ORDERS[0];
}
