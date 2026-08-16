# React Native Notes

## Setup

1. `npx create-expo-app@latest`
2. `npm run reset-project`
3. `npm run start`

---

## Items Architecture

### 1. Views

```tsx
<View
  style={{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "green",
  }}
>
  Hello World
</View>
```

```tsx
<ScrollView
  contentContainerStyle={{
    padding: 12,
    backgroundColor: "#f4f4f4",
    gap: 12,
  }}
>
  {/* children */}
</ScrollView>
```

---

### 2. Text

```tsx
<Text style={{ color: "white", fontSize: 20, fontWeight: "bold" }}>
  Hello World
</Text>
```

---

### 3. Images

**Static image**

```tsx
<Image
  source={require("@/assets/images/icon.png")}
  style={{ width: 200, height: 200 }}
/>
```

**Remote image**

```tsx
<Image
  source={{ uri: "https://picsum.photos/200/300" }}
  style={{ width: 200, height: 200 }}
/>
```

**Image as background**

```tsx
<ImageBackground
  source={require("@/assets/images/icon.png")}
  style={{ width: 200, height: 200 }}
>
  <Text style={{ color: "white" }}>Hello World</Text>
</ImageBackground>
```

---

### 4. Buttons

```tsx
<Button
  title="Hello World"
  onPress={() => alert("Hello World")}
  disabled={true}
/>
```

```tsx
<Pressable
  onLongPress={() => alert("Hello World Long Press")}
  onPressIn={() => alert("Hello World Press In")}
  onPressOut={() => alert("Hello World Press Out")}
  onPress={() => alert("Hello World Press")}
  style={{ backgroundColor: "white", padding: 12, borderRadius: 8 }}
>
  <Text style={{ color: "#000", fontSize: 16, fontWeight: "bold" }}>
    Welcome to the app
  </Text>
</Pressable>
```

