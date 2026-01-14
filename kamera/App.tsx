import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Memeriksa izin...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Izin kamera diperlukan</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.text}>Izinkan Kamera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Kamera */}
      <CameraView style={styles.camera} facing={facing}>

        {/* TEKS DI ATAS KAMERA */}
        <View style={styles.textOverlay}>
          <Text style={styles.overlayText}>Ini Kamera Expo Go</Text>
        </View>

      </CameraView>

      {/* Tombol Flip */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setFacing(facing === "back" ? "front" : "back")}
        >
          <Text style={styles.text}>Flip Camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },

  textOverlay: {
    position: "absolute",
    top: 40,
    width: "100%",
    alignItems: "center",
  },

  overlayText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textShadowColor: "black",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  footer: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    justifyContent: "center",
    flexDirection: "row",
  },

  button: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
  },

  text: { fontWeight: "bold" },
});
 