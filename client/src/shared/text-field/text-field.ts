import { Component, input } from '@angular/core';
import { Field, FormField } from '@angular/forms/signals';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-text-field',
  imports: [MatFormField, MatLabel, MatInput, FormField, MatError],
  templateUrl: './text-field.html',
  styleUrl: './text-field.scss',
})
export class TextField<T extends string | number | boolean | null> {
  field = input.required<Field<T>>();
  label = input.required<string>();
  type = input('text');
  placeholder = input('');
}
