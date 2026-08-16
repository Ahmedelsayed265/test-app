# Large-Scale React Native Project Structure

For Expo + Expo Router apps. Keep the `app/` folder thin — screens only. Put real logic in `src/`.

---

## Recommended Tree

```text
project-root/
├── app/                          # Expo Router — routes & layouts only
│   ├── _layout.tsx               # Root providers + stack
│   ├── index.tsx                 # Entry redirect / home
│   ├── (auth)/                   # Auth group (login, register)
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/                   # Main tab navigator
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── profile.tsx
│   ├── (modals)/                 # Modal presentation group
│   │   └── settings.tsx
│   └── +not-found.tsx
│
├── src/
│   ├── features/                 # Domain modules (preferred at scale)
│   │   ├── auth/
│   │   │   ├── api/              # auth API calls
│   │   │   ├── components/       # auth-only UI
│   │   │   ├── hooks/            # useLogin, useSession
│   │   │   ├── screens/          # screen bodies used by app/
│   │   │   ├── store/            # auth state (zustand/redux slice)
│   │   │   ├── types.ts
│   │   │   └── index.ts          # public API of the feature
│   │   ├── home/
│   │   ├── profile/
│   │   └── orders/
│   │
│   ├── components/               # Shared UI (buttons, inputs, cards)
│   │   ├── ui/
│   │   └── layout/
│   │
│   ├── hooks/                    # Shared hooks (useDebounce, useAppTheme)
│   ├── services/                 # App-wide infra (api client, storage, analytics)
│   │   ├── api/
│   │   │   ├── client.ts         # fetch/axios instance
│   │   │   └── endpoints.ts
│   │   ├── storage.ts
│   │   └── analytics.ts
│   │
│   ├── store/                    # Global store setup only
│   │   └── index.ts
│   │
│   ├── theme/                    # Colors, spacing, typography
│   ├── constants/                # App-wide constants
│   ├── types/                    # Shared TypeScript types
│   ├── utils/                    # Pure helpers (formatDate, currency)
│   └── lib/                      # 3rd-party wrappers (i18n, query client)
│
├── assets/                       # Images, fonts, lottie
├── scripts/
├── app.json / app.config.ts
├── package.json
└── tsconfig.json
```

---

## Core Rules

### 1. `app/` = routing only

Route files should import a screen from a feature and render it. Avoid business logic here.

```tsx
// app/(tabs)/profile.tsx
import { ProfileScreen } from "@/features/profile";

export default function ProfileRoute() {
  return <ProfileScreen />;
}
```

### 2. Feature-first, not type-first

Prefer grouping by domain (`features/auth`) over dumping everything into global `components/` / `hooks/`.

| Put here | When |
|---|---|
| `src/features/<name>/` | Used by one domain |
| `src/components/` | Used by 2+ features |
| `src/services/` | Infra shared by the whole app |
| `src/utils/` | Pure functions, no React |

### 3. Feature public API

Export only what other folders need via `index.ts`. Keep internals private.

```ts
// src/features/auth/index.ts
export { LoginForm } from "./components/LoginForm";
export { useLogin } from "./hooks/useLogin";
export { LoginScreen } from "./screens/LoginScreen";
```

### 4. One direction of imports

```text
app/  →  features/  →  components / services / utils
```

Avoid:

- features importing from `app/`
- features importing deep internals of other features (use their `index.ts`)

---

## Naming Conventions

| Kind | Pattern | Example |
|---|---|---|
| Screen | `*Screen.tsx` | `ProfileScreen.tsx` |
| Component | `PascalCase.tsx` | `OrderCard.tsx` |
| Hook | `use*.ts` | `useOrders.ts` |
| API module | `*-api.ts` or `api/` | `orders-api.ts` |
| Types | `types.ts` or `*.types.ts` | `order.types.ts` |
| Route groups | `(name)/` | `(auth)/`, `(tabs)/` |
| Path alias | `@/` → `src/` (and/or root) | `@/features/auth` |

---

## State & Data Layer (at scale)

Suggested stack for large apps:

| Concern | Tool |
|---|---|
| Server state | TanStack Query |
| Client/UI state | Zustand (or Redux Toolkit if team already uses it) |
| Forms | React Hook Form + Zod |
| Navigation | Expo Router |
| Secure storage | `expo-secure-store` |

Keep API calls inside `features/*/api` or `services/api`, not inside components.

---

## Testing Layout (optional but recommended)

```text
src/features/auth/
├── components/
│   └── LoginForm.tsx
│   └── LoginForm.test.tsx
├── hooks/
│   └── useLogin.ts
│   └── useLogin.test.ts
```

Colocate tests next to the code they cover.

---

## What Not To Do

- Giant `components/` folder with 200 unrelated files
- Business logic inside Expo Router route files
- Circular imports between features
- Mixing styles, API, and UI in one 1000-line screen file
- Global “utils” dumping ground for domain logic

---

## Growth Path

| App size | Structure |
|---|---|
| Small / learning | Flat `app/` + shared `components/` |
| Medium | Add `src/features` for main domains |
| Large | Full tree above + clear feature boundaries + Query/Zustand |

Start simple. Split into features when a screen folder or shared folder becomes hard to navigate.
