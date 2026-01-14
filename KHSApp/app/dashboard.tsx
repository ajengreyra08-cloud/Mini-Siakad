import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const fotoAjeng = require("../assets/images/ajeng.jpeg");

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={fotoAjeng} style={styles.image} />
      <Text style={styles.title}>Selamat Datang Ajeng 💖</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/khs")}
      >
        <Text style={styles.buttonText}>Lihat KHS</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ff6b81" }]}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffe6eb",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ff4f7a",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#ff85a1",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
