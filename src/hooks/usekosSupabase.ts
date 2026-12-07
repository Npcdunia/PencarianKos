// src/hooks/usekosSupabase.ts
import { useCallback, useEffect, useRef, useState } from "react";
import { ambilKosSupabase } from "../services/kosSupabase";
import type { KosDatabase } from "../types/kosDatabase";

export function useKosSupabase() {
  const [daftarKos, setDaftarKos] = useState<KosDatabase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const sedangMuat = useRef(false);

  const muatKos = useCallback(async () => {
    if (sedangMuat.current) return; // abaikan jika masih memuat
    sedangMuat.current = true;
    try {
      setLoading(true);
      setError(null);
      setDaftarKos(await ambilKosSupabase());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      sedangMuat.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    muatKos();
  }, [muatKos]);

  return { daftarKos, loading, error, muatKos };
}