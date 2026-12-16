import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function BannerPromo({
    judul = 'Tips Meracik Cepat',
    deskripsi = 'Pilih resep sesuai waktu luang dan tingkat kesulitan favoritmu.',
}) {
    return (
        <View style={styles.banner}>
            <View style={styles.ikonWadah}>
                <Ionicons name="restaurant" size={20} color={WARNA.utama} />
            </View>
            <View style={styles.teksWadah}>
                <Text style={styles.judul}>{judul}</Text>
                <Text style={styles.deskripsi}>{deskripsi}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    banner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: WARNA.utamaMuda,
        borderRadius: 12,
        padding: 12,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: WARNA.garis,
        gap: 10,
    },
    ikonWadah: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: WARNA.kartu,
        alignItems: 'center',
        justifyContent: 'center',
    },
    teksWadah: {
        flex: 1,
    },
    judul: {
        fontSize: 14,
        fontWeight: 'bold',
        color: WARNA.teks,
    },
    deskripsi: {
        fontSize: 12,
        color: WARNA.teksRedup,
        marginTop: 2,
    },
});
