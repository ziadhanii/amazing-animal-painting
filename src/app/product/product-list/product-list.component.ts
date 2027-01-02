import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CartService } from '../../cart/cart.service';
import { Product } from '../../models/product';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  imports: [
    CurrencyPipe,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly snackBar = inject(MatSnackBar);

  readonly products = signal<Product[]>([]);
  readonly searchTerm = signal('');
  readonly sortOrder = signal('');

  readonly visibleProducts = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const order = this.sortOrder();
    const filtered = this.products().filter((product) =>
      product.name.toLowerCase().includes(term)
    );

    if (order === 'priceLowHigh') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (order === 'priceHighLow') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  });

  ngOnInit(): void {
    this.productService
      .getProducts()
      .subscribe((products) => this.products.set(products));
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product).subscribe(() => {
      this.snackBar.open('Product added to cart!', 'Close', {
        duration: 2000,
        verticalPosition: 'top',
        horizontalPosition: 'right',
      });
    });
  }

  applyFilter(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  sortProducts(sortValue: string): void {
    this.sortOrder.set(sortValue);
  }
}
