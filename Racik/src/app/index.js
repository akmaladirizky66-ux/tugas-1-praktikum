import { ScrollView, StyleSheet, Text, View } from 'react-native';
import KartuResep from '@/components/KartuResep';
import BannerPromo from '@/components/BannerPromo';
import { DAFTAR_RESEP } from '@/data/resep';
import { WARNA } from '@/constants/warna';

export default function Beranda() {
  const daftarKategori = [...new Set(DAFTAR_RESEP.map((item) => item.cuisine))];

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.konten}>
      <Text style={styles.sapaan}>Halo, siap meracik hari ini?</Text>
      <Text style={styles.judul}>Racik</Text>

      <BannerPromo />

      <View style={styles.wadahKategori}>
        {daftarKategori.map((kategori) => (
          <View key={kategori} style={styles.chipKategori}>
            <Text style={styles.teksKategori}>{kategori}</Text>
          </View>
        ))}
      </View>

      <View style={styles.grid}>
        {DAFTAR_RESEP.map((item) => (
          <KartuResep key={item.id} resep={item} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  konten: {
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
    marginBottom: 2,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginBottom: 14,
  },
  wadahKategori: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  chipKategori: {
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  teksKategori: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.utama,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
