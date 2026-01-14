// app/register.tsx
import { useRouter } from "expo-router";
import { getApps, initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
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

// ✅ Pastikan Firebase tidak double init
if (getApps().length === 0) {
  initializeApp(firebaseConfig);
}
const auth = getAuth();

export default function Register() {
  const router = useRouter(); // ✅ Ganti navigation dengan router
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "Semua data wajib diisi!");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Password dan konfirmasi tidak sama!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      Alert.alert("Sukses", "Akun berhasil dibuat!");
      router.push("/login"); // ✅ Arahkan ke login setelah register
    } catch (error: any) {
      console.error(error);
      Alert.alert("Gagal", error.message || "Gagal membuat akun.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Akun KHSApp 💖</Text>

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

      <TextInput
        style={styles.input}
        placeholder="Konfirmasi Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Daftar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.link}>Sudah punya akun? Login</Text>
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
