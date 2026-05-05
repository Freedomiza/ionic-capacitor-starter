# my-app

Angular 18 + Ionic 8 + Capacitor 6 + NgRx Signal Store boilerplate.

## Stack

| Layer | Technology |
|---|---|
| Framework | Angular 18 (standalone) |
| UI | Ionic 8 |
| Native bridge | Capacitor 6 |
| State | NgRx Signal Store |
| HTTP | Angular HttpClient + functional interceptors |
| Storage | Capacitor Preferences |

## Project structure

```
src/app/
├── core/           # Singletons: HTTP, guards, layout shell
├── shared/         # Stateless components, pipes, directives, models
├── platform/       # Capacitor plugin wrappers (native abstraction)
└── features/
    ├── auth/       # Login, register + AuthStore
    ├── dashboard/  # Home tab + DashboardStore
    ├── notifications/ # Alerts + NotificationsStore
    └── profile/    # Profile + ProfileStore
```

## Getting started

```bash
npm install

# Web dev server
npm start

# Sync to native
npm run cap:sync

# Open in Xcode
npm run cap:ios

# Open in Android Studio
npm run cap:android
```

## Rename the app

1. Update `name` and `appId` in `capacitor.config.ts`
2. Update `name` in `package.json`
3. Update `<title>` in `src/index.html`
4. Update `apiUrl` in `src/environments/environment.ts`

## Adding a new feature

```bash
# Create the folder
mkdir -p src/app/features/my-feature/{pages/my-page,store}

# Add to app.routes.ts under the tabs children
{
  path: 'my-feature',
  loadChildren: () => import('./features/my-feature/my-feature.routes').then(m => m.myFeatureRoutes),
}
```

Each feature gets its own `signalStore()` provided at component level — no global registration needed.
