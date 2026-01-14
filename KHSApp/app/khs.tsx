import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Khs() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // Dummy data KHS
    const jsonData = [
      { kode: "IF101", nama: "Pemrograman Mobile", nilai_angka: 3.7, nilai_huruf: "A" },
      { kode: "IF102", nama: "Basis Data", nilai_angka: 3.4, nilai_huruf: "B+" },
      { kode: "IF103", nama: "Struktur Data", nilai_angka: 3.6, nilai_huruf: "A-" },
      { kode: "IF104", nama: "Kalkulus", nilai_angka: 3.2, nilai_huruf: "B+" },
    ];

    setData(jsonData);
  }, []);

  // Fungsi hitung IP
  const hitungIP = () => {
    if (!data || data.length === 0) return "0.00"; // hindari error
    const total = data.reduce((sum, mk) => sum + (mk.nilai_angka || 0), 0);
    return (total / data.length).toFixed(2);
  };

  // ✅ FIX di sini
  const ip = parseFloat(hitungIP() || "0"); // kasih nilai default
  const pesan =
    ip >= 3.5
      ? "🎉 Selamat, kamu Cumlaude! Pertahankan!"
      : "💪 Terus semangat, kamu pasti bisa!";
  const warna = ip >= 3.5 ? "#D4EDDA" : "#FFF3CD";

  return (
    <View style={[styles.container, { backgroundColor: warna }]}>
      <Text style={styles.title}>Kartu Hasil Studi (KHS)</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.kode}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{item.kode}</Text>
            <Text style={styles.cell}>{item.nama}</Text>
            <Text style={styles.cell}>{item.nilai_huruf}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: "center" }}>Tidak ada data KHS</Text>}
      />

      <Text style={styles.ip}>IP: {ip}</Text>
      <Text style={styles.pesan}>{pesan}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  cell: { width: "30%", textAlign: "center" },
  ip: { fontSize: 20, marginTop: 20, fontWeight: "bold" },
  pesan: { marginTop: 10, fontSize: 16, textAlign: "center" },
});
