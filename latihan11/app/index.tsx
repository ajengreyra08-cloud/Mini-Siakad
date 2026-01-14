// app/index.tsx
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/list/index");
    }, 3000); // tampil 3 detik

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selamat Datang di MMC Clinic</Text>
      <ActivityIndicator size="large" color="#2E86C1" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAF2F8",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2E86C1",
  },
});
