import { Component, inject, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonButton, IonAvatar, IonNote,
} from '@ionic/angular/standalone';
import { ProfileStore } from '../../store/profile.store';

@Component({
  selector: 'app-profile',
  standalone: true,
  providers: [ProfileStore],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonButton, IonAvatar, IonNote,
  ],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Profile</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      @if (store.loading()) {
        <ion-note class="ion-padding">Loading…</ion-note>
      } @else if (store.profile(); as profile) {
        <div style="text-align:center;padding:24px 0">
          <ion-avatar style="margin:0 auto;width:72px;height:72px">
            @if (profile.avatarUrl) {
              <img [src]="profile.avatarUrl" [alt]="profile.name" />
            } @else {
              <div style="background:var(--ion-color-primary);color:#fff;font-size:24px;line-height:72px">
                {{ store.initials() }}
              </div>
            }
          </ion-avatar>
          <h2>{{ profile.name }}</h2>
          <p>{{ profile.email }}</p>
        </div>

        <ion-list>
          <ion-item button routerLink="edit">
            <ion-label>Edit Profile</ion-label>
          </ion-item>
          <ion-item button>
            <ion-label>Change Password</ion-label>
          </ion-item>
          <ion-item button>
            <ion-label>Notifications Settings</ion-label>
          </ion-item>
        </ion-list>

        <ion-button
          expand="block"
          fill="outline"
          color="danger"
          class="ion-margin-top"
          (click)="store.logout()"
        >
          Sign Out
        </ion-button>
      }
    </ion-content>
  `,
})
export class ProfilePage implements OnInit {
  readonly store = inject(ProfileStore);

  ngOnInit() {
    this.store.load();
  }
}
