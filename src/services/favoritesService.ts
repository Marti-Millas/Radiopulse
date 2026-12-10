import { Haptics, ImpactStyle } from '@capacitor/haptics';
import type { FavoriteStation, RadioStation } from '../types/station';

const STORAGE_KEY = 'radiopulse_favorites_v1';

export function getFavorites(): FavoriteStation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isFavoriteStation(stationuuid: string): boolean {
  return getFavorites().some((item) => item.station.stationuuid === stationuuid);
}

async function triggerHapticFeedback(): Promise<void> {
  try {
    await Haptics.impact({ style: ImpactStyle.Medium });
  } catch {
    // Al navegador d'escriptori pot no estar disponible; ignorem l'avís sense trencar el flux.
  }
}

export async function toggleFavoriteStation(station: RadioStation): Promise<boolean> {
  const current = getFavorites();
  const exists = current.some((item) => item.station.stationuuid === station.stationuuid);

  const updated = exists
    ? current.filter((item) => item.station.stationuuid !== station.stationuuid)
    : [
        {
          station,
          note: '',
          savedAt: new Date().toISOString(),
        },
        ...current,
      ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  await triggerHapticFeedback();
  return !exists;
}

export function updateFavoriteExtra(
  stationuuid: string,
  updates: { photoDataUrl?: string; note?: string }
): void {
  const current = getFavorites();
  const updated = current.map((item) =>
    item.station.stationuuid === stationuuid ? { ...item, ...updates } : item
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}