import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuResep({ resep }) {
    const totalWaktu = resep.prepTimeMinutes + resep.cookTimeMinutes;

    return (
        <View style={styles.kartu}>
            <View style={styles.wadahGambar}>
                <Image
                    source={{ uri: resep.image }}
                    style={styles.gambar}
                    resizeMode="cover"
                />
            </View>

            <View style={styles.isi}>
                <Text style={styles.nama} numberOfLines={2}>
                    {resep.name}
                </Text>

                <Text style={styles.meta}>
                    {resep.cuisine} • {resep.difficulty}
                </Text>

                <View style={styles.barisBawah}>
                    <View style={styles.itemInfo}>
                        <Ionicons name="time-outline" size={14} color={WARNA.teksRedup} />
                        <Text style={styles.teksInfo}>{totalWaktu} mnt</Text>
                    </View>

                    <View style={styles.itemInfo}>
                        <Ionicons name="star" size={14} color={WARNA.bintang} />
                        <Text style={styles.rating}>{resep.rating}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    kartu: {
        width: '48%',
        backgroundColor: WARNA.kartu,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: WARNA.garis,
        overflow: 'hidden',
        marginBottom: 12,
    },
    wadahGambar: {
        width: '100%',
        height: 115,
        backgroundColor: WARNA.latarGambar,
        overflow: 'hidden',
    },
    gambar: {
        width: '100%',
        height: '100%',
    },
    isi: {
        padding: 10,
    },
    nama: {
        fontSize: 14,
        fontWeight: 'bold',
        color: WARNA.teks,
        minHeight: 36,
    },
    meta: {
        fontSize: 12,
        color: WARNA.teksRedup,
        marginTop: 4,
    },
    barisBawah: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    itemInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    teksInfo: {
        fontSize: 12,
        color: WARNA.teksRedup,
    },
    rating: {
        fontSize: 12,
        fontWeight: '600',
        color: WARNA.teks,
    },
});
