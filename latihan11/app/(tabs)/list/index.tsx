// app/(tabs)/weather/index.tsx
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

interface Cuaca {
  temperature: string;
  wind: string;
  description: string;
}

export default function WeatherScreen() {
  const [data, setData] = useState<Cuaca | null>(null);
  const [loading, setLoading] = useState(true);
  const kota = "bandung"; // 🔁 ubah sesuai lokasi kamu

  const getWeather = async () => {
    try {
      const response = await fetch(`https://goweather.herokuapp.com/weather/${kota}`);
      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error("Gagal mengambil data cuaca:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#2E86C1" />
      ) : data ? (
        <View style={styles.card}>
          <Text style={styles.title}>Cuaca di {kota.toUpperCase()}</Text>
          <Text style={styles.info}>🌡️ Suhu: {data.temperature}</Text>
          <Text style={styles.info}>💨 Angin: {data.wind}</Text>
          <Text style={styles.info}>☁️ Deskripsi: {data.description}</Text>
        </View>
      ) : (
        <Text style={{ color: "red" }}>Tidak ada data cuaca</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  card: {
    backgroundColor: "#EAF2F8",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3,
  },
  title: { fontSize: 20, fontWeight: "bold", color: "#2E86C1", marginBottom: 10 },
  info: { fontSize: 16, marginVertical: 4 },
});
