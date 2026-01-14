import * as Location from "expo-location";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  const [coords, setCoords] = useState<any>(null);
  const [address, setAddress] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Izin lokasi ditolak!");
        return;
      }

      await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 2000,
          distanceInterval: 1,
        },
        async (loc) => {
          const c = loc.coords;
          setCoords(c);

          const geo = await Location.reverseGeocodeAsync({
            latitude: c.latitude,
            longitude: c.longitude,
          });

          if (geo.length > 0) setAddress(geo[0]);
        }
      );
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📍 Realtime Location</Text>

      <View style={styles.card}>
        {errorMsg ? (
          <Text style={styles.error}>{errorMsg}</Text>
        ) : !coords ? (
          <Text style={styles.loading}>Mengambil lokasi...</Text>
        ) : (
          <>
            {/* Koordinat */}
            <Text style={styles.title}>Koordinat GPS</Text>
            <Text style={styles.value}>
              Latitude: {coords.latitude}
              {"\n"}
              Longitude: {coords.longitude}
            </Text>

            {/* Alamat Lengkap */}
            {address && (
              <>
                <View style={styles.separator} />

                <Text style={styles.title}>Alamat Lengkap</Text>
                <Text style={styles.address}>
                  {address.name ? `${address.name}\n` : ""}
                  {address.street ? `${address.street}\n` : ""}
                  {address.district ? `${address.district}\n` : ""}
                  {address.city ? `${address.city}\n` : ""}
                  {address.region ? `${address.region}\n` : ""}
                  {address.country}
                </Text>
              </>
            )}
          </>
        )}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F6FF",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    color: "#1E3A8A",
  },
  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    color: "#1F2937",
  },
  value: {
    fontSize: 16,
    marginBottom: 12,
    lineHeight: 22,
    color: "#374151",
  },
  address: {
    fontSize: 16,
    lineHeight: 22,
    color: "#111827",
    fontWeight: "500",
  },
  separator: {
    width: "100%",
    height: 1.5,
    backgroundColor: "#E5E7EB",
    marginVertical: 12,
  },
  loading: {
    fontSize: 16,
    textAlign: "center",
    color: "#6B7280",
  },
  error: {
    fontSize: 16,
    textAlign: "center",
    color: "red",
  },
});
