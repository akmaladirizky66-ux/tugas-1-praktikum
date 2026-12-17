import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import KartuResep from '@/components/KartuResep';
import BannerPromo from '@/components/BannerPromo';
import LayarStatus from '@/components/LayarStatus';
import { ambilDaftarResep } from '@/lib/api';
import { WARNA } from '@/constants/warna';

export default function Beranda() {
  const router = useRouter();
  const [daftarResep, setDaftarResep] = useState([]);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [pesanGagal, setPesanGagal] = useState('');
  const [percobaanMuat, setPercobaanMuat] = useState(0);
  const [kataPencarian, setKataPencarian] = useState('');
  const [resepTersimpan, setResepTersimpan] = useState([]);

  useEffect(() => {
    let masihAktif = true;

    async function muatResep() {
      setSedangMemuat(true);
      setPesanGagal('');

      try {
        const resep = await ambilDaftarResep();
        if (masihAktif) {
          setDaftarResep(resep);
        }
      } catch (error) {
        if (masihAktif) {
          setPesanGagal(error.message || 'Terjadi kesalahan saat memuat resep.');
        }
      } finally {
        if (masihAktif) {
          setSedangMemuat(false);
        }
      }
    }

    muatResep();
    return () => {
      masihAktif = false;
    };
  }, [percobaanMuat]);

  const daftarKategori = [...new Set(daftarResep.map((item) => item.cuisine))];
  const kata = kataPencarian.trim().toLowerCase();
  const resepTampil = daftarResep.filter((resep) => (
    resep.name.toLowerCase().includes(kata)
    || resep.cuisine.toLowerCase().includes(kata)
  ));

  if (sedangMemuat) {
    return (
      <LayarStatus
        memuat
        judul="Memuat resep"
        deskripsi="Mohon tunggu, kami sedang mengambil data resep."
      />
    );
  }

  if (pesanGagal) {
    return (
      <LayarStatus
        judul="Resep gagal dimuat"
        deskripsi={pesanGagal}
        onCobaLagi={() => setPercobaanMuat((percobaan) => percobaan + 1)}
      />
    );
  }

  const ubahPenanda = (id) => {
    setResepTersimpan((tersimpan) => (
      tersimpan.includes(id)
        ? tersimpan.filter((resepId) => resepId !== id)
        : [...tersimpan, id]
    ));
  };

  const header = (
    <View>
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

      <View style={styles.wadahPencarian}>
        <Ionicons name="search" size={20} color={WARNA.teksRedup} />
        <TextInput
          accessibilityLabel="Cari resep berdasarkan nama atau asal masakan"
          style={styles.inputPencarian}
          placeholder="Cari nama resep atau asal masakan"
          placeholderTextColor={WARNA.teksRedup}
          value={kataPencarian}
          onChangeText={setKataPencarian}
          returnKeyType="search"
        />
      </View>
      <Text style={styles.jumlahHasil}>{resepTampil.length} resep ditemukan</Text>
    </View>
  );

  return (
    <FlatList
      style={styles.layar}
      contentContainerStyle={styles.konten}
      data={resepTampil}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      columnWrapperStyle={styles.barisGrid}
      ListHeaderComponent={header}
      ListEmptyComponent={(
        <View style={styles.kosong}>
          <Text style={styles.judulKosong}>Resep tidak ditemukan</Text>
          <Text style={styles.teksKosong}>Coba kata kunci nama atau asal masakan lain.</Text>
        </View>
      )}
      renderItem={({ item }) => (
        <KartuResep
          resep={item}
          tersimpan={resepTersimpan.includes(item.id)}
          onTekanPenanda={ubahPenanda}
          onTekanKartu={() => router.push(`/${item.id}`)}
        />
      )}
    />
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
  barisGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
