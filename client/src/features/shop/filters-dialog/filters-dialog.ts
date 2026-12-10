import { Component, inject, viewChild } from '@angular/core';
import { ShopService } from '../../../core/services/shop.service';
import { MatDivider } from '@angular/material/divider';
import { MatSelectionList, MatListOption } from '@angular/material/list';
import { MatButton } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-filters-dialog',
  imports: [MatDivider, MatSelectionList, MatListOption, MatButton],
  templateUrl: './filters-dialog.html',
  styleUrl: './filters-dialog.scss',
})
export class FiltersDialog {
  protected shopSvc = inject(ShopService);
  private dialogRef = inject(MatDialogRef<FiltersDialog>);

  private brandList = viewChild.required<MatSelectionList>('brandList');
  private typeList = viewChild.required<MatSelectionList>('typeList');

  applyFilters() {
    const selectedBrands = this.brandList().selectedOptions.selected.map(x => x.value);
    const selectedTypes = this.typeList().selectedOptions.selected.map(x => x.value);

    this.dialogRef.close({ selectedBrands, selectedTypes });
  }
}
