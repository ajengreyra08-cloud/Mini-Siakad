import { StyleSheet, Text, View } from "react-native";

export default function BiodataScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Biodata</Text>
      <Text style={styles.text}>Nama: Ajeng Reyra Prameswari </Text>
      <Text style={styles.text}>NIM: 232505011</Text>
      <Text style={styles.text}>Kelas: SI-A</Text>
      <Text style={styles.text}>Hobi: Bermain Game </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", color: "#ff4081", marginBottom: 15 },
  text: { fontSize: 16, color: "#444", marginBottom: 5 },
});