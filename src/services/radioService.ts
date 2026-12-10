import { Capacitor, CapacitorHttp } from '@capacitor/core';
import type { RadioStation } from '../types/station';

const RADIO_API_BASE = 'https://de1.api.radio-browser.info/json/stations/search';

const FALLBACK_STATIONS: RadioStation[] = [
  {
    stationuuid: 'fallback-1',
    name: 'Catalunya Ràdio',
    urlResolved: 'https://shoutcast.ccma.cat/ccma/catalunyaradio.mp3',
    favicon: '',
    country: 'Spain',
    countryCode: 'ES',
    language: 'catalan',
    tags: 'news,talk,catalunya',
    bitrate: 128,
  },
  {
    stationuuid: 'fallback-2',
    name: 'RAC1',
    urlResolved: 'https://streaming.rac1.cat/rac1',
    favicon: '',
    country: 'Spain',
    countryCode: 'ES',
    language: 'catalan',
    tags: 'news,radio,barcelona',
    bitrate: 128,
  },
  {
    stationuuid: 'fallback-3',
    name: 'BBC World Service',
    urlResolved: 'https://stream.live.vc.bbcmedia.co.uk/bbc_world_service',
    favicon: '',
    country: 'United Kingdom',
    countryCode: 'GB',
    language: 'english',
    tags: 'news,world,bbc',
    bitrate: 128,
  },
];

export interface StationsFetchResult {
  stations: RadioStation[];
  source: 'api' | 'fallback';
  warning?: string;
}

async function getJson(url: string): Promise<any> {
  if (Capacitor.isNativePlatform()) {
    const response = await CapacitorHttp.get({
      url,
      headers: {
        'User-Agent': 'RadioPulsePMDM/1.0',
      },
    });
    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Error HTTP ${response.status}`);
    }
    return response.data;
  }

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'RadioPulsePMDM/1.0',
    },
  });
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }
  return response.json();
}

export async function searchRadioStations(
  query: string,
  tag?: string
): Promise<StationsFetchResult> {
  const params = new URLSearchParams({
    limit: '25',
    hidebroken: 'true',
  });

  if (query.trim()) {
    params.set('name', query.trim());
  }
  if (tag && tag.trim()) {
    params.set('tag', tag.trim());
  }

  const url = `${RADIO_API_BASE}?${params.toString()}`;

  try {
    const raw = await getJson(url);
    const list = Array.isArray(raw) ? raw : [];

    const stations: RadioStation[] = list
      .filter((item: any) => item?.stationuuid && item?.name)
      .map((item: any) => ({
        stationuuid: String(item.stationuuid),
        name: String(item.name).trim(),
        urlResolved: String(item.url_resolved ?? item.url ?? ''),
        favicon: String(item.favicon ?? ''),
        country: String(item.country ?? 'Desconegut'),
        countryCode: String(item.countrycode ?? ''),
        language: String(item.language ?? ''),
        tags: String(item.tags ?? ''),
        bitrate: Number(item.bitrate ?? 0),
      }));

    if (stations.length === 0) {
      return {
        stations: [],
        source: 'api',
      };
    }

    return {
      stations,
      source: 'api',
    };
  } catch (error) {
    console.warn('No s’ha pogut consultar Radio Browser API. S’usen dades de contingència.', error);
    return {
      stations: FALLBACK_STATIONS,
      source: 'fallback',
      warning:
        'No s’ha pogut connectar amb el servidor de ràdios. Es mostren emissores de prova.',
    };
  }
}