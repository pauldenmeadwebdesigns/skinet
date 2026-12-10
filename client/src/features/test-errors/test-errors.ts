import { Component, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { httpResource, HttpResourceRequest } from '@angular/common/http';
import { MatButton } from '@angular/material/button';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-test-errors',
  imports: [MatButton, JsonPipe],
  templateUrl: './test-errors.html',
  styleUrl: './test-errors.scss',
})
export class TestErrors {
  private baseUrl = environment.baseUrl;

  request = signal<HttpResourceRequest | undefined>(undefined);
  errorResource = httpResource(() => this.request());

  getError(url: string, method?: string, body?: unknown) {
    this.request.set({ url: `${this.baseUrl}/${url}`, body, method });
  }
}
