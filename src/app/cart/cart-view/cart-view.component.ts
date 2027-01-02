import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { Product } from '../../models/product';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart-view',
  imports: [CurrencyPipe, MatButtonModule, MatCardModule, MatDividerModule, MatListModule],
  templateUrl: './cart-view.component.html',
  styleUrl: './cart-view.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartViewComponent implements OnInit {
  private readonly cartService = inject(CartService);

  readonly cartItems = signal<Product[]>([]);
  readonly totalPrice = computed(() =>
    this.cartItems().reduce((total, item) => total + item.price, 0)
  );

  ngOnInit(): void {
    this.cartService.getCart().subscribe((data) => this.cartItems.set(data));
  }

  clearCart(): void {
    this.cartService.clearCart().subscribe(() => this.cartItems.set([]));
  }

  checkout(): void {
    this.cartService.checkout(this.cartItems()).subscribe();
  }
}
