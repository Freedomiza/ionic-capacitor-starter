import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonInput, IonButton, IonNote, IonSpinner,
} from '@ionic/angular/standalone';
import { AuthStore } from '../../store/auth.store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonInput, IonButton, IonNote, IonSpinner,
  ],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Sign In</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <form [formGroup]="form" (ngSubmit)="submit()">

        <ion-item>
          <ion-input
            formControlName="email"
            type="email"
            label="Email"
            labelPlacement="floating"
            placeholder="you@example.com"
          />
        </ion-item>
        <ion-note color="danger" *ngIf="form.get('email')?.invalid && form.get('email')?.touched">
          Valid email required
        </ion-note>

        <ion-item class="ion-margin-top">
          <ion-input
            formControlName="password"
            type="password"
            label="Password"
            labelPlacement="floating"
            placeholder="••••••••"
          />
        </ion-item>
        <ion-note color="danger" *ngIf="form.get('password')?.invalid && form.get('password')?.touched">
          Min 8 characters
        </ion-note>

        @if (store.error()) {
          <ion-note color="danger" class="ion-margin-top ion-padding-start">
            {{ store.error() }}
          </ion-note>
        }

        <ion-button
          expand="block"
          type="submit"
          class="ion-margin-top"
          [disabled]="form.invalid || store.loading()"
        >
          @if (store.loading()) { <ion-spinner name="crescent" /> }
          @else { Sign In }
        </ion-button>

        <ion-button expand="block" fill="clear" routerLink="/auth/register">
          Don't have an account? Register
        </ion-button>
      </form>
    </ion-content>
  `,
})
export class LoginPage {
  readonly store = inject(AuthStore);
  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  submit() {
    if (this.form.invalid) return;
    this.store.login(this.form.getRawValue() as any);
  }
}
