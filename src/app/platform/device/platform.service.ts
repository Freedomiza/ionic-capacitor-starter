import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

@Injectable({ providedIn: 'root' })
export class PlatformService {
  readonly isNative = Capacitor.isNativePlatform();
  readonly isIos = Capacitor.getPlatform() === 'ios';
  readonly isAndroid = Capacitor.getPlatform() === 'android';
  readonly isWeb = Capacitor.getPlatform() === 'web';

  async init(): Promise<void> {
    if (!this.isNative) return;

    await StatusBar.setStyle({ style: Style.Default });

    if (this.isAndroid) {
      await StatusBar.setBackgroundColor({ color: '#ffffff' });
    }

    await SplashScreen.hide();
  }
}
