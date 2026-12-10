import { Component, inject, signal } from '@angular/core';
import { ShopService } from '../../core/services/shop.service';
import { MatCard } from '@angular/material/card';
import { ProductItem } from './product-item/product-item';
import { MatDialog } from '@angular/material/dialog';
import { FiltersDialog } from './filters-dialog/filters-dialog';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenuTrigger, MatMenu } from '@angular/material/menu';
import { MatListOption, MatSelectionList, MatSelectionListChange } from '@angular/material/list';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-shop',
  imports: [
    ProductItem,
    MatButton,
    MatIcon,
    MatMenuTrigger,
    MatMenu,
    MatSelectionList,
    MatListOption,
    MatPaginator,
    FormField,
    MatIconButton
  ],
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
})
export class Shop {
  protected shopSvc = inject(ShopService);
  private dialogSvc = inject(MatDialog);

  protected sortOpts = [
    { name: 'Alphabetical', value: 'name' },
    { name: 'Price: Low-High', value: 'priceAsc' },
    { name: 'Price: High-Low', value: 'priceDesc' },
  ];

  protected pageSizeOptions = [5, 10, 15, 20];

  private searchModel = signal({
    searchTerm: ''
  });

  protected searchForm = form(this.searchModel);

  onReset() {
    this.shopSvc.shopParams.set({
      brands: [],
      types: [],
      sort: 'name',
      pageNumber: 1,
      pageSize: 10,
      search: ''
    })

    this.searchForm.searchTerm().value.set('');
  }

  onSearchChange(event: Event) {
    event.preventDefault();
    this.shopSvc.shopParams.update(current => ({
      ...current,
      search: this.searchForm.searchTerm().value()
    }));
  }

  onSortChange(event: MatSelectionListChange) {
    const selectedOption = event.options[0];
    if (selectedOption) {
      this.shopSvc.shopParams.update(current => ({
        ...current,
        pageNumber: 1,
        sort: selectedOption.value
      }));
    }
  }

  onPaginationEvent(event: PageEvent) {
    this.shopSvc.shopParams.update(current => ({
      ...current,
      pageNumber: event.pageIndex + 1,
      pageSize: event.pageSize
    }));
  }

  openFiltersDialog() {
    const dialogRef = this.dialogSvc.open(FiltersDialog, {
      width: '500px',
      height: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const { selectedBrands, selectedTypes } = result;
        this.shopSvc.shopParams.update(current => ({
          ...current,
          pageNumber: 1,
          brands: selectedBrands,
          types: selectedTypes
        }));
      }
    });
  }
}
