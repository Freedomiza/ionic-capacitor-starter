import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({ providedIn: 'root' })
export class StorageService {
  // Synchronous in-memory cache for interceptors
  private cache = new Map<string, string>();

  async set(key: string, value: string): Promise<void> {
    this.cache.set(key, value);
    await Preferences.set({ key, value });
  }

  async get(key: string): Promise<string | null> {
    const { value } = await Preferences.get({ key });
    if (value) this.cache.set(key, value);
    return value;
  }

  getSync(key: string): string | null {
    return this.cache.get(key) ?? null;
  }

  async remove(key: string): Promise<void> {
    this.cache.delete(key);
    await Preferences.remove({ key });
  }

  async clear(): Promise<void> {
    this.cache.clear();
    await Preferences.clear();
  }

  async preload(keys: string[]): Promise<void> {
    await Promise.all(keys.map((k) => this.get(k)));
  }
}
