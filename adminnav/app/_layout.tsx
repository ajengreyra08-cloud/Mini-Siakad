import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: { backgroundColor: "#f5a6c8" },
          headerTintColor: "#fff",
          drawerActiveBackgroundColor: "#fbcfe8",
          drawerActiveTintColor: "#c71585",
        }}
      >
        <Drawer.Screen
          name="dashboard"
          options={{ title: "Dashboard" }}
        />
        <Drawer.Screen
          name="produk"
          options={{ title: "Produk" }}
        />
        <Drawer.Screen
          name="laporan"
          options={{ title: "Laporan" }}
        />
        <Drawer.Screen
          name="pengguna"
          options={{ title: "Pengguna" }}
        />
        <Drawer.Screen
          name="pengaturan"
          options={{ title: "Pengaturan" }}
        />
        <Drawer.Screen
          name="bantuan"
          options={{ title: "Bantuan" }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}