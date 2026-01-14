import { Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>
      <Text style={styles.text}>Email: ajengreyra08@gmail.com</Text>
      <Text style={styles.text}>Instagram: @ajjengry_</Text>
      <TouchableOpacity
        onPress={() => Linking.openURL("mailto:ajengreyra08@gmail.com")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Kirim Email</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", color: "#ff4081", marginBottom: 15 },
  text: { fontSize: 16, color: "#444", marginBottom: 5 },
  button: {
    marginTop: 15,
    backgroundColor: "#ff80ab",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});