import { Injectable } from '@angular/core';
import {
  PushNotifications,
  Token,
  PushNotificationSchema,
  ActionPerformed,
} from '@capacitor/push-notifications';
import { PlatformService } from '../device/platform.service';

@Injectable({ providedIn: 'root' })
export class PushService {
  constructor(private platform: PlatformService) {}

  async init(): Promise<void> {
    if (!this.platform.isNative) return;

    const permission = await PushNotifications.requestPermissions();
    if (permission.receive !== 'granted') return;

    await PushNotifications.register();
    this.registerListeners();
  }

  private registerListeners(): void {
    PushNotifications.addListener('registration', (token: Token) => {
      console.log('[Push] token:', token.value);
      // TODO: send token to backend via ApiService
    });

    PushNotifications.addListener('registrationError', (err) => {
      console.error('[Push] registration error:', err);
    });

    PushNotifications.addListener(
      'pushNotificationReceived',
      (notification: PushNotificationSchema) => {
        console.log('[Push] received:', notification);
      }
    );

    PushNotifications.addListener(
      'pushNotificationActionPerformed',
      (action: ActionPerformed) => {
        console.log('[Push] action:', action);
        // TODO: deep-link routing based on action.notification.data
      }
    );
  }
}
