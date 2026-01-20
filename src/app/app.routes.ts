import { Routes } from '@angular/router';
import { CatalogList } from './features/catalog/pages/catalog-list/catalog-list';

export const routes: Routes = [
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },
  { path: 'catalog', component: CatalogList },
  { path: '**', redirectTo: 'catalog' }
];
