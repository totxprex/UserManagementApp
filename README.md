
# User Management App

This project is a React Native app (built with Expo) that demonstrates a complete login flow and user directory using the Reqres API. It includes secure authentication, a paginated user list, and a user detail view. The code is written in TypeScript and structured for scalability, maintainability, and testability.

---

## ✅ Tester Quick Start (Sign-in & Use)

### 1) Install & Launch
```bash
npm install
npx expo install --fix   # aligns Expo-managed packages to SDK 53
npm run start
```
- Press **`a`** to open Android emulator, **`i`** for iOS simulator, or scan the QR in **Expo Go** on your device.

### 2) Sign in (no signup required)
Use Reqres’ fixture credentials:
- **Email:** `eve.holt@reqres.in`
- **Password:** `cityslicka`

This calls `POST https://reqres.in/api/login` and returns a token. Any other credentials will typically return a 400 (e.g., “user not found” / “missing password”).

> **Demo mode (optional):** If you want the app to accept *any* non‑empty email/password during demos, you can enable the snippet shown later in this README (`src/services/api.ts`) and set `DEMO_MODE = true`.

### 3) Explore the app
- **User List:** After login, you’ll land on the Users screen. Scroll to auto‑load the next page. Pull down to refresh.
- **User Details:** Tap a user to view their avatar, name, and email.
- **Offline check:** After loading users once, enable Airplane Mode → you’ll see an “Offline mode” banner and cached data. Opening a user detail that you’ve previously viewed also works offline.
- **Dark Mode:** Switch your device/system theme; the UI adapts automatically.

> **Note:** The session token is stored with SecureStore. On next launch you’ll be taken directly to Users. (No explicit logout button is included for the assessment scope.)

---

## Features

- **Authentication:** Users can log in via the Reqres API (POST `/api/login`). On successful login, a token is securely stored using Expo SecureStore to persist the session. Login failures show a clear error message.
- **User List:** After login, the app displays a scrollable list of users from GET `/api/users`. Each list item shows the user's avatar, full name, and email. The list supports pagination (loading more users as you scroll) and pull-to-refresh. It gracefully handles loading states with skeleton placeholders, empty states, and error states (with a retry option).
- **User Details:** Tapping a user opens a detail screen showing that user's information (fetched from GET `/api/users/{id}`). The detail view displays a larger avatar, the user's name, email, and ID.

Additional enhancements include offline caching (previously loaded user data is available when offline), dark mode support (UI adapts to system theme), basic analytics hooks (logging events for login and viewing user details), smooth animations (loading skeleton shimmer effect), and accessibility considerations.

---

## Project Structure

The code is organized into logical directories:
- **`src/context`**: Context providers for global state (e.g., `AuthContext` manages authentication state).
- **`src/navigation`**: Navigation setup using React Navigation (stack navigators for auth flow vs. main app).
- **`src/screens`**: Screen components for Login, User List, and User Detail.
- **`src/components`**: Reusable UI components, including list items and loading skeletons.
- **`src/services`**: API client logic (`api.ts`) and a stub for analytics.
- **`src/theme.ts`**: Theme definitions for light/dark mode and a custom hook for theming.
- **`src/types.ts`**: TypeScript type definitions (e.g., the User type).
- **`__tests__`**: Unit and UI tests covering API logic and screen behavior.

---

## State Management

This app uses the React Context API for state management instead of Redux or Zustand (per requirements). The `AuthContext` provides global authentication state (including the current token and login/logout functions). Local screen state (such as form inputs or loading flags) is managed with React `useState` hooks. The user list is fetched on component mount and on-demand for pagination or refresh.

---

## Offline Caching and Error Handling

Network requests are encapsulated in the `src/services/api.ts` module. On network failure, the app falls back to cached data stored in AsyncStorage:
- The user list is cached after each fetch; if the list fails to load (and cached data exists), the cached list is displayed with an "Offline mode" indicator.
- Individual user details are cached on successful fetch, allowing the detail screen to show information when offline.

All API calls implement error handling. Errors (such as invalid login credentials or failed fetches) are caught and displayed as user-friendly messages. Retry options are provided (e.g., a "Tap to retry" text on the user list or a "Retry" link on the detail view for errors).

---

## Theming and Design System

A consistent design system is applied via a theme module. It defines color palettes, spacing, and font sizes for light and dark modes. The app uses the device's color scheme (`useColorScheme`) to automatically switch themes (you can test this by enabling dark mode on your device/emulator). All screens and components use theme values for colors and spacing, ensuring visual consistency and readability in both light and dark modes.

Skeleton loaders are used to improve perceived performance during data loading. These are implemented as gray placeholder shapes (with a subtle animated pulse) that mimic the layout of content. Once data loads, the actual content fades in, resulting in a smooth transition.

---

## Accessibility

Accessibility has been taken into account:
- Interactive elements have appropriate roles and labels (e.g., the user list items are Pressables with accessibility labels combining the user's name and email, and hints to indicate they are actionable).
- The login form inputs have labels and accessibility labels for screen readers. Error messages use `accessibilityRole="alert"` to ensure they're announced.
- Color contrast is considered with the dark mode theme, and text sizes use readable defaults (which can further be adjusted by device accessibility settings if needed).
- Loading indicators and skeletons are hidden from accessibility to avoid confusion for screen reader users.

---

## Troubleshooting

- **Login fails**: Ensure you’re using the fixture credentials above. Reqres intentionally returns 400 for unknown credentials.
- **Peer dependency warnings**: Use `npx expo install --fix` after `npm install` to align packages for Expo SDK 53.
- **Stuck session**: The token is stored securely. If you need a fresh login flow for testing, reinstall the app (standalone) or clear Expo Go app data on the device.

---
