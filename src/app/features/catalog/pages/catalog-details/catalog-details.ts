import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, catchError, map, of, switchMap } from 'rxjs';
import { CatalogService } from '../../../../core/services/catalog.service';
import { CatalogItem } from '../../../../core/models/catalog-item.model';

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
  // ВАЖНО: тут | null, потому что мы ниже можем вернуть null при ошибке/невалидном id
  vm$!: Observable<CatalogItem | null>;

  constructor(
    private route: ActivatedRoute,
    private catalogService: CatalogService
  ) {
    this.vm$ = this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) => {
        // если id не число или <= 0 — сразу not found
        if (!Number.isFinite(id) || id <= 0) return of(null);

        return this.catalogService.getItemById(id).pipe(
          catchError(() => of(null))
        );
      })
    );
  }
}
