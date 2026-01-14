import { StyleSheet, Text, View } from 'react-native';

export default function Produk() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kelola Produk</Text>
      <Text>Di sini admin dapat menambah, mengedit, dan menghapus produk.</Text>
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