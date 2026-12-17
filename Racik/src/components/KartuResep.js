import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuResep({ resep, tersimpan, onTekanPenanda, onTekanKartu }) {
    const totalWaktu = resep.prepTimeMinutes + resep.cookTimeMinutes;

    return (
        <View style={styles.kartu}>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Lihat detail ${resep.name}`}
                onPress={onTekanKartu}
                style={styles.kontenKartu}
            >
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
            </Pressable>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={tersimpan ? `Hapus ${resep.name} dari resep tersimpan` : `Simpan ${resep.name}`}
                accessibilityState={{ selected: tersimpan }}
                onPress={() => onTekanPenanda(resep.id)}
                style={styles.tombolPenanda}
                hitSlop={8}
            >
                <Ionicons
                    name={tersimpan ? 'bookmark' : 'bookmark-outline'}
                    size={20}
                    color={tersimpan ? WARNA.utama : WARNA.teks}
                />
            </Pressable>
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
        position: 'relative',
    },
    kontenKartu: {
        flex: 1,
    },
    wadahGambar: {
        width: '100%',
        height: 115,
        backgroundColor: WARNA.latarGambar,
        overflow: 'hidden',
        position: 'relative',
    },
    tombolPenanda: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 1,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: WARNA.kartu,
        alignItems: 'center',
        justifyContent: 'center',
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
