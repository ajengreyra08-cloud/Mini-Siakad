import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.name}>Ajeng Reyra Prameswari</Text>
        <Text style={styles.job}>Sistem Informasi</Text>
      </View>

      {/* Foto Center */}
      <View style={styles.photoContainer}>
        <Image
          source={require("../../assets/images/Fotoku.jpeg")}
          style={styles.photo}
        />
      </View>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={() => alert("Hire Me clicked!")}>
          <Text style={styles.buttonText}>Hire Me!</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => alert("My Contact clicked!")}>
          <Text style={styles.buttonText}>My Contact</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => alert("More About clicked!")}>
          <Text style={styles.buttonText}>More About...</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "space-between",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: "center",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#003366",
  },
  job: {
    fontSize: 18,
    color: "#336699",
    marginTop: 4,
  },
  photoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  photo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    borderColor: "#336699",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  button: {
    backgroundColor: "#336699",
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});