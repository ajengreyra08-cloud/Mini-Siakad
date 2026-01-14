// app/login.tsx
import { useRouter } from "expo-router"; // ✅ ini cara navigasi di Expo Router
import { getApps, initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// === Konfigurasi Firebase ===
const firebaseConfig = {
  apiKey: "AIzaSyCPYQ2AjtcStnrEULwCuyKcHQPF28_h4RY",
  authDomain: "khsapp-e38ad.firebaseapp.com",
  projectId: "khsapp-e38ad",
  storageBucket: "khsapp-e38ad.firebasestorage.app",
  messagingSenderId: "934567887487",
  appId: "1:934567887487:web:334a7fdc32b7cd5201354a",
  measurementId: "G-5LCV4BLRY9",
};

// ✅ Pastikan Firebase tidak diinisialisasi dua kali
if (getApps().length === 0) {
  initializeApp(firebaseConfig);
}
const auth = getAuth();

export default function Login() {
  const router = useRouter(); // ✅ ganti navigation dengan router
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Isi semua data terlebih dahulu!");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      Alert.alert("Sukses", "Login berhasil!");
      router.push("/dashboard"); // ✅ arahkan ke dashboard.tsx
    } catch (error: any) {
      console.error(error);
      Alert.alert("Login Gagal", "Email atau Password salah.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login ke KHSApp 💖</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={styles.link}>Belum punya akun? Daftar</Text>
      </TouchableOpacity>
    </View>
  );
}

// === Styling ===
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFE4F2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginVertical: 8,
  },
  button: {
    backgroundColor: "#FF8EC7",
    padding: 12,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  link: { marginTop: 15, color: "#FF5FA2" },
});
