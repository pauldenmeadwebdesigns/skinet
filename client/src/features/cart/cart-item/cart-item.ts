import { Component, inject, input } from '@angular/core';
import { Item } from '../../../core/models/cart.model';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cart-item',
  imports: [RouterLink, MatButton, MatIcon, MatIconButton, CurrencyPipe],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss',
})
export class CartItem {
  item = input.required<Item>();
  protected cartSvc = inject(CartService);
}
