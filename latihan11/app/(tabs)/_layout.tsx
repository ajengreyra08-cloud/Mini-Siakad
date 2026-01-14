// app/(tabs)/_layout.tsx
import { Stack } from "expo-router";

export default function TabsLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="list/index" options={{ title: "Cuaca" }} />
    </Stack>
  );
}
