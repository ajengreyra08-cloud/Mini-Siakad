import { View, Text, StyleSheet } from 'react-native';

export default function Pengguna() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manajemen Pengguna</Text>
      <Text>Atur data pengguna, role, dan akses di sini.</Text>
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