Playground: [https://snack.expo.dev/?platform=ios](https://snack.expo.dev/?platform=ios)

---

### 5. Modal

```tsx
const [modalVisible, setModalVisible] = useState(false);

<Modal
  visible={modalVisible}
  animationType="fade" // or "slide"
  onRequestClose={() => setModalVisible(false)}
>
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text>Hello World</Text>
    <Button
      title="Close"
      color="#000"
      onPress={() => setModalVisible(false)}
    />
  </View>
</Modal>
```

---

### 6. Status Bar

```tsx
<StatusBar backgroundColor="#000" translucent={true} />
```

**Notes**

- `backgroundColor` and `translucent` are **Android-only**. On iOS they are ignored.
- With `edgeToEdgeEnabled: true` (Expo default), Android also ignores `backgroundColor` (status bar stays transparent).
- To show a color behind the status bar on **iOS** (and edge-to-edge Android), color a root `View` and keep content in a transparent `SafeAreaView`:

```tsx
import { SafeAreaView } from "react-native-safe-area-context";

<View style={{ flex: 1, backgroundColor: "green" }}>
  <StatusBar barStyle="dark-content" />
  <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
    <ScrollView style={{ flex: 1, backgroundColor: "#f4f4f4" }}>
      {/* content */}
    </ScrollView>
  </SafeAreaView>
</View>
```

---

### 7. Activity Indicator

```tsx
<ActivityIndicator
  size="large"
  color="black"
  style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
/>
```

---

### 8. Alert

`Alert.alert` shows a native system dialog (not a React component you render).

```tsx
Alert.alert(
  "delete account", // title
  "Are you sure you want to delete your account?", // message
  [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", onPress: () => Alert.alert("Account Deleted") },
  ],
);
```

**Notes**

- Args: `title`, `message` (optional), `buttons` (optional array).
- Button `style`: `"default"` | `"cancel"` | `"destructive"`.
- Unlike `alert()`, `Alert.alert` supports multiple buttons with callbacks.

---

### 9. StyleSheet

`StyleSheet.create` defines reusable styles outside the component (usually at the bottom of the file).

```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
});

// usage
<View style={styles.container} />
<Pressable style={styles.button}>
  <Text style={styles.buttonText}>Delete Account</Text>
</Pressable>
```

**Notes**

- Prefer `StyleSheet.create` over inline objects for static styles — clearer and reusable.
- Combine styles with an array: `style={[styles.button, { opacity: 0.5 }]}`.
- Keys become `styles.key` references (e.g. `styles.container`).

---

### 10. SafeAreaView

Pads content so it stays clear of notches, status bar, and home indicator.

**Use `react-native-safe-area-context`** (not the built-in RN `SafeAreaView` — that one is iOS-only and less flexible). Expo Router already wraps the app with `SafeAreaProvider`.

```tsx
import { SafeAreaView } from "react-native-safe-area-context";

<SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
  {/* content */}
</SafeAreaView>
```

**Hook (manual padding)**

```tsx
import { useSafeAreaInsets } from "react-native-safe-area-context";

const insets = useSafeAreaInsets();
<View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }} />
```

**Notes**

- `edges`: `"top"` | `"right"` | `"bottom"` | `"left"` (default: all).
- Your own padding is **added** to the safe-area padding.
- Prefer `SafeAreaView` for simple cases; use `useSafeAreaInsets` when you need custom layout control.

---

### 11. Platform

Detect OS and apply platform-specific code or styles.

```tsx
import { Platform, StyleSheet, View } from "react-native";

// values
Platform.OS; // "ios" | "android" | "web" | ...
Platform.Version; // OS version number/string

// select one value per platform
const padding = Platform.select({
  ios: 20,
  android: 16,
  default: 12,
});

if (Platform.OS === "ios") {
  // iOS-only logic
}
```

```tsx
const styles = StyleSheet.create({
  box: {
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.2 },
      android: { elevation: 4 },
    }),
  },
});
```

**Notes**

- `Platform.OS` for branching logic.
- `Platform.select({ ios, android, default })` for values/styles.
- Prefer shared UI when possible; use Platform only when behavior truly differs (shadows, permissions, etc.).

---

### 12. FlatList

Performant list for long data — only renders items near the viewport (unlike `ScrollView` + `.map()`).

```tsx
import { FlatList, Text, View } from "react-native";

const DATA = [
  { id: "1", title: "First" },
  { id: "2", title: "Second" },
  { id: "3", title: "Third" },
];

<FlatList
  data={DATA}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View style={{ padding: 12 }}>
      <Text>{item.title}</Text>
    </View>
  )}
  ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: "#ddd" }} />}
  ListHeaderComponent={<Text>Header</Text>}
  ListFooterComponent={<Text>Footer</Text>}
  ListEmptyComponent={<Text>No items</Text>}
  refreshing={false}
  onRefresh={() => {}}
/>
```

**Notes**

- Required: `data` + `renderItem`.
- Always set `keyExtractor` (or put `key` / `id` on each item).
- Pass `extraData` if `renderItem` depends on state outside `data` (FlatList is a PureComponent).
- Use `horizontal` for a row; `numColumns` for a grid (not with `horizontal`).
- Prefer FlatList for long lists; use ScrollView only for short, fixed content.

---

### 13. SectionList

Like FlatList, but data is grouped into **sections** (each with a title/header and its own items). Use for contacts by letter, settings groups, dates, etc.

```tsx
import { SectionList, Text, View } from "react-native";

const SECTIONS = [
  {
    title: "Fruits",
    data: ["Apple", "Banana", "Orange"],
  },
  {
    title: "Vegetables",
    data: ["Carrot", "Potato"],
  },
];

<SectionList
  sections={SECTIONS}
  keyExtractor={(item, index) => item + index}
  renderItem={({ item }) => (
    <View style={{ padding: 12 }}>
      <Text>{item}</Text>
    </View>
  )}
  renderSectionHeader={({ section: { title } }) => (
    <Text style={{ fontWeight: "bold", backgroundColor: "#eee", padding: 8 }}>
      {title}
    </Text>
  )}
  ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: "#ddd" }} />}
  SectionSeparatorComponent={() => <View style={{ height: 8 }} />}
  ListHeaderComponent={<Text>Menu</Text>}
  ListEmptyComponent={<Text>No sections</Text>}
  stickySectionHeadersEnabled // default true on iOS
/>
```

**Notes**

- Required: `sections` + `renderItem` (not `data`).
- Each section: `{ title?, data: T[], ... }` — `data` is the items array.
- `renderSectionHeader` / `renderSectionFooter` for per-section UI.
- Same virtualization idea as FlatList — prefer over ScrollView for long grouped lists.
- Use **FlatList** for a flat array; **SectionList** when you need headers between groups.

---

## App Essentials (what to learn next)

Topics below are common in real apps and not covered in the UI components section above.

---

### 14. Navigation (Expo Router)

Your app already uses **Expo Router** — file-based routing (folders in `app/` = screens). Built on React Navigation.

```text
app/
├── _layout.tsx          # root layout (Stack / providers)
├── index.tsx            # route: /
├── about.tsx            # route: /about
├── (tabs)/
│   ├── _layout.tsx      # Tabs navigator
│   ├── index.tsx        # /
│   └── profile.tsx      # /profile
└── user/[id].tsx        # dynamic: /user/123
```

```tsx
// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: true }} />;
}
```

```tsx
// Navigate
import { Link, router, useLocalSearchParams } from "expo-router";

<Link href="/about">About</Link>
<Link href={{ pathname: "/user/[id]", params: { id: "1" } }}>User</Link>

router.push("/about");
router.replace("/login"); // no back
router.back();

// Read params in user/[id].tsx
const { id } = useLocalSearchParams<{ id: string }>();
```

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
```

**Notes**

- `(groups)` organize files without changing the URL.
- Prefer `Link` for declarative nav; `router.*` for actions after events.
- Modals: set `presentation: "modal"` on a Stack screen.
- Docs: [Expo Router](https://docs.expo.dev/router/introduction/)

---

### 15. Forms (TextInput + Keyboard)

```tsx
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  Button,
  View,
} from "react-native";

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

<KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior={Platform.OS === "ios" ? "padding" : undefined}
>
  <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
    <TextInput
      value={email}
      onChangeText={setEmail}
      placeholder="Email"
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
      style={{ borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8 }}
    />
    <TextInput
      value={password}
      onChangeText={setPassword}
      placeholder="Password"
      secureTextEntry
      style={{ borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8 }}
    />
    <Button title="Submit" onPress={() => {}} />
  </ScrollView>
</KeyboardAvoidingView>
```

**Notes**

- Controlled inputs: `value` + `onChangeText`.
- Useful props: `secureTextEntry`, `multiline`, `maxLength`, `keyboardType`, `returnKeyType`, `onSubmitEditing`.
- Wrap forms in `KeyboardAvoidingView` (+ `ScrollView`) so the keyboard doesn’t cover fields.
- At scale: **React Hook Form** + **Zod** (next subsection).

#### React Hook Form + Zod (recommended)

Same stack as many web apps. Works in Expo/RN — but use **`Controller`** (not `register`), because `TextInput` is native and doesn’t work with `register`.

```sh
npx expo install react-hook-form zod @hookform/resolvers
```

```tsx
import { View, Text, TextInput, Button } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Min 6 characters"),
});

type FormData = z.infer<typeof schema>;

export function LoginForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: FormData) => {
    console.log(data); // validated + typed
  };

  return (
    <View style={{ gap: 12, padding: 16 }}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            style={{ borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8 }}
          />
        )}
      />
      {errors.email && <Text style={{ color: "red" }}>{errors.email.message}</Text>}

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Password"
            secureTextEntry
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            style={{ borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8 }}
          />
        )}
      />
      {errors.password && (
        <Text style={{ color: "red" }}>{errors.password.message}</Text>
      )}

      <Button title="Log in" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}
