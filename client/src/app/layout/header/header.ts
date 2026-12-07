import { Component } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-header',
  imports: [MatBadge, MatIcon, MatButton],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {}
