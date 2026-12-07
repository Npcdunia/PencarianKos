import { Accelerometer } from "expo-sensors";
import { useEffect, useRef } from "react";
import { Platform } from "react-native";

// Gaya total (satuan g) yang dianggap sebagai "goyangan".
// Kondisi diam ≈ 1g (gravitasi), jadi 1.8g berarti gerakan cukup kuat.
const AMBANG_GOYANGAN = 1.8;

// Jeda minimum antar goyangan agar callback tidak terpanggil berkali-kali.
const JEDA_MS = 2000;

// Seberapa sering sensor dibaca (milidetik).
const INTERVAL_SENSOR_MS = 100;

/**
 * Mendeteksi goyangan perangkat memakai accelerometer (expo-sensors).
 * @param onShake callback yang dipanggil saat perangkat digoyang
 * @param aktif   false = sensor dimatikan
 */
export function useShake(onShake: () => void, aktif: boolean = true) {
  // Simpan callback terbaru di ref supaya listener tidak perlu dibuat ulang.
  const callbackRef = useRef(onShake);
  const terakhirRef = useRef(0);

  useEffect(() => {
    callbackRef.current = onShake;
  }, [onShake]);

  useEffect(() => {
    // Accelerometer hanya bermakna di perangkat fisik (bukan web).
    if (!aktif || Platform.OS === "web") return;

    let dibatalkan = false;
    let langganan: { remove: () => void } | null = null;

    async function mulai() {
      try {
        const tersedia = await Accelerometer.isAvailableAsync();
        if (!tersedia || dibatalkan) return;

        Accelerometer.setUpdateInterval(INTERVAL_SENSOR_MS);

        langganan = Accelerometer.addListener(({ x, y, z }) => {
          const gaya = Math.sqrt(x * x + y * y + z * z);
          const sekarang = Date.now();

          if (
            gaya > AMBANG_GOYANGAN &&
            sekarang - terakhirRef.current > JEDA_MS
          ) {
            terakhirRef.current = sekarang;
            callbackRef.current();
          }
        });
      } catch (e) {
        console.log("Accelerometer tidak dapat digunakan:", e);
      }
    }

    mulai();

    // Cleanup: hentikan sensor saat layar ditutup.
    return () => {
      dibatalkan = true;
      langganan?.remove();
    };
  }, [aktif]);
}