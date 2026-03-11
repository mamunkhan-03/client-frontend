import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Auth {

  constructor(private http: HttpClient) {}

  // ✅ Redirect to Auth Server for login
  login(): void {
    const params = new URLSearchParams({
      client_id: 'angular-client',
      response_type: 'code',
      scope: 'openid profile email read',
      redirect_uri: 'http://localhost:4201/callback',
      state: this.generateState()
    });
    window.location.href = `http://localhost:8586/oauth2/authorize?${params}`;
  }

  // ✅ Exchange code for tokens via our backend
  exchangeToken(code: string): Observable<any> {
    return this.http.post('/api/exchange-token', { code }, { withCredentials: true });
  }

  // ✅ Get user info
  getUserInfo(accessToken: string): Observable<any> {
    return this.http.get('/api/user-info', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
  }

  saveTokens(tokens: any): void {
    sessionStorage.setItem('access_token', tokens.access_token);
    sessionStorage.setItem('id_token', tokens.id_token || '');
  }

  getAccessToken(): string | null {
    return sessionStorage.getItem('access_token');
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  logout(): void {
    sessionStorage.clear();
    window.location.href = '/';
  }

  private generateState(): string {
    return Math.random().toString(36).substring(2);
  }
}