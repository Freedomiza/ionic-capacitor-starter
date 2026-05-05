import { inject } from '@angular/core';
import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../../core/http/api.service';

export interface DashboardItem {
  id: string;
  title: string;
  subtitle: string;
}

interface DashboardState {
  items: DashboardItem[];
  loading: boolean;
  error: string | null;
  refreshing: boolean;
}

export const DashboardStore = signalStore(
  withState<DashboardState>({ items: [], loading: false, error: null, refreshing: false }),
  withComputed(({ items }) => ({
    isEmpty: computed(() => items().length === 0),
    itemCount: computed(() => items().length),
  })),
  withMethods((store, api = inject(ApiService)) => ({
    async load() {
      patchState(store, { loading: true, error: null });
      try {
        const items = await firstValueFrom(api.get<DashboardItem[]>('/dashboard'));
        patchState(store, { items, loading: false });
      } catch {
        patchState(store, { loading: false, error: 'Failed to load dashboard' });
      }
    },

    async refresh() {
      patchState(store, { refreshing: true });
      try {
        const items = await firstValueFrom(api.get<DashboardItem[]>('/dashboard'));
        patchState(store, { items, refreshing: false });
      } catch {
        patchState(store, { refreshing: false, error: 'Refresh failed' });
      }
    },
  }))
);
