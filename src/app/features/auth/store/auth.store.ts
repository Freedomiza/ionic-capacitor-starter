import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth.service';
import { User, LoginRequest, RegisterRequest } from '../../../shared/models/auth.model';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ user }) => ({
    isAuthenticated: computed(() => !!user()),
    displayName: computed(() => user()?.name ?? ''),
  })),
  withMethods((store, authService = inject(AuthService), router = inject(Router)) => ({
    async login(payload: LoginRequest) {
      patchState(store, { loading: true, error: null });
      try {
        const res = await firstValueFrom(authService.login(payload));
        patchState(store, { user: res.user, loading: false });
        await router.navigateByUrl('/tabs/dashboard', { replaceUrl: true });
      } catch (e: any) {
        patchState(store, { loading: false, error: e?.error?.message ?? 'Login failed' });
      }
    },

    async register(payload: RegisterRequest) {
      patchState(store, { loading: true, error: null });
      try {
        const res = await firstValueFrom(authService.register(payload));
        patchState(store, { user: res.user, loading: false });
        await router.navigateByUrl('/tabs/dashboard', { replaceUrl: true });
      } catch (e: any) {
        patchState(store, { loading: false, error: e?.error?.message ?? 'Registration failed' });
      }
    },

    logout() {
      authService.logout();
      patchState(store, initialState);
      router.navigateByUrl('/auth/login', { replaceUrl: true });
    },
  }))
);
