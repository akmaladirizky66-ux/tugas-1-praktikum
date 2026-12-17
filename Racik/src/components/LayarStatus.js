import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';

export default function LayarStatus({
  memuat = false,
  judul,
  deskripsi,
  onCobaLagi,
}) {
  return (
    <View style={styles.layar}>
      {memuat ? (
        <ActivityIndicator size="large" color={WARNA.utama} />
      ) : null}
      <Text style={styles.judul}>{judul}</Text>
      <Text style={styles.deskripsi}>{deskripsi}</Text>
      {!memuat && onCobaLagi ? (
        <Pressable
          accessibilityRole="button"
          onPress={onCobaLagi}
          style={({ pressed }) => [styles.tombol, pressed && styles.tombolDitekan]}
        >
          <Text style={styles.teksTombol}>Coba Lagi</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: WARNA.latar,
  },
  judul: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: 'bold',
    color: WARNA.teks,
    textAlign: 'center',
  },
  deskripsi: {
    marginTop: 6,
    color: WARNA.teksRedup,
    textAlign: 'center',
  },
  tombol: {
    marginTop: 18,
    borderRadius: 10,
    backgroundColor: WARNA.utama,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  tombolDitekan: {
    opacity: 0.8,
  },
  teksTombol: {
    color: WARNA.kartu,
    fontWeight: 'bold',
  },
});
