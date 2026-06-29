# navigations_reactnative_laguras — Drawer + Tabs + Stack Setup

## 1. Install dependencies (run inside your existing Expo project)

```
npx expo install @react-navigation/drawer expo-router @expo/vector-icons react-native-gesture-handler react-native-reanimated react-native-screens
```

## 2. Drop these files in

Copy everything under `app/`, `components/`, `constants/`, and `data/`
from this folder into your existing `navigations_reactnative_laguras/`
project, preserving the same paths:

```
app/
  _layout.tsx
  chat/
    [id].tsx
  (drawer)/
    _layout.tsx
    settings.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
components/
  MessageRow.tsx
  PersonRow.tsx
constants/
  Colors.ts
data/
  doctors.ts
```

> Note: your old `app/(tabs)/_layout.tsx` and screens are replaced by the
> new `app/(drawer)/(tabs)/...` versions, since the tabs now live *inside*
> the drawer instead of beside it. Delete the old top-level `(tabs)`
> folder if you still have one, so expo-router doesn't see two
> conflicting route groups.

## 3. How the navigation is structured

- **Root Stack** (`app/_layout.tsx`) — wraps everything in
  `GestureHandlerRootView`, hosts the `(drawer)` group and the
  `chat/[id]` screen as a push-in screen (not part of the drawer).
- **Drawer** (`app/(drawer)/_layout.tsx`) — "Home" (→ tabs) and
  "Settings", custom drawer content matching the mock, opened via the
  hamburger icon in every screen's header.
- **Tabs** (`app/(drawer)/(tabs)/_layout.tsx`) — "Chats" (`index.tsx`)
  and "People" (`explore.tsx`), purple header with hamburger + title.
- **Chat detail** (`app/chat/[id].tsx`) — static demo conversation;
  receives the doctor's `id` as a route param/prop just to show the
  correct name in the header.

## 4. State & props at a glance

| Screen | State (`useState`) | Props passed in |
|---|---|---|
| Chats (`index.tsx`) | search query | — |
| People (`explore.tsx`) | search query | — |
| MessageRow / PersonRow | — | `doctor`, `onPress` |
| Chat (`[id].tsx`) | `messages[]`, `inputText` | `id` (route param) |
| Settings (`settings.tsx`) | `activeStatus`, `notificationsOn`, `darkMode`, `dataSaver` | — |
| SettingRow | — | `icon`, `label`, `value`, `onPress` |

Doctor data lives in one place (`data/doctors.ts`) and is passed down as
props everywhere it's needed, instead of being duplicated per screen.
