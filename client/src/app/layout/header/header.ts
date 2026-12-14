import { Component, inject } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BusyService } from '../../../core/services/busy.service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-header',
  imports: [MatBadge, MatIcon, MatButton, RouterLink, RouterLinkActive, MatProgressSpinner],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected cartSvc = inject(CartService);
  protected busySvc = inject(BusyService);
}
