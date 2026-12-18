import { Component, inject, signal } from '@angular/core';
import { AccountService } from '../../../core/services/account.service';
import { Router } from '@angular/router';
import { LoginData } from '../../../core/models/user.model';
import { form, FormField } from '@angular/forms/signals';
import { MatCard } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatAnchor, MatButton } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [MatCard, MatFormField, MatLabel, MatInput, FormField, MatAnchor, MatButton],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private accountSvc = inject(AccountService);
  private router = inject(Router);
  protected loading = signal(false);

  private redirectUrl = this.router.currentNavigation()?.extras.state?.['attemptedUrl'] ?? '/shop';

  protected loginModel = signal<LoginData>({
    email: '',
    password: ''
  });

  protected loginForm = form(this.loginModel);

  onSubmit(event: Event) {
    event.preventDefault();
    this.loading.set(true);

    this.accountSvc.login(this.loginModel()).subscribe({
      next: () => {
        this.accountSvc.userResource.reload();
        this.router.navigateByUrl(this.redirectUrl);
      },
      error: () => this.loading.set(false)
    });
  }
}
