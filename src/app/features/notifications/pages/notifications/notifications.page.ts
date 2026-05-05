import { Component, inject, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonButton, IonList, IonItem, IonLabel, IonBadge, IonNote,
} from '@ionic/angular/standalone';
import { NotificationsStore } from '../../store/notifications.store';

@Component({
  selector: 'app-notifications',
  standalone: true,
  providers: [NotificationsStore],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonButton, IonList, IonItem, IonLabel, IonBadge, IonNote,
  ],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>
          Notifications
          @if (store.hasUnread()) {
            <ion-badge color="danger">{{ store.unreadCount() }}</ion-badge>
          }
        </ion-title>
        <ion-buttons slot="end">
          @if (store.hasUnread()) {
            <ion-button (click)="store.markAllRead()">Mark all read</ion-button>
          }
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      @if (store.loading()) {
        <ion-note class="ion-padding">Loading…</ion-note>
      } @else if (store.error()) {
        <ion-note color="danger" class="ion-padding">{{ store.error() }}</ion-note>
      } @else {
        <ion-list>
          @for (item of store.items(); track item.id) {
            <ion-item
              [color]="item.read ? undefined : 'light'"
              (click)="store.markRead(item.id)"
              button
            >
              <ion-label>
                <h3>{{ item.title }}</h3>
                <p>{{ item.body }}</p>
              </ion-label>
              @if (!item.read) {
                <ion-badge slot="end" color="primary">New</ion-badge>
              }
            </ion-item>
          }
        </ion-list>
      }
    </ion-content>
  `,
})
export class NotificationsPage implements OnInit {
  readonly store = inject(NotificationsStore);

  ngOnInit() {
    this.store.load();
  }
}
