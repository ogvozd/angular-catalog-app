import { Routes } from '@angular/router';
import { CatalogList } from './features/catalog/pages/catalog-list/catalog-list';
import { CatalogDetails } from './features/catalog/pages/catalog-details/catalog-details';


export const routes: Routes = [
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },
  { path: 'catalog', component: CatalogList },
  { path: 'catalog/:id', component: CatalogDetails },
  { path: '**', redirectTo: 'catalog' }
];
