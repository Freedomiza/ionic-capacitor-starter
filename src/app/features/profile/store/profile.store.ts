import { inject, computed } from '@angular/core';
import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../../core/http/api.service';
import { User } from '../../../shared/models/auth.model';
import { AuthStore } from '../../auth/store/auth.store';

interface ProfileState {
  profile: User | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
}

export const ProfileStore = signalStore(
  withState<ProfileState>({ profile: null, loading: false, saving: false, error: null }),
  withComputed(({ profile }) => ({
    initials: computed(() => {
      const name = profile()?.name ?? '';
      return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    }),
  })),
  withMethods((store, api = inject(ApiService), authStore = inject(AuthStore)) => ({
    async load() {
      patchState(store, { loading: true });
      try {
        const profile = await firstValueFrom(api.get<User>('/profile'));
        patchState(store, { profile, loading: false });
      } catch {
        patchState(store, { loading: false, error: 'Failed to load profile' });
      }
    },

    async update(data: Partial<User>) {
      patchState(store, { saving: true, error: null });
      try {
        const profile = await firstValueFrom(api.patch<User>('/profile', data));
        patchState(store, { profile, saving: false });
      } catch {
        patchState(store, { saving: false, error: 'Update failed' });
      }
    },

    logout() {
      authStore.logout();
    },
  }))
);
