import { Component, inject } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { BusyService } from '../../../core/services/busy.service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { CartService } from '../../../core/services/cart.service';
import { AccountService } from '../../../core/services/account.service';

import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';

@Component({
  selector: 'app-header',
  imports: [
    MatBadge,
    MatIcon,
    MatButton,
    RouterLink,
    RouterLinkActive,
    MatProgressSpinner,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem,
    MatDivider
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected cartSvc = inject(CartService);
  protected busySvc = inject(BusyService);
  protected accountSvc = inject(AccountService);

  private router = inject(Router);

  logout() {
    this.accountSvc.logout().subscribe({
      next: () => {
        this.accountSvc.userResource.set(undefined);
        this.router.navigateByUrl('/');
      }
    })
  }
}
