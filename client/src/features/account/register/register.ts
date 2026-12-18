import { Component, inject, signal } from '@angular/core';
import { AccountService } from '../../../core/services/account.service';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { Router } from '@angular/router';
import { RegisterData } from '../../../core/models/user.model';
import { email, form, required } from '@angular/forms/signals';
import { MatCard } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { TextField } from '../../../shared/text-field/text-field';

@Component({
  selector: 'app-register',
  imports: [MatCard, MatButton, TextField],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private accountSvc = inject(AccountService);
  private snackbar = inject(SnackbarService);
  private router = inject(Router);
  private registerModel = signal<RegisterData>({
    email: '',
    firstName: '',
    lastName: '',
    password: ''
  });

  protected loading = signal(false);

  protected registerForm = form(this.registerModel, path => {
    required(path.firstName, { message: 'First name is required' }),
      required(path.lastName, { message: 'Last name is required' }),
      required(path.email, { message: 'Email is required' }),
      required(path.password, { message: 'Password is required' }),
      email(path.email, { message: 'Email is invalid' });
  });

  protected validationErrors = signal<string[]>([]);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.loading.set(true);
    this.accountSvc.register(this.registerModel()).subscribe({
      next: () => {
        this.snackbar.success('Registration successful - you can now login');
        void this.router.navigateByUrl('/account/login');
      },
      error: (error) => {
        this.loading.set(false);
        if (Array.isArray(error)) {
          this.validationErrors.set(error);
        }
      }
    });
  }
}
