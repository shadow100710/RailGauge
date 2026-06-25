import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = environment.apiUrl;

  private currentUserSubject =
    new BehaviorSubject<any>(null);

  currentUser$ =
    this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient
  ) {

    const user =
      localStorage.getItem('user');

    if (user) {
      this.currentUserSubject.next(
        JSON.parse(user)
      );
    }

  }

  login(
    email: string,
    password: string
  ): Observable<any> {

    return this.http.post<any>(
      `${this.api}/login`,
      { email, password }
    ).pipe(

      tap(res => {

        localStorage.setItem(
          'token',
          res.token
        );

        localStorage.setItem(
          'user',
          JSON.stringify(res.user)
        );

        this.currentUserSubject.next(
          res.user
        );

      })

    );

  }

  logout(): Observable<any> {

    return this.http.post(
      `${this.api}/logout`,
      {}
    ).pipe(

      tap(() => {

        localStorage.clear();

        this.currentUserSubject.next(null);

      })

    );

  }

  isLoggedIn(): boolean {

    return !!localStorage.getItem('token');

  }

}