```

**Roles**

| Piece | Job |
|---|---|
| **Zod** | Schema + validation rules + TypeScript types (`z.infer`) |
| **`zodResolver`** | Connects Zod → React Hook Form |
| **React Hook Form** | Form state, errors, submit — fewer re-renders than manual `useState` |

**Notes**

- Wire RN with `onChangeText={onChange}` (not web’s `onChange`).
- Alternative: **Formik** + Yup — older pattern; RHF + Zod is the usual modern choice.
- Docs: [react-hook-form.com](https://react-hook-form.com/) · [zod.dev](https://zod.dev/)

---

### 16. Splash Screen

Native launch screen. Configure image/color in `app.json` / config plugin; control hide timing in JS with `expo-splash-screen`.

```tsx
// app/_layout.tsx
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync(); // keep visible until ready
SplashScreen.setOptions({ duration: 1000, fade: true });

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // load fonts, tokens, initial data...
      } finally {
        setReady(true);
      }
    }
    prepare();
  }, []);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;
  return <Stack />;
}
```

```json
// app.json plugin example
{
  "plugins": [
    [
      "expo-splash-screen",
      {
        "backgroundColor": "#ffffff",
        "image": "./assets/images/splash-icon.png",
        "imageWidth": 200
      }
    ]
  ]
}
```

**Notes**

- Hide as soon as the first screen is ready — don’t block on slow network.
- Test splash on a **release build**; Expo Go doesn’t fully match production.

---

### 17. Multi-language (i18n)

Use `expo-localization` for device locale + a translation lib (`i18n-js`, Lingui, etc.).

```sh
npx expo install expo-localization i18n-js
```

```tsx
import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

const i18n = new I18n({
  en: { welcome: "Hello", login: "Log in" },
  ar: { welcome: "مرحبا", login: "تسجيل الدخول" },
});

i18n.locale = getLocales()[0]?.languageCode ?? "en";
i18n.enableFallback = true;

// in UI
<Text>{i18n.t("welcome")}</Text>
```

**RTL (Arabic / Hebrew)**

```tsx
import { I18nManager } from "react-native";

I18nManager.allowRTL(true);
I18nManager.forceRTL(true); // usually requires app reload
```

**Notes**

- Prefer translation keys (`welcome`) over hard-coded UI strings.
- Format dates/numbers with `Intl` APIs, not custom string hacks.
- Declare `supportedLocales` in the `expo-localization` config plugin for per-app language in system settings.
- Docs: [Localization](https://docs.expo.dev/guides/localization/)

---

### 18. Fonts & Icons

```tsx
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";

const [loaded] = useFonts({
  SpaceMono: require("@/assets/fonts/SpaceMono-Regular.ttf"),
});

if (!loaded) return null;

<Text style={{ fontFamily: "SpaceMono" }}>Hello</Text>
<Ionicons name="home" size={24} color="black" />
```

Often load fonts in root layout and keep splash visible until `loaded` is true.

---

### 19. Networking (fetch / API)

```tsx
useEffect(() => {
  async function load() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const json = await res.json();
    setUsers(json);
  }
  load();
}, []);
```

**Notes**

- Always handle loading + error UI.
- For real apps, don’t stop at raw `useEffect` + `fetch` — use a **server-state** library (next section).
- Never put secrets in the client app.

---

### 20. Server State / Caching Libraries

These cache API data, refetch in the background, and give you `isLoading` / `error` / `refetch`.  
They are **not** for UI state (modals, tabs) — use Zustand (or Context) for that.

#### Which is best?

| Library | Best when | Verdict for Expo / RN |
|---|---|---|
| **TanStack Query** | Most apps, APIs, lists, mutations | **Recommended default** |
| **SWR** | Small apps, simple GET caching | Good lightweight alternative |
| **RTK Query** | App already on Redux Toolkit | Use only if Redux is already chosen |

**Recommendation:** start with **TanStack Query**. Same mental model as React Query on the web, best docs/ecosystem, mutations + infinite scroll + offline patterns are mature. Pick SWR only if you want something smaller. Pick RTK Query only if the team already standardized on Redux.

---

#### A) TanStack Query (React Query) — preferred

```sh
npx expo install @tanstack/react-query
```

```tsx
// app/_layout.tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000, // 1 min — data stays "fresh"
      retry: 2,
    },
  },
});

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack />
    </QueryClientProvider>
  );
}
```

```tsx
// in a screen
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const { data, isLoading, error, refetch } = useQuery({
  queryKey: ["users"],
  queryFn: () => fetch("https://jsonplaceholder.typicode.com/users").then((r) => r.json()),
});

