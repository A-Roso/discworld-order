import { inject, Injectable } from '@angular/core';
import { DWHttpClient } from './http-client';

@Injectable({
  providedIn: 'root',
})
export class UserApi {
  readonly dwHttpClient = inject(DWHttpClient);

  basePath = 'user/'

  updateUser(id: number, books: number[]) {
    const bookList = books.join(',');
    return this.dwHttpClient.put<User>(`${this.basePath}${id}/${bookList}`)
  }

  findUser(id: number) {
    return this.dwHttpClient.get<User>(`${this.basePath}${id}`)
  }
}
