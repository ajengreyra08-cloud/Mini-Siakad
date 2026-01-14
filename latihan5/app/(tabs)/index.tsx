import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Page</Text>
      <Text style={styles.text}>Selamat datang di aplikasi React Native 💖</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/(tabs)/biodata")}
      >
        <Text style={styles.buttonText}>Lihat Biodata</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", color: "#ff4081", marginBottom: 10 },
  text: { fontSize: 16, color: "#555", textAlign: "center" },
  button: {
    marginTop: 20,
    backgroundColor: "#ff80ab",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});