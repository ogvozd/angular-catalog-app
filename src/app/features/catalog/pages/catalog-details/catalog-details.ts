import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';

import { CatalogService } from '../../../../core/services/catalog.service';
import { CatalogItem } from '../../../../core/models/catalog-item.model';

type Vm = {
  loading: boolean;
  error: string | null;
  item: CatalogItem | null;
};

@Component({
  selector: 'app-catalog-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './catalog-details.html',
  styleUrls: ['./catalog-details.css']
})
export class CatalogDetails {
  vm$: Observable<Vm>;

  constructor(
    private route: ActivatedRoute,
    private catalogService: CatalogService
  ) {
    this.vm$ = this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) => {
        if (!id || Number.isNaN(id)) {
          return of({ loading: false, error: null, item: null } as Vm);
        }

        return this.catalogService.getItemById(id).pipe(
          map((item) => ({ loading: false, error: null, item } as Vm)),
          startWith({ loading: true, error: null, item: null } as Vm),
          catchError(() => of({ loading: false, error: 'Не удалось загрузить данные', item: null } as Vm))
        );
      })
    );
  }
}
