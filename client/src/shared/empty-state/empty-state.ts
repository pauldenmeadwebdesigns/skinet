import { Component, inject, input, output } from '@angular/core';
import { BusyService } from '../../core/services/busy.service';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-empty-state',
  imports: [MatIcon, MatButton],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.scss',
})
export class EmptyState {
  protected busySvc = inject(BusyService);

  message = input.required<string>();
  icon = input.required<string>();
  actionText = input.required<string>();

  action = output<void>();

  onAction() {
    this.action.emit();
  }
}
