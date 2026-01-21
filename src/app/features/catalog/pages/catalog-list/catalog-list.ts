import { RouterLink } from '@angular/router';

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';

import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { CatalogService } from '../../../../core/services/catalog.service';
import { CatalogItem } from '../../../../core/models/catalog-item.model';

type ViewModel = {
  loading: boolean;
  error: string | null;
  items: CatalogItem[];
};

@Component({
  selector: 'app-catalog-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatTableModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './catalog-list.html',
  styleUrls: ['./catalog-list.css']
})
export class CatalogList {
  displayedColumns: string[] = ['id', 'name', 'category', 'description'];

  searchControl = new FormControl('', { nonNullable: true });

  vm$ = this.searchControl.valueChanges.pipe(
    startWith(this.searchControl.value),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(() =>
      this.catalogService.getItems().pipe(
        map((items) => {
          const q = this.searchControl.value.trim().toLowerCase();
          const filtered = q
            ? items.filter((i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q))
            : items;

          const vm: ViewModel = { loading: false, error: null, items: filtered };
          return vm;
        }),
        startWith({ loading: true, error: null, items: [] } as ViewModel),
        catchError(() => of({ loading: false, error: 'Не удалось загрузить данные', items: [] } as ViewModel))
      )
    )
  );

  constructor(private catalogService: CatalogService) {}
}