const queryClient = useQueryClient();
const mutation = useMutation({
  mutationFn: (body: { name: string }) =>
    fetch("/api/users", { method: "POST", body: JSON.stringify(body) }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
});
```

**Pros:** caching, retries, focus/reconnect refetch, mutations, infinite queries, Devtools, huge community.  
**Cons:** slightly more setup than SWR.  
**Docs:** [tanstack.com/query](https://tanstack.com/query)

---

#### B) SWR (Vercel)

```sh
npx expo install swr
```

```tsx
import { SWRConfig } from "swr";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

// root
<SWRConfig value={{ fetcher }}>
  <Stack />
</SWRConfig>

// screen
const { data, error, isLoading, mutate } = useSWR(
  "https://jsonplaceholder.typicode.com/users",
);
```

**Pros:** tiny API, great for read-heavy screens, stale-while-revalidate by default.  
**Cons:** weaker mutation/infinite-list story than TanStack; smaller RN-focused ecosystem.  
**Use when:** simple GET lists and you want minimal code.

---

#### C) RTK Query (Redux Toolkit)

```sh
npx expo install @reduxjs/toolkit react-redux
```

```tsx
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com/" }),
  endpoints: (build) => ({
    getUsers: build.query<unknown[], void>({ query: () => "users" }),
  }),
});

export const { useGetUsersQuery } = api;

const store = configureStore({
  reducer: { [api.reducerPath]: api.reducer },
  middleware: (gDM) => gDM().concat(api.middleware),
});

// root
<Provider store={store}>
  <Stack />
</Provider>

// screen
const { data, isLoading, error } = useGetUsersQuery();
```

**Pros:** typed endpoints, codegen-friendly, one store for server + client if you already live in Redux.  
**Cons:** heavier; overkill if you only need API caching.  
**Use when:** Redux Toolkit is already the app standard.

---

#### Quick mental model

```text
Server data (API)     → TanStack Query / SWR / RTK Query
Client UI state       → Zustand (or Context)
Secrets / auth token  → SecureStore
```

Don’t put API lists in Zustand “just because” — that’s what the query cache is for.

---

### 21. Local Storage

```tsx
// Simple key-value (install if needed)
import AsyncStorage from "@react-native-async-storage/async-storage";

await AsyncStorage.setItem("token", "abc");
const token = await AsyncStorage.getItem("token");
await AsyncStorage.removeItem("token");

// Sensitive data (tokens) → expo-secure-store instead
import * as SecureStore from "expo-secure-store";
await SecureStore.setItemAsync("token", "abc");
```

---

### 22. Linking / Deep Links

Expo Router gives every route a URL. Open external URLs with:

```tsx
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";

Linking.openURL("https://expo.dev");
WebBrowser.openBrowserAsync("https://expo.dev"); // in-app browser
```

---

### 23. Permissions & Device Features

Common Expo modules (install with `npx expo install ...`):

| Need | Package |
|---|---|
| Camera | `expo-camera` |
| Image picker | `expo-image-picker` |
| Location | `expo-location` |
| Notifications | `expo-notifications` |
| Haptics | `expo-haptics` |
| Clipboard | `expo-clipboard` |

Always request permission before using the API; handle “denied”.

---

### 24. Theme (light / dark)

```tsx
import { useColorScheme } from "react-native";

const scheme = useColorScheme(); // "light" | "dark" | null
const bg = scheme === "dark" ? "#000" : "#fff";
```

Share colors via a `theme/` folder (see `PROJECT_STRUCTURE.md`).

---

### Learning order suggestion

1. Navigation (tabs + stack + params)
2. Forms + KeyboardAvoidingView
3. Fetch + loading/error states → then **TanStack Query**
4. Splash + fonts
5. Storage / auth token
6. i18n (when you need a second language)
7. Permissions (camera, location, etc. as features need them)
