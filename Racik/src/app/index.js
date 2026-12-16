import { ScrollView, StyleSheet, Text, View } from 'react-native';
import KartuResep from '@/components/KartuResep';
import { DAFTAR_RESEP } from '@/data/resep';
import { WARNA } from '@/constants/warna';

export default function Beranda() {
  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.konten}>
      <Text style={styles.sapaan}>Halo, siap meracik hari ini?</Text>
      <Text style={styles.judul}>Racik</Text>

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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
