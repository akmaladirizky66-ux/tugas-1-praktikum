import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import KartuResep from '@/components/KartuResep';
import LayarStatus from '@/components/LayarStatus';
import { ambilDetailResep, ambilResepDenganTag } from '@/lib/api';
import { WARNA } from '@/constants/warna';

export default function DetailResep() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [resep, setResep] = useState(null);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [pesanGagal, setPesanGagal] = useState('');
  const [percobaanMuat, setPercobaanMuat] = useState(0);
  const [resepTerkait, setResepTerkait] = useState([]);
  const [sedangMemuatTerkait, setSedangMemuatTerkait] = useState(false);
  const [pesanGagalTerkait, setPesanGagalTerkait] = useState('');
  const [percobaanTerkait, setPercobaanTerkait] = useState(0);
  const [resepTersimpan, setResepTersimpan] = useState([]);
  const tagUtama = resep?.tags?.[0];

  useEffect(() => {
    let masihAktif = true;

    async function muatDetail() {
      setSedangMemuat(true);
      setPesanGagal('');

      try {
        const data = await ambilDetailResep(id);
        if (masihAktif) {
          setResep(data);
        }
      } catch (error) {
        if (masihAktif) {
          setPesanGagal(error.message || 'Terjadi kesalahan saat memuat detail resep.');
        }
      } finally {
        if (masihAktif) {
          setSedangMemuat(false);
        }
      }
    }

    muatDetail();
    return () => {
      masihAktif = false;
    };
  }, [id, percobaanMuat]);

  useEffect(() => {
    if (!tagUtama) {
      setResepTerkait([]);
      setPesanGagalTerkait('');
      setSedangMemuatTerkait(false);
      return undefined;
    }

    let masihAktif = true;

    async function muatResepTerkait() {
      setSedangMemuatTerkait(true);
      setPesanGagalTerkait('');

      try {
        const data = await ambilResepDenganTag(tagUtama);
        if (masihAktif) {
          setResepTerkait(data.filter((item) => item.id !== resep.id));
        }
      } catch (error) {
        if (masihAktif) {
          setPesanGagalTerkait(error.message || 'Resep terkait gagal dimuat.');
        }
      } finally {
        if (masihAktif) {
          setSedangMemuatTerkait(false);
        }
      }
    }

    muatResepTerkait();
    return () => {
      masihAktif = false;
    };
  }, [tagUtama, resep?.id, percobaanTerkait]);

  const ubahPenandaTerkait = (idResep) => {
    setResepTersimpan((tersimpan) => (
      tersimpan.includes(idResep)
        ? tersimpan.filter((resepId) => resepId !== idResep)
        : [...tersimpan, idResep]
    ));
  };

  if (sedangMemuat) {
    return (
      <>
        <Stack.Screen options={{ title: 'Detail Resep' }} />
        <LayarStatus
          memuat
          judul="Memuat detail resep"
          deskripsi="Mohon tunggu sebentar."
        />
      </>
    );
  }

  if (pesanGagal || !resep) {
    return (
      <>
        <Stack.Screen options={{ title: 'Detail Resep' }} />
        <LayarStatus
          judul="Detail resep gagal dimuat"
          deskripsi={pesanGagal || 'Resep tidak ditemukan.'}
          onCobaLagi={() => setPercobaanMuat((percobaan) => percobaan + 1)}
        />
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: resep.name }} />
      <ScrollView contentContainerStyle={styles.konten}>
        <Image source={{ uri: resep.image }} style={styles.gambar} resizeMode="cover" />
        <Text style={styles.judul}>{resep.name}</Text>
        <Text style={styles.asal}>{resep.cuisine}</Text>

        <View style={styles.ringkasan}>
          <View style={styles.itemRingkasan}>
            <Text style={styles.labelRingkasan}>Kesulitan</Text>
            <Text style={styles.nilaiRingkasan}>{resep.difficulty}</Text>
          </View>
          <View style={styles.itemRingkasan}>
            <Text style={styles.labelRingkasan}>Porsi</Text>
            <Text style={styles.nilaiRingkasan}>{resep.servings}</Text>
          </View>
          <View style={styles.itemRingkasan}>
            <Text style={styles.labelRingkasan}>Kalori / porsi</Text>
            <Text style={styles.nilaiRingkasan}>{resep.caloriesPerServing}</Text>
          </View>
        </View>

        <View style={styles.bagian}>
          <Text style={styles.judulBagian}>Bahan-bahan</Text>
          {resep.ingredients.map((bahan, index) => (
            <Text key={`${index}-${bahan}`} style={styles.barisDaftar}>
              • {bahan}
            </Text>
          ))}
        </View>

        <View style={styles.bagian}>
          <Text style={styles.judulBagian}>Langkah memasak</Text>
          {resep.instructions.map((langkah, index) => (
            <View key={`${index}-${langkah}`} style={styles.barisLangkah}>
              <Text style={styles.nomorLangkah}>{index + 1}.</Text>
              <Text style={styles.teksLangkah}>{langkah}</Text>
            </View>
          ))}
        </View>

        {tagUtama ? (
          <View style={styles.bagian}>
            <Text style={styles.judulBagian}>Resep lainnya dengan tag {tagUtama}</Text>
            {sedangMemuatTerkait ? (
              <ActivityIndicator color={WARNA.utama} />
            ) : null}
            {pesanGagalTerkait ? (
              <View style={styles.gagalTerkait}>
                <Text style={styles.teksGagalTerkait}>{pesanGagalTerkait}</Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setPercobaanTerkait((percobaan) => percobaan + 1)}
                  style={styles.tombolCobaLagi}
                >
                  <Text style={styles.teksTombolCobaLagi}>Coba Lagi</Text>
                </Pressable>
              </View>
            ) : null}
            {!sedangMemuatTerkait && !pesanGagalTerkait && resepTerkait.length === 0 ? (
              <Text style={styles.teksKosongTerkait}>Belum ada resep lain dengan tag ini.</Text>
            ) : null}
            <View style={styles.gridResepTerkait}>
              {resepTerkait.map((item) => (
                <KartuResep
                  key={item.id}
                  resep={item}
                  tersimpan={resepTersimpan.includes(item.id)}
                  onTekanPenanda={ubahPenandaTerkait}
                  onTekanKartu={() => router.push(`/${item.id}`)}
                />
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  konten: {
    padding: 16,
    paddingBottom: 32,
  },
  gambar: {
    width: '100%',
    height: 230,
    borderRadius: 14,
    backgroundColor: WARNA.latarGambar,
  },
  judul: {
    marginTop: 16,
    fontSize: 24,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  asal: {
    marginTop: 4,
    fontSize: 15,
    color: WARNA.teksRedup,
  },
  ringkasan: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  itemRingkasan: {
    flex: 1,
    alignItems: 'center',
  },
  labelRingkasan: {
    fontSize: 12,
    color: WARNA.teksRedup,
    textAlign: 'center',
  },
  nilaiRingkasan: {
    marginTop: 5,
    fontSize: 15,
    fontWeight: 'bold',
    color: WARNA.teks,
    textAlign: 'center',
  },
  bagian: {
    marginTop: 22,
  },
  gridResepTerkait: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  gagalTerkait: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  teksGagalTerkait: {
    color: WARNA.teksRedup,
    textAlign: 'center',
  },
  tombolCobaLagi: {
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: WARNA.utama,
  },
  teksTombolCobaLagi: {
    color: WARNA.kartu,
    fontWeight: 'bold',
  },
  teksKosongTerkait: {
    color: WARNA.teksRedup,
  },
  judulBagian: {
    marginBottom: 10,
    fontSize: 19,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  barisDaftar: {
    marginBottom: 8,
    fontSize: 15,
    lineHeight: 22,
    color: WARNA.teks,
  },
  barisLangkah: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  nomorLangkah: {
    width: 28,
    fontSize: 15,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  teksLangkah: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: WARNA.teks,
  },
});
