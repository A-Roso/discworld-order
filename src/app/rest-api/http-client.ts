import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, debounceTime, Observable, of, retry } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DWHttpClient {
  readonly httpClient = inject(HttpClient);
  baseUrl = 'http://localhost:3000/';
  numberRetries = 2;
  debounceTimeMs = 200;

  get<T>(path: string): Observable<T | null> {
    return this.httpClient.get<T>(`${this.baseUrl}${path}`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
      }
    }).pipe(
      retry(this.numberRetries),
      catchError((error) => {
        console.error('HTTP request error:', error);
        return of(null);
      }),
    );
  }

  post<T>(path: string): Observable<T | null> {
    return this.httpClient
      .post<T>(`${this.baseUrl}${path}`, {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
      .pipe(
        retry(this.numberRetries,),
        catchError((error) => {
          console.error('HTTP request error:', error);
          return of(null);
        }),
      );
  }

  put<T>(path: string): Observable<T | null> {
    return this.httpClient
      .put<T>(`${this.baseUrl}${path}`, {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
      .pipe(
        debounceTime(this.debounceTimeMs),
        retry(this.numberRetries,),
        catchError((error) => {
          console.error('HTTP request error:', error);
          return of(null);
        }),
      );
  }
}
