import { inject, computed } from '@angular/core';
import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../../core/http/api.service';
import { Notification } from '../../../shared/models/notification.model';

interface NotificationsState {
  items: Notification[];
  loading: boolean;
  error: string | null;
}

export const NotificationsStore = signalStore(
  withState<NotificationsState>({ items: [], loading: false, error: null }),
  withComputed(({ items }) => ({
    unreadCount: computed(() => items().filter((n) => !n.read).length),
    hasUnread: computed(() => items().some((n) => !n.read)),
  })),
  withMethods((store, api = inject(ApiService)) => ({
    async load() {
      patchState(store, { loading: true, error: null });
      try {
        const items = await firstValueFrom(api.get<Notification[]>('/notifications'));
        patchState(store, { items, loading: false });
      } catch {
        patchState(store, { loading: false, error: 'Failed to load notifications' });
      }
    },

    async markRead(id: string) {
      await firstValueFrom(api.patch(`/notifications/${id}/read`, {}));
      patchState(store, {
        items: store.items().map((n) => (n.id === id ? { ...n, read: true } : n)),
      });
    },

    async markAllRead() {
      await firstValueFrom(api.post('/notifications/read-all', {}));
      patchState(store, {
        items: store.items().map((n) => ({ ...n, read: true })),
      });
    },
  }))
);
