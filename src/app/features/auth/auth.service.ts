import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiService } from '../../core/http/api.service';
import { StorageService } from '../../platform/storage/storage.service';
import { AuthResponse, LoginRequest, RegisterRequest } from '../../shared/models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly storage = inject(StorageService);

  login(payload: LoginRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/auth/login', payload).pipe(
      tap((res) => this.persistTokens(res))
    );
  }

  register(payload: RegisterRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/auth/register', payload).pipe(
      tap((res) => this.persistTokens(res))
    );
  }

  logout(): void {
    this.storage.remove('access_token');
    this.storage.remove('refresh_token');
  }

  private persistTokens(res: AuthResponse): void {
    this.storage.set('access_token', res.accessToken);
    this.storage.set('refresh_token', res.refreshToken);
  }
}
