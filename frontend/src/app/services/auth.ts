import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl = environment.apiUrl

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    const user: User = {email: email, password: password}
    return this.http.post<{ access_token: string }>(`${this.apiUrl}/auth/login`, user);
  }
  register(email: string, password: string) {
    const user: User = {email: email, password: password}
    return this.http.post(`${this.apiUrl}/auth/register`, user);
  }

  saveToken(token: string) {
    localStorage.setItem('authToken', token);
  }
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }
  getEmail(): string {
    const token = this.getToken();
    if (!token) return '';
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.email;
  }
  isLoggedIn() {
    return !!this.getToken();
  }
  logout() {
    localStorage.removeItem('authToken');
  }

}
