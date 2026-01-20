import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CatalogItem } from '../models/catalog-item.model';

type ApiUser = {
  id: number;
  name: string;
  company?: { bs?: string };
};

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getItems(): Observable<CatalogItem[]> {
    return this.http.get<ApiUser[]>(this.apiUrl).pipe(
      map((users) =>
        users.map((u) => ({
          id: u.id,
          name: u.name,
          category: 'Пользователь',
          description: u.company?.bs ?? 'Описание не задано'
        }))
      )
    );
  }

  getItemById(id: number): Observable<CatalogItem> {
    return this.http.get<ApiUser>(`${this.apiUrl}/${id}`).pipe(
      map((u) => ({
        id: u.id,
        name: u.name,
        category: 'Пользователь',
        description: u.company?.bs ?? 'Описание не задано'
      }))
    );
  }
}
