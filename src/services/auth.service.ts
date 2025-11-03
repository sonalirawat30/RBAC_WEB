import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/users';
  private rolesUrl = 'http://localhost:3000/roles';

  constructor(private http: HttpClient) { }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  getRoles(): Observable<any[]> {
    return this.http.get<any[]>(this.rolesUrl);
  }
  logout() {
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): any {
    const loginData = localStorage.getItem('currentUser');
    return loginData ? JSON.parse(loginData) : null;
  }
  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }
}
