import { View, Text, StyleSheet } from 'react-native';

export default function Pengaturan() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pengaturan Sistem</Text>
      <Text>Sesuaikan konfigurasi aplikasi di sini.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff0f6',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e91e63',
    marginBottom: 10,
  },
});