import { Injectable } from '@angular/core';
import { LoginDto } from './user-interfaces';
import { Observable } from 'rxjs';
import { Api } from './api';


@Injectable({
  providedIn: 'root',
})
export class AuthApi extends Api {
  login= (data:LoginDto): Observable<string> => {
    return this.client.post<string>(`${this.URL}/auth/login`,data).pipe()
  }

  subscribe= (data:LoginDto): Observable<void> => {
    return this.client.post<void>(`${this.URL}/auth/subscribe`,data).pipe()
  }

}
