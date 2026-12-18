import { inject } from '@angular/core';
import { RedirectCommand, Router, type CanActivateFn } from '@angular/router';
import { CartService } from '../services/cart.service';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, firstValueFrom } from 'rxjs';
import { SnackbarService } from '../services/snackbar.service';

export const emptyCartGuard: CanActivateFn = async (route, state) => {
  const cartSvc = inject(CartService);
  const router = inject(Router);
  const snackbarSvc = inject(SnackbarService);

  const isLoading$ = toObservable(cartSvc.cartResource.isLoading);


  await firstValueFrom(isLoading$.pipe(filter(loading => !loading)));

  const cart = cartSvc.cartResource.value();
  if (!cart || cart.items.length === 0) {
    snackbarSvc.error('Your cart is empty');
    return new RedirectCommand(router.parseUrl('/cart'));
  }

  return true;

};
