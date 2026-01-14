import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const jsonData = {
      status: "success",
      data: [
        { id: "1318", nama: "FADLLIKAL AZHIIM S", kelas: "S1-SI-A-P-SM5-20241", points: "150363" },
        { id: "1536", nama: "RIFKI FAUZI", kelas: "S1-SI-B-P-SM5-20241", points: "1175416" },
        { id: "1362", nama: "MARSYAH FAJAR M", kelas: "S1-SI-B-P-SM5-20241", points: "2807778" },
        { id: "1332", nama: "IBADINA NUR ISLAM", kelas: "S1-SI-A-P-SM5-20241", points: "1758222" },
        { id: "1525", nama: "OKTA ADITYA PRATAMA", kelas: "S1-SI-B-P-SM5-20241", points: "2904797" },
        { id: "1440", nama: "TRIANDINI DIMASPUTRI", kelas: "S1-SI-B-P-SM5-20241", points: "3193727" },
        { id: "1319", nama: "DEDEN YUDHA PRANAJAYA", kelas: "S1-SI-A-P-SM5-20241", points: "1706844" },
        { id: "1452", nama: "MUHAMMAD SATRIA N", kelas: "S1-SI-B-P-SM5-20241", points: "1657470" },
        { id: "1335", nama: "BAYU PRTAMA", kelas: "S1-SI-A-P-SM5-20241", points: "3002443" },
        { id: "1337", nama: "DIVA APRILLIA", kelas: "S1-SI-A-P-SM5-20241", points: "2930995" },
      ],
    };
    setData(jsonData.data);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 Leaderboard Mahasiswa</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text style={styles.nomor}>{index + 1}.</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.nama}>{item.nama}</Text>
              <Text style={styles.detail}>Kelas: {item.kelas}</Text>
              <Text style={styles.detail}>Points: {item.points}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  card: { flexDirection: "row", backgroundColor: "#f3f3f3", padding: 10, marginBottom: 10, borderRadius: 8 },
  nomor: { fontSize: 18, fontWeight: "bold", marginRight: 10 },
  nama: { fontSize: 16, fontWeight: "600" },
  detail: { fontSize: 14, color: "gray" },
});
