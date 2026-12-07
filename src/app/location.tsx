
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Location from "expo-location";

export default function LocationScreen() {
  const [loading, setLoading] = useState(false);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);

  // Fungsi untuk mengambil lokasi pengguna
  async function ambilLokasi() {
    try {
      setLoading(true);

      // Meminta izin akses lokasi
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        Alert.alert(
          "Izin Lokasi Ditolak",
          "Izinkan KosFinder mengakses lokasi melalui pengaturan perangkat."
        );
        return;
      }

      // Mengambil koordinat lokasi saat ini
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLatitude(position.coords.latitude);
      setLongitude(position.coords.longitude);
      setAccuracy(position.coords.accuracy);
    } catch (error) {
      console.log("Location error:", error);

      Alert.alert(
        "Gagal Mengambil Lokasi",
        "Pastikan GPS perangkat aktif dan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lokasi Saya</Text>

      <Text style={styles.description}>
        Gunakan lokasi perangkat untuk mengetahui posisi kamu
        saat mencari kos.
      </Text>

      <View style={styles.locationCard}>
        <Text style={styles.cardTitle}>
          Koordinat Perangkat
        </Text>

        {latitude !== null && longitude !== null ? (
          <>
            <Text style={styles.coordinateLabel}>
              Latitude
            </Text>

            <Text style={styles.coordinate}>
              {latitude.toFixed(6)}
            </Text>

            <Text style={styles.coordinateLabel}>
              Longitude
            </Text>

            <Text style={styles.coordinate}>
              {longitude.toFixed(6)}
            </Text>

            {accuracy !== null && (
              <Text style={styles.accuracy}>
                Akurasi sekitar {accuracy.toFixed(1)} meter
              </Text>
            )}
          </>
        ) : (
          <Text style={styles.emptyText}>
            Lokasi belum diambil.
            {"\n"}
            Tekan tombol di bawah untuk mengambil lokasi.
          </Text>
        )}
      </View>

      <Pressable
        style={styles.button}
        onPress={ambilLokasi}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Ambil Lokasi Saya
          </Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FC",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 21,
    marginBottom: 24,
  },

  locationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 18,
  },

  coordinateLabel: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 4,
  },

  coordinate: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FF4F7B",
    marginBottom: 14,
  },

  accuracy: {
    fontSize: 12,
    color: "#777777",
    marginTop: 4,
  },

  emptyText: {
    fontSize: 14,
    color: "#888888",
    lineHeight: 21,
  },

  button: {
    backgroundColor: "#FF4F7B",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
