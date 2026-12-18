import { Component, inject } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from './cart-item/cart-item';
import { OrderSummary } from '../orders/order-summary/order-summary';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CartItem, OrderSummary, EmptyState],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  protected cartSvc = inject(CartService);
  private router = inject(Router);

  protected onAction() {
    void this.router.navigateByUrl('/shop');
  }

}
