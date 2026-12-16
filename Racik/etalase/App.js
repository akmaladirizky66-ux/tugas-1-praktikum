import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { DAFTAR_KONTAK } from '../src/data/kontak';

const WARNA = {
  latar: '#F5F6FA',
  kartu: '#FFFFFF',
  teks: '#1F2937',
  teksRedup: '#6B7280',
  garis: '#E5E7EB',
  penting: '#F59E0B',
};

export default function App() {
  const [kataPencarian, setKataPencarian] = useState('');
  const [kontakPenting, setKontakPenting] = useState([]);
  const kata = kataPencarian.trim().toLowerCase();
  const kontakTampil = DAFTAR_KONTAK.filter((kontak) => (
    kontak.firstName.toLowerCase().includes(kata)
    || kontak.lastName.toLowerCase().includes(kata)
  ));

  const ubahPenanda = (id) => {
    setKontakPenting((penting) => (
      penting.includes(id)
        ? penting.filter((kontakId) => kontakId !== id)
        : [...penting, id]
    ));
  };

  const header = (
    <View>
      <Text style={styles.judul}>Relasi</Text>
      <Text style={styles.deskripsi}>Temukan dan tandai kontak pentingmu.</Text>
      <View style={styles.wadahPencarian}>
        <Ionicons name="search" size={20} color={WARNA.teksRedup} />
        <TextInput
          accessibilityLabel="Cari kontak berdasarkan nama depan atau nama belakang"
          style={styles.inputPencarian}
          placeholder="Cari nama depan atau belakang"
          placeholderTextColor={WARNA.teksRedup}
          value={kataPencarian}
          onChangeText={setKataPencarian}
          returnKeyType="search"
        />
      </View>
      <Text style={styles.jumlahHasil}>{kontakTampil.length} kontak ditemukan</Text>
    </View>
  );

  return (
    <View style={styles.layar}>
      <StatusBar style="dark" />
      <FlatList
        contentContainerStyle={styles.konten}
        data={kontakTampil}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        ListEmptyComponent={(
          <View style={styles.kosong}>
            <Text style={styles.judulKosong}>Kontak tidak ditemukan</Text>
            <Text style={styles.teksKosong}>Coba kata kunci nama depan atau nama belakang lain.</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const ditandai = kontakPenting.includes(item.id);

          return (
            <View style={styles.kartu}>
              <Image source={{ uri: item.image }} style={styles.avatar} />
              <View style={styles.infoKontak}>
                <Text style={styles.nama} numberOfLines={1}>
                  {item.firstName} {item.lastName}
                </Text>
                <Text style={styles.email} numberOfLines={1}>{item.email}</Text>
                <Text style={styles.detail} numberOfLines={1}>
                  {item.company.title} · {item.address.city}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={ditandai ? `Hapus ${item.firstName} ${item.lastName} dari kontak penting` : `Tandai ${item.firstName} ${item.lastName} sebagai kontak penting`}
                accessibilityState={{ selected: ditandai }}
                onPress={() => ubahPenanda(item.id)}
                style={styles.tombolPenanda}
                hitSlop={8}
              >
                <Ionicons
                  name={ditandai ? 'star' : 'star-outline'}
                  size={24}
                  color={ditandai ? WARNA.penting : WARNA.teksRedup}
                />
              </Pressable>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  konten: {
    flexGrow: 1,
    padding: 16,
  },
  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  deskripsi: {
    color: WARNA.teksRedup,
    marginTop: 4,
    marginBottom: 16,
  },
  wadahPencarian: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  inputPencarian: {
    flex: 1,
    minHeight: 44,
    color: WARNA.teks,
  },
  jumlahHasil: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginBottom: 12,
  },
  kartu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: WARNA.latar,
  },
  infoKontak: {
    flex: 1,
  },
  nama: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  email: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 3,
  },
  detail: {
    fontSize: 12,
    color: WARNA.teksRedup,
    marginTop: 3,
  },
  tombolPenanda: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kosong: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 16,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginBottom: 6,
  },
  teksKosong: {
    color: WARNA.teksRedup,
    textAlign: 'center',
  },
});
