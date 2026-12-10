import { Component, inject, isDevMode } from '@angular/core';
import { Router } from '@angular/router';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-server-error',
  imports: [JsonPipe],
  templateUrl: './server-error.html',
  styleUrl: './server-error.scss',
})
export class ServerError {
  protected readonly isDevMode = isDevMode
  private router = inject(Router);
  error = this.router.currentNavigation()?.extras?.state?.['error']
}
