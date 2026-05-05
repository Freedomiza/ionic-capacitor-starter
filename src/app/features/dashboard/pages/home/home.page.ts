import { Component, inject, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonRefresher, IonRefresherContent, IonList,
  IonItem, IonLabel, IonSkeletonText, IonNote,
} from '@ionic/angular/standalone';
import { DashboardStore } from '../../store/dashboard.store';
import { AuthStore } from '../../../auth/store/auth.store';

@Component({
  selector: 'app-home',
  standalone: true,
  providers: [DashboardStore],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonRefresher, IonRefresherContent, IonList,
    IonItem, IonLabel, IonSkeletonText, IonNote,
  ],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Hello, {{ authStore.displayName() }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-refresher slot="fixed" (ionRefresh)="onRefresh($event)">
        <ion-refresher-content />
      </ion-refresher>

      @if (store.loading()) {
        <ion-list>
          @for (i of [1,2,3,4,5]; track i) {
            <ion-item>
              <ion-label>
                <ion-skeleton-text [animated]="true" style="width:60%" />
                <ion-skeleton-text [animated]="true" style="width:40%" />
              </ion-label>
            </ion-item>
          }
        </ion-list>
      } @else if (store.error()) {
        <ion-note color="danger" class="ion-padding">{{ store.error() }}</ion-note>
      } @else if (store.isEmpty()) {
        <ion-note class="ion-padding">No items yet.</ion-note>
      } @else {
        <ion-list>
          @for (item of store.items(); track item.id) {
            <ion-item>
              <ion-label>
                <h3>{{ item.title }}</h3>
                <p>{{ item.subtitle }}</p>
              </ion-label>
            </ion-item>
          }
        </ion-list>
      }
    </ion-content>
  `,
})
export class HomePage implements OnInit {
  readonly store = inject(DashboardStore);
  readonly authStore = inject(AuthStore);

  ngOnInit() {
    this.store.load();
  }

  async onRefresh(event: any) {
    await this.store.refresh();
    event.target.complete();
  }
}
