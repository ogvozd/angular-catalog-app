import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, switchMap } from 'rxjs';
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
  vm$!: Observable<CatalogItem>;

  constructor(
    private route: ActivatedRoute,
    private catalogService: CatalogService
  ) {
    this.vm$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return this.catalogService.getItemById(id);
      })
    );
  }
